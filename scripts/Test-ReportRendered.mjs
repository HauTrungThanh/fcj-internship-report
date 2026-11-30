import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const schedule = JSON.parse(fs.readFileSync(path.join(root, 'data/worklog-schedule.json'), 'utf8'));
const assessment = JSON.parse(fs.readFileSync(path.join(root, 'data/self-assessment.json'), 'utf8'));
const awsSteps = ['preparation', 'package', 'artifacts', 'deploy', 'data-access', 'application', 'worker', 'end-to-end', 'operations'];
const git = (...args) => execFileSync('git', args, {cwd: root, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024});
const base = 'https://hautrungthanh.github.io/fcj-internship-report/';
// Resolve references once so a concurrent fetch cannot mix two builds in one check.
const sourceCommit = git('rev-parse', 'HEAD').trim();
const pagesCommit = git('rev-parse', 'origin/gh-pages').trim();
const paths = new Set(git('ls-tree', '-r', '--name-only', pagesCommit).trim().split('\n'));
const htmlPaths = [...paths].filter(p => p.endsWith('.html'));
const findings = [];
let linksChecked = 0, imageReferences = 0;
for (const p of htmlPaths) {
  const html = git('show', `${pagesCommit}:${p}`);
  if (/\[NEED USER INPUT\]|This is an editorial objective|Task báo cáo|report task|AI-assisted illustration|Sinh viên cần tự/.test(html)) findings.push({p, error: 'Public editorial note'});
  if (/HAHAHUGOSHORTCODE\w+HBHB/.test(html)) findings.push({p, error: 'Unresolved Hugo shortcode placeholder'});
  const pageUrl = new URL(p.replace(/index\.html$/, ''), base);
  const tags = html.replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, '$1</script>').match(/<(?:a|img|link|script|source|iframe)\b[^>]*>/gi) || [];
  for (const tag of tags) for (const m of tag.matchAll(/\b(href|src)=(?:"([^"]+)"|'([^']+)'|([^\s>]+))/g)) {
    const target = m[2] ?? m[3] ?? m[4];
    if (/^(?:data:|javascript:|mailto:|tel:|#)/i.test(target)) continue;
    const url = new URL(target.replaceAll('&amp;', '&'), pageUrl);
    // Preserve the original template's external links and root-level logo link.
    if (url.origin !== new URL(base).origin || !url.pathname.startsWith('/fcj-internship-report/')) continue;
    let relative = decodeURIComponent(url.pathname.slice('/fcj-internship-report/'.length));
    if (!relative || relative.endsWith('/')) relative += 'index.html';
    linksChecked++;
    if (/\.(?:png|jpg|jpeg|svg|webp|gif)$/i.test(relative)) imageReferences++;
    if (!paths.has(relative)) findings.push({p, target, resolved: relative, error: 'Missing rendered internal target'});
  }
}
for (const lang of ['', 'vi/']) {
  const home = git('show', `${pagesCommit}:${lang}index.html`);
  if (!home.includes('trungthanhh0410@gmail.com') || !home.includes('AWS082025')) findings.push({lang, error: 'Home metadata missing'});
  if (/retained from the template|giữ theo mẫu|Profile Picture|Ảnh đại diện/.test(home)) findings.push({lang, error: 'Removed personal-note still rendered'});
  const self = git('show', `${pagesCommit}:${lang}6-self-evaluation/index.html`);
  const intro = self.split('<table>')[0];
  if (!intro.includes('Amazon Web Services Viet Nam Company Limited') || !intro.includes('Workforce Bootcamp - First Cloud AI Journey') || !intro.includes('JD Match CV') || !self.includes(lang ? 'Cần cải thiện' : 'Areas for Improvement')) {
    findings.push({lang, error: 'Personalized introduction or improvement section missing'});
  }
  const ratingRows = [...(self.match(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/i)?.[1] || '').matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)];
  if (ratingRows.length !== 12) findings.push({lang, error: 'Expected 12 rendered self-assessment rows'});
  ratingRows.forEach((row, index) => {
    const cells = [...row[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map(match => match[1].replace(/<[^>]*>/g, '').trim());
    const expected = [1, 2, 3].map(value => value === assessment.ratingsByCriterion[index] ? '✅' : '☐');
    if (cells.length !== 6 || cells[0] !== String(index + 1) || JSON.stringify(cells.slice(3)) !== JSON.stringify(expected)) {
      findings.push({lang, criterion: index + 1, error: 'Rendered rating differs from user choice'});
    }
  });
  const feedback = git('show', `${pagesCommit}:${lang}7-feedback/index.html`);
  const feedbackBody = feedback.match(/<div id=(?:"body-inner"|body-inner)>([\s\S]*?)<footer\b/)?.[1] || '';
  if (!feedbackBody.includes('AWS') || !feedbackBody.includes('FCAJ') || /JD Match CV|React|rubric|UPDATE_COMPLETE/.test(feedbackBody) || (feedbackBody.match(/<strong>[1-6]\. /g) || []).length !== 6) {
    findings.push({lang, error: 'Expected six AWS/FCAJ feedback topics without project analysis'});
  }
  const costs = git('show', `${pagesCommit}:${lang}5-workshop/5.5-verification/index.html`);
  if (!costs.includes('Cost Explorer') || !costs.includes('242') || !costs.includes('Estimated')) findings.push({lang, error: 'Billing evidence missing'});
  const costSections = [...costs.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/g)].map(m => m[1].replace(/<[^>]*>/g, '').trim()).filter(text => /^5\.5\.[1-6]\. /.test(text));
  if (costSections.length !== 6 || !costs.includes('24.96') || !costs.includes('2.08') || !costs.includes('calculator-export.csv') || !costs.includes('calculator-services-2026-11-30.jpg')) findings.push({lang, error: 'Six cost sections, Calculator totals or downloadable evidence missing'});
  for (const [index, step] of awsSteps.entries()) {
    const p = `${lang}5-workshop/5.4-aws/5.4.${index + 1}-${step}/index.html`;
    if (!paths.has(p)) { findings.push({p, error: 'AWS walkthrough page missing'}); continue; }
    const html = git('show', `${pagesCommit}:${p}`);
    const slots = index === 4 ? ['A', 'B', 'C'] : index === 7 ? ['A', 'B', 'C', 'D'] : ['A', 'B'];
    for (const letter of slots) if (!html.includes(`5.4.${index + 1}-${letter}`)) findings.push({p, error: 'Screenshot slot missing', letter});
  }
  const index = git('show', `${pagesCommit}:${lang}1-worklog/index.html`);
  if (/Mốc bàn giao|Handoff milestone/.test(index)) findings.push({lang, error: 'Removed handoff footer remains rendered'});
  if (!index.includes('30/11/2026') && !index.includes('30 November 2026')) findings.push({lang, error: 'Schedule review date missing'});
  for (const week of schedule.weeks) {
    const file = `${lang}1-worklog/1.${week.week}-week${week.week}/index.html`;
    const html = git('show', `${pagesCommit}:${file}`);
    if (/Kế hoạch:|Planned:/.test(html)) findings.push({p: file, error: 'Old repeated plan label remains'});
    for (const task of week.tasks) for (const iso of [task.scheduledStartDate, task.scheduledEndDate]) {
      if (!html.includes(iso.split('-').reverse().join('/'))) findings.push({p: file, error: 'Assigned schedule date missing', date: iso});
    }
  }
}
if ([...paths].some(p => p.startsWith('1-worklog/summary/') || p.startsWith('vi/1-worklog/summary/'))) findings.push({error: 'Removed wrap-up remains rendered'});
const result = {
  reviewDate: '2026-11-30', checkedAt: new Date().toISOString(),
  sourceCommit, pagesCommit,
  method: 'Read the actual Hugo-generated gh-pages Git tree. Check project-subpath href/src targets, public editorial markers, metadata, nine-step AWS walkthrough and screenshot slots, personalized self introduction, green confirmed ratings, improvement section, AWS/FCAJ feedback, billing content and removed wrap-up.',
  limits: 'No network availability, external URL, browser rendering or pixel comparison is inferred. Original root-level template logo link is outside the project subpath and excluded.',
  htmlFiles: htmlPaths.length, linksChecked, imageReferences, status: findings.length ? 'FAIL' : 'PASS_RENDERED_TREE_CHECK', findings,
};
fs.writeFileSync(path.join(root, 'docs/verification/2026-11-30-rendered-report-check.json'), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
if (findings.length) process.exitCode = 1;
