// Generate content only. Theme, layouts, CSS, navigation, and runtime stay unchanged.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const schedule = JSON.parse(fs.readFileSync(path.join(root, 'data/worklog-schedule.json'), 'utf8'));
const date = iso => iso.split('-').reverse().join('/');
const reference = key => {
  const ref = schedule.references[key];
  if (!ref) throw new Error(`Unknown reference: ${key}`);
  return `[${ref.label}](${ref.url})`;
};
const weekdays = {vi: ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'], en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']};
let changed = 0;
const checkOnly = process.argv.includes('--check');
const save = (relative, text) => {
  const file = path.join(root, relative);
  if (fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n') === text) return;
  if (!checkOnly) fs.writeFileSync(file, text);
  changed++;
};
if (schedule.scheduleType !== 'curriculum-allocation' || schedule.weeks.length !== 12) throw new Error('Expected a twelve-week curriculum allocation.');
for (const lang of ['en', 'vi']) {
  const vi = lang === 'vi', suffix = vi ? '.vi' : '';
  for (const week of schedule.weeks) {
    const prefix = `content/1-Worklog/1.${week.week}-Week${week.week}/_index${suffix}.md`;
    const old = fs.readFileSync(path.join(root, prefix), 'utf8').replaceAll('\r\n', '\n');
    const front = old.match(/^---\n[\s\S]*?\n---\n/)[0];
    const rows = week.tasks.map(task => `| ${weekdays[lang][task.day]} | ${task.text[lang]} | ${date(task.scheduledStartDate)} | ${date(task.scheduledEndDate)} | ${reference(task.reference)} |`).join('\n');
    const keys = [...new Set([...week.tasks.map(task => task.reference), ...(week.evidence?.refs || [])])];
    const evidence = week.evidence ? `\n\n**${vi ? 'Đối chiếu ngày 30/11/2026' : 'Evidence reviewed on 30 November 2026'}:** ${week.evidence[lang]}\n\n${week.evidence.refs.map(reference).join(' · ')}` : '';
    const text = `${front}\n**${vi ? 'Khoảng thời gian' : 'Calendar window'}:** ${date(week.startDate)}–${date(week.endDate)}\n\n**${vi ? 'Chuyên đề' : 'Topic'}:** ${week.title[lang]}\n\n### ${vi ? 'Mục tiêu trong tuần' : 'Weekly Objectives'}\n\n${week.objective[lang]}\n\n### ${vi ? 'Công việc hằng ngày' : 'Daily Tasks'}\n\n${vi ? 'Ngày bắt đầu và kết thúc trong bảng là mốc phân bổ công việc của lịch trình 12 tuần; phần đối chiếu bên dưới ghi kết quả có nguồn riêng.' : 'Start and completion dates allocate activities within the twelve-week schedule; the evidence section below records separately sourced results.'}\n\n| Day | Task | Start Date | Completion Date | Reference Material |\n|---|---|---|---|---|\n${rows}\n\n### ${vi ? 'Đầu ra và kết quả đối chiếu' : 'Deliverables and Reviewed Results'}\n\n**${vi ? 'Đầu ra cần đạt' : 'Required deliverables'}:**\n\n${week.deliverables[lang].map(item => `- ${item}`).join('\n')}${evidence}\n\n### ${vi ? 'Tài liệu tham khảo' : 'Reference Materials'}\n\n${keys.map(key => `- ${reference(key)}`).join('\n')}\n`;
    save(prefix, text);
  }
  const indexPath = `content/1-Worklog/_index${suffix}.md`;
  const old = fs.readFileSync(path.join(root, indexPath), 'utf8').replaceAll('\r\n', '\n');
  const front = old.match(/^---\n[\s\S]*?\n---\n/)[0];
  const rows = schedule.weeks.map(week => `| ${week.week} | ${date(week.startDate)}–${date(week.endDate)} | [${week.title[lang]}]({{< relref "1-Worklog/1.${week.week}-Week${week.week}" >}}) |`).join('\n');
  const description = vi
    ? 'Lịch trình gồm 12 tuần và 60 đầu việc, đi từ nền tảng AWS tới nghiệp vụ JD Match CV, hạ tầng, kiểm chứng và bàn giao. Hai tuần đầu dành cho chương trình và dịch vụ nền tảng; các phần có nhiều ràng buộc như phân quyền, CV, rubric và worker được tách thành nhiều buổi liên tiếp.'
    : 'The schedule assigns 60 activities across twelve weeks, from AWS foundations to JD Match CV workflows, infrastructure, verification, and handoff. The first two weeks cover orientation and core services; authorization, CVs, rubrics, and workers span several sessions.';
  const semantics = vi
    ? '**Phạm vi thời gian:** Khung 12 tuần chạy từ **21/09 đến 13/12/2026**. Các ngày trong bảng thể hiện lịch phân bổ công việc; kết quả thực hiện đi kèm ngày ghi nhận và nguồn tham chiếu riêng. Báo cáo cập nhật đến **30/11/2026**; các mốc sau ngày này thuộc lịch trình tiếp theo.'
    : '**Date scope:** The twelve-week calendar spans **21 September–13 December 2026**. Table dates allocate activities; actual results retain their observed dates and separate references. The report is updated through **30 November 2026**; later dates belong to the subsequent schedule.';
  const title = vi ? '| Tuần | Thời gian | Nội dung trọng tâm |' : '| Week | Dates | Focus |';
  save(indexPath, `${front}\n${description}\n\n${semantics}\n\n${title}\n|---|---|---|\n${rows}\n\n${vi ? '**Mốc bàn giao:** Bản ngày 30/11 gồm nội dung EN/VI, nguồn kiểm chứng, ba blog nhóm và bảng chi phí. Tuần 12 dành cho diễn tập demo, rà khả năng tái lập và hồ sơ nộp.' : '**Handoff milestone:** The 30 November edition includes EN/VI content, evidence references, group blogs, and the cost table. Week 12 covers demo rehearsal, reproducibility, and submission review.'}\n`);
}
console.log(JSON.stringify({pages: 26, changed, weeks: schedule.weeks.length, activities: schedule.weeks.reduce((n, week) => n + week.tasks.length, 0)}));
if (checkOnly && changed) process.exitCode = 1;
