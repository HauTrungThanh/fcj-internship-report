import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import test from 'node:test';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const schedule = JSON.parse(fs.readFileSync(path.join(root, 'data/worklog-schedule.json'), 'utf8'));
const dayMs = 86400000;
const stamp = iso => {
  assert.match(iso, /^\d{4}-\d{2}-\d{2}$/);
  const value = Date.parse(iso + 'T00:00:00Z');
  assert.ok(Number.isFinite(value));
  assert.equal(new Date(value).toISOString().slice(0, 10), iso);
  return value;
};
const format = iso => iso.split('-').reverse().join('/');
test('twelve consecutive weeks begin on Monday and stay within the supplied internship duration', () => {
  assert.equal(schedule.weeks.length, 12);
  assert.equal(schedule.calendarStartDate, '2026-09-21');
  assert.equal(schedule.calendarEndDate, '2026-12-13');
  for (const [i, week] of schedule.weeks.entries()) {
    assert.equal(week.week, i + 1);
    assert.equal(stamp(week.startDate), stamp(schedule.calendarStartDate) + i * 7 * dayMs);
    assert.equal(stamp(week.endDate) - stamp(week.startDate), 6 * dayMs);
    assert.equal(new Date(stamp(week.startDate)).getUTCDay(), 1);
    assert.ok(stamp(week.startDate) >= stamp(schedule.internshipStartDate));
    assert.ok(stamp(week.endDate) <= stamp(schedule.internshipEndDate));
  }
});
test('sixty daily activities have valid, ordered dates inside their weekly windows', () => {
  let total = 0;
  for (const week of schedule.weeks) {
    assert.equal(week.tasks.length, 5);
    for (const [i, task] of week.tasks.entries()) {
      total++;
      assert.equal(task.day, i);
      assert.equal(stamp(task.scheduledStartDate), stamp(week.startDate) + i * dayMs);
      assert.ok(stamp(task.scheduledEndDate) >= stamp(task.scheduledStartDate));
      assert.ok(stamp(task.scheduledEndDate) <= stamp(week.endDate));
    }
  }
  assert.equal(total, 60);
});
test('EN and VI use one source, complete descriptions, and HTTPS references', () => {
  for (const week of schedule.weeks) {
    for (const lang of ['en', 'vi']) {
      assert.ok(week.title[lang].length > 10);
      assert.ok(week.objective[lang].length > 40);
      assert.ok(week.deliverables[lang].length >= 2);
    }
    for (const task of week.tasks) {
      for (const lang of ['en', 'vi']) {
        assert.ok(task.text[lang].length > 40);
        assert.ok(!task.text[lang].includes('|'));
      }
      assert.match(schedule.references[task.reference].url, /^https:\/\//);
    }
  }
});
test('assigned dates remain explicitly separate from historical completion', () => {
  assert.equal(schedule.scheduleType, 'curriculum-allocation');
  assert.match(schedule.semantics, /not verified historical/);
  assert.equal(schedule.reviewDate, '2026-11-30');
  for (const week of schedule.weeks) for (const task of week.tasks) {
    assert.ok(!('completedAt' in task));
    assert.ok(!('actualCompletionDate' in task));
  }
  assert.ok(schedule.weeks[11].startDate > schedule.reviewDate);
  assert.equal(schedule.weeks[11].evidence, null);
});
test('rendered Markdown contains actual dates for every EN and VI row without repeated plan labels', () => {
  for (const week of schedule.weeks) for (const lang of ['en', 'vi']) {
    const file = `content/1-Worklog/1.${week.week}-Week${week.week}/_index${lang === 'vi' ? '.vi' : ''}.md`;
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(!/\*\*(?:Kế hoạch|Planned):\*\*/.test(text));
    assert.ok(!/\| — \|/.test(text));
    assert.match(text, lang === 'vi' ? /mốc phân bổ công việc/ : /dates allocate activities/);
    for (const task of week.tasks) assert.ok(text.includes(`| ${format(task.scheduledStartDate)} | ${format(task.scheduledEndDate)} |`));
  }
});
test('known observed results retain the actual November review date', () => {
  const week = schedule.weeks[10];
  assert.equal(week.startDate, schedule.reviewDate);
  assert.match(week.evidence.en, /77 tests/);
  assert.match(week.evidence.en, /30 November/);
  assert.match(week.evidence.en, /Estimated/);
  assert.ok(week.evidence.refs.includes('r55') && week.evidence.refs.includes('w62') && week.evidence.refs.includes('ce'));
});
test('twenty-six content files match the shared schedule generator without any write', () => {
  const result = JSON.parse(execFileSync(process.execPath, ['scripts/Render-Worklog.mjs', '--check'], {cwd: root, encoding: 'utf8'}));
  assert.equal(result.pages, 26);
  assert.equal(result.changed, 0);
  assert.equal(result.activities, 60);
});
test('worklog introduction is personal, retains evidence dates and has no handoff footer', () => {
  for (const suffix of ['', '.vi']) {
    const text = fs.readFileSync(path.join(root, `content/1-Worklog/_index${suffix}.md`), 'utf8');
    assert.doesNotMatch(text, /Mốc bàn giao|Handoff milestone/);
    assert.match(text, suffix ? /Mình dùng worklog/ : /I use this worklog/);
    assert.match(text, suffix ? /kết quả đã kiểm chứng/ : /verified results/);
    assert.match(text, suffix ? /30\/11\/2026/ : /30 November 2026/);
  }
});
