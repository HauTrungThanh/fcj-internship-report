// Offline source checks only: not a Hugo renderer or browser test.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = path.resolve(root, '../JD-Match-Cv');
const baseline = 'c49d6013b9339beee033cfb09bf97e6690180511';
const findings = [], counts = {};
const baselineManifest = JSON.parse(fs.readFileSync(path.join(root, 'docs/verification/template-baseline.json'), 'utf8'));
const groupBlogs = JSON.parse(fs.readFileSync(path.join(root, 'docs/verification/2026-11-30-group-blog-source.json'), 'utf8'));
const assessmentTemplate = JSON.parse(fs.readFileSync(path.join(root, 'docs/verification/template-self-assessment.json'), 'utf8'));
const assessment = JSON.parse(fs.readFileSync(path.join(root, 'data/self-assessment.json'), 'utf8'));
const calculatorExport = JSON.parse(fs.readFileSync(path.join(root, 'static/images/jd-match-cv/cost/2026-11-30-calculator-export.json'), 'utf8'));
const calculatorCsv = fs.readFileSync(path.join(root, 'static/images/jd-match-cv/cost/2026-11-30-calculator-export.csv'));
const awsSteps = ['preparation', 'package', 'artifacts', 'deploy', 'data-access', 'application', 'worker', 'end-to-end', 'operations'];
const gitBlob = bytes => createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
const matchesBlob = (bytes, expected) => gitBlob(bytes) === expected ||
  (!bytes.includes(0) && gitBlob(Buffer.from(bytes.toString('utf8').replaceAll('\r\n', '\n'))) === expected);
const existingSourceRepo = fs.existsSync(path.join(app, '.git'));
const check = (ok, rule, file, detail = '') => { if (!ok) findings.push({rule, file, detail}); };
const walk = dir => fs.readdirSync(dir, {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const relative = p => path.relative(root, p).replaceAll('\\', '/');
const files = walk(path.join(root, 'content')).filter(p => p.endsWith('.md'));
const texts = new Map(files.map(p => [relative(p), fs.readFileSync(p, 'utf8')]));
counts.pages = files.length;
counts.en = files.filter(p => !p.endsWith('.vi.md')).length;
counts.vi = counts.pages - counts.en;
const groups = ['1-Worklog', '2-Proposal', '3-BlogsPosted', '4-EventParticipated', '5-Workshop', '6-Self-evaluation', '7-Feedback'];
check(JSON.stringify(fs.readdirSync(path.join(root, 'content'), {withFileTypes: true}).filter(e => e.isDirectory()).map(e => e.name).sort()) === JSON.stringify(groups), 'seven groups', 'content');
const relrefs = [], images = [], external = new Set();
for (const [file, text] of texts) {
  check(/^---\r?\n[\s\S]*?\r?\n---\r?\n/.test(text), 'front matter delimiters', file);
  for (const field of ['title', 'date', 'weight', 'chapter']) check(new RegExp(`^${field}: .+`, 'm').test(text), `front matter ${field}`, file);
  check(!text.includes('\ufffd'), 'UTF-8 replacement character', file);
  check(!/\[NEED USER INPUT\]|{{% notice warning %}}|This is an editorial objective|Đây là mục tiêu biên tập|Task báo cáo|report task|AI-assisted illustration|Sinh viên cần tự/.test(text), 'no public editing instructions', file);
  check(!/<(?:style|script)\b|\bstyle\s*=/.test(text), 'no content UI overrides', file);
  check(!/Nguyen Van A|Anguyenvan@gmail|IoT Weather Platform|ITea Lab|09:00, August 13, 2025|Secure Hybrid Access to S3/.test(text), 'no sample personal/project content', file);
  check(!/(AKIA|ASIA)[A-Z0-9]{16}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(text), 'high confidence secret guard', file);
  const vi = file.endsWith('.vi.md');
  const mate = vi ? file.replace('.vi.md', '.md') : file.replace('.md', '.vi.md');
  check(texts.has(mate), 'translation pair', file);
  const other = texts.get(mate) || '';
  for (const field of ['weight', 'chapter', 'pre']) check(text.match(new RegExp(`^${field}: (.+)$`, 'm'))?.[1] === other.match(new RegExp(`^${field}: (.+)$`, 'm'))?.[1], `translation ${field}`, file);
  check((text.match(/^```/gm) || []).length % 2 === 0, 'balanced fenced code', file);
  const body = text.replace(/```[\s\S]*?```/g, '');
  check(!/^#{1,6} .*{{[<%]\s*relref\b/m.test(body), 'no relref shortcode in headings (Hugo TOC placeholders)', file);
  for (const match of body.matchAll(/\]\((\d\.\d-(?:Blog|Event)\d\/?)\)/g)) {
    check(false, 'section link matches lowercase Hugo output', file, match[1]);
  }
  for (const match of body.matchAll(/{{[%<]\s*([^\s}>]+)[\s\S]*?[>%]}}/g)) {
    const name = match[1];
    if (name.startsWith('/')) continue;
    check(fs.existsSync(path.join(root, 'layouts/shortcodes', name + '.html')) || fs.existsSync(path.join(root, 'themes/hugo-theme-learn/layouts/shortcodes', name + '.html')), 'available shortcode', file, name);
  }
  for (const match of body.matchAll(/{{<\s*relref\s+"([^"]+)"\s*>}}/g)) {
    relrefs.push({file, target: match[1]});
    const target = `content/${match[1]}/_index${vi ? '.vi' : ''}.md`;
    check(texts.has(target), 'relref target in current language', file, target);
  }
  check(!/{{<\s*relref\s+(?:path|lang)=/.test(body), 'theme positional relref', file);
  for (const match of body.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)) {
    images.push({file, url: match[1]});
    if (/^https?:/.test(match[1])) continue;
    const dir = file.replace(/^content\//, '').replace(/\/_index(?:\.vi)?\.md$/, '').toLowerCase();
    const pageUrl = `/${vi ? 'vi/' : ''}${dir}/`;
    const url = new URL(match[1], `https://report.invalid${pageUrl}`).pathname;
    check(fs.existsSync(path.join(root, 'static', url)), 'content image exists', file, url);
  }
  for (const match of body.matchAll(/https?:\/\/[^\s<>"')]+/g)) {
    external.add(match[0]);
    check(match[0].startsWith('https://') || /^http:\/\/(?:127\.0\.0\.1|localhost):/.test(match[0]), 'HTTPS reference', file, match[0]);
    const pinned = match[0].match(/^https:\/\/github\.com\/HauTrungThanh\/JD-Match-Cv\/blob\/([a-f0-9]{40})\/(.+)$/);
    if (pinned && existingSourceRepo) {
      try { execFileSync('git', ['cat-file', '-e', `${pinned[1]}:${pinned[2].split('#')[0]}`], {cwd: app, stdio: 'ignore'}); }
      catch { findings.push({rule: 'pinned source exists', file, detail: match[0]}); }
    }
  }
}
counts.relrefs = relrefs.length;
counts.contentImages = images.length;
counts.uniqueExternalUrls = external.size;
for (const lang of ['en', 'vi']) {
  const suffix = lang === 'vi' ? '.vi' : '';
  groups.forEach((dir, i) => {
    const file = `content/${dir}/_index${suffix}.md`, text = texts.get(file) || '';
    check(text.match(/^title: (.+)$/m)?.[1] === baselineManifest.groupTitles[file], 'original group title', file);
    check(text.match(/^weight: (\d+)$/m)?.[1] === String(i + 1), 'group order', file);
  });
  for (let week = 1; week <= 12; week++) {
    const file = `content/1-Worklog/1.${week}-Week${week}/_index${suffix}.md`, text = texts.get(file) || '';
    check(text.includes('| Day | Task | Start Date | Completion Date | Reference Material |'), 'five-column header', file);
    for (const row of text.split('\n').filter(line => line.startsWith('|'))) check(row.split('|').length === 7, 'five-column row', file, row);
    check((text.match(/^### /gm) || []).length === 4, 'template weekly objectives/tasks/achievements/references', file);
  }
  const proposal = `content/2-Proposal/_index${suffix}.md`;
  check((texts.get(proposal)?.match(/^### [1-8]\. /gm) || []).length === 8, 'eight proposal sections', proposal);
  const costFile = `content/5-Workshop/5.5-Verification/_index${suffix}.md`;
  const costText = texts.get(costFile) || '';
  check(JSON.stringify([...costText.matchAll(/^### 5\.5\.(\d)\. /gm)].map(m => Number(m[1]))) === JSON.stringify([1, 2, 3, 4, 5, 6]), 'six numbered cost sections', costFile);
  for (const [label, key] of [['Upfront Cost', 'upfront'], ['Estimated Monthly Cost', 'monthly'], ['Estimated 12-Month Cost', '12 months']]) {
    check(costText.includes(`| ${label} | **${calculatorExport['Total Cost'][key]}** |`), 'cost totals match original AWS export', costFile, label);
  }
  const costRows = costText.split('### 5.5.3.')[1]?.split('### 5.5.4.')[0].split('\n').filter(line => /^\| (?:Lambda API|Lambda review|DynamoDB|S3|CloudWatch|SQS|Data Transfer) \|/.test(line)) || [];
  check(costRows.length === calculatorExport.Groups.Services.length, 'same seven estimated service rows as Calculator', costFile);
  costRows.forEach((row, index) => check(row.split('|')[4]?.trim() === calculatorExport.Groups.Services[index]?.['Service Cost'].monthly, 'service monthly value matches AWS export', costFile, row));
  check(costText.includes('ap-southeast-1') && costText.includes('29d1ac87c73803a97c602642ba601f9f97988ba8') && costText.includes('calculator-export.csv') && costText.includes('calculator-export.json'), 'region and real Calculator evidence linked', costFile);
  check(costText.includes('Cost Explorer') && costText.includes('242') && costText.includes('Estimated'), 'actual Billing evidence retained separately', costFile);
  for (let i = 1; i <= 3; i++) {
    const blog = `content/3-BlogsPosted/3.${i}-Blog${i}/_index${suffix}.md`;
    const post = texts.get(blog) || '';
    check(/\*\*(?:Author|Tác giả):\*\*/.test(post), 'group blog author attribution', blog);
    check(/https:\/\/www\.facebook\.com\/groups\/awsstudygroupfcj\/permalink\/\d+\//.test(post), 'group blog original post URL', blog);
    const event = `content/4-EventParticipated/4.${i}-Event${i}/_index${suffix}.md`;
    check(texts.get(event)?.includes('| — |'), 'unconfirmed event fields remain blank', event);
    check(!/!\[/.test(texts.get(event) || ''), 'no copied attendance pictures', event);
  }
  const self = `content/6-Self-evaluation/_index${suffix}.md`;
  const selfText = texts.get(self) || '';
  const introduction = selfText.split(/^\| /m)[0];
  check(introduction.includes('**Amazon Web Services Viet Nam Company Limited**') && introduction.includes('**Workforce Bootcamp - First Cloud AI Journey**') && introduction.includes('JD Match CV') && introduction.includes('UMT'), 'personalized self-assessment introduction before table', self);
  check(lang === 'vi' ? introduction.includes('**21/09/2026**') && introduction.includes('**21/12/2026**') && introduction.includes('**30/11/2026**') : introduction.includes('**21 September 2026**') && introduction.includes('**21 December 2026**') && introduction.includes('**30 November 2026**'), 'confirmed internship dates with assessment cutoff', self);
  const improvements = selfText.split(lang === 'vi' ? '### Cần cải thiện' : '### Areas for Improvement')[1] || '';
  check((improvements.match(/^- /gm) || []).length === 4, 'four concrete improvement areas', self);
  const ratingRows = (texts.get(self) || '').split('\n').filter(row => /^\| \d+ \|/.test(row));
  check(ratingRows.length === 12, '12 self-assessment rating rows', self);
  for (const row of ratingRows) {
    const cells = row.split('|').map(cell => cell.trim());
    const selected = assessment.ratingsByCriterion[Number(cells[1]) - 1];
    check([1, 2, 3].includes(selected), 'valid user-confirmed self rating', self, cells[1]);
    check(JSON.stringify(cells.slice(4, 7)) === JSON.stringify([1, 2, 3].map(value => value === selected ? '✅' : '☐')), 'rating matches explicit user choice', self, cells[1]);
  }
  const actualCriteria = (texts.get(self) || '').split('\n').filter(row => /^\| \d+ \|/.test(row)).map(row => row.split('|').slice(1, 4).map(cell => cell.trim()));
  check(JSON.stringify(actualCriteria) === JSON.stringify(assessmentTemplate[lang]), 'original template criteria and descriptions verbatim', self);
  const awsIndex = texts.get(`content/5-Workshop/5.4-AWS/_index${suffix}.md`) || '';
  for (const [index, step] of awsSteps.entries()) {
    const section = `5-Workshop/5.4-AWS/5.4.${index + 1}-${step}`;
    const file = `content/${section}/_index${suffix}.md`, body = texts.get(file) || '';
    check(awsIndex.includes(`relref "${section}"`), 'AWS index links each walkthrough step', file);
    check(body.match(/^weight: (\d+)$/m)?.[1] === String(index + 1), 'AWS child page order', file);
    const actualIds = [...body.matchAll(/\*\*(?:Ảnh|Image) (5\.4\.\d+-[A-D]) —/g)].map(match => match[1]);
    const expectedIds = (index === 4 ? ['A', 'B', 'C'] : index === 7 ? ['A', 'B', 'C', 'D'] : ['A', 'B']).map(letter => `5.4.${index + 1}-${letter}`);
    check(JSON.stringify(actualIds) === JSON.stringify(expectedIds), 'matching numbered screenshot slots in EN/VI', file);
    check((body.match(/^### /gm) || []).length >= 4 && /https:\/\/docs\.aws\.amazon\.com\//.test(body), 'step instructions, acceptance and AWS reference', file);
  }
  const feedback = texts.get(`content/7-Feedback/_index${suffix}.md`) || '';
  check(!/JD Match CV|React|rubric|HR|UPDATE_COMPLETE|77 tests|16\/16/.test(feedback), 'feedback concerns AWS/FCAJ experience rather than project implementation', `content/7-Feedback/_index${suffix}.md`);
  check(/FCAJ/.test(feedback) && /AWS/.test(feedback), 'feedback names program and AWS', `content/7-Feedback/_index${suffix}.md`);
  check((feedback.match(/^\*\*[1-6]\. /gm) || []).length === 6, 'six template feedback topics', `content/7-Feedback/_index${suffix}.md`);
  const home = texts.get(`content/_index${suffix}.md`) || '';
  check(home.includes('**Email:** trungthanhh0410@gmail.com'), 'confirmed contact email', `content/_index${suffix}.md`);
  check(/\*\*(?:Class|Lớp):\*\* AWS082025\s*\n/.test(home), 'class without editorial suffix', `content/_index${suffix}.md`);
  check(!/Profile Picture|Ảnh đại diện/.test(home), 'photo deferred without public placeholder', `content/_index${suffix}.md`);
}
check(calculatorExport.Groups.Services.every(service => service.Region === 'Asia Pacific (Singapore)'), 'all estimate services in deployed region', 'calculator-export.json');
check(createHash('sha256').update(calculatorCsv).digest('hex') === '0f0a4c2a1acc8543b6a8db8995edf83c45bb86577f96d8e629e31eb8a2f7dd70', 'original downloaded CSV retained byte for byte', 'calculator-export.csv');
check(calculatorCsv.toString('utf8').split(/\r?\n/)[2] === '0,2.08,24.96,USD', 'CSV and JSON total agreement', 'calculator-export.csv');
const screenshotGuide = fs.readFileSync(path.join(root, 'docs/AWS_DEPLOY_SCREENSHOT_GUIDE_VI.md'), 'utf8');
check((screenshotGuide.match(/^### Ảnh 5\.4\.\d+-[A-D] —/gm) || []).length === 21 && (screenshotGuide.match(/^### Ảnh 5\.5-[A-E] —/gm) || []).length === 5, 'detailed guide covers 21 deployment and five cost groups', 'docs/AWS_DEPLOY_SCREENSHOT_GUIDE_VI.md');
for (const entry of groupBlogs.files) {
  const current = (texts.get(entry.path) || '').replaceAll('\r\n', '\n');
  check(createHash('sha256').update(current).digest('hex') === entry.publishedSha256, 'shared blog content matches approved source adaptation', entry.path);
}
check(!files.some(file => file.includes('/summary/')) && !texts.get('content/1-Worklog/_index.md')?.includes('summary'), 'no unsolicited wrap-up page', 'content/1-Worklog');
const config = fs.readFileSync(path.join(root, 'config.toml'), 'utf8');
const normalize = text => text.replace(/^baseURL = .*$/m, 'baseURL = "METADATA"').replace(/^  author = .*$/m, '  author = "METADATA"').replaceAll('\r', '');
check(normalize(config) === baselineManifest.normalizedConfig, 'config changed only author/baseURL', 'config.toml');
check(/theme = "hugo-theme-learn"/.test(config) && /themeVariant = "workshop"/.test(config), 'original Hugo theme', 'config.toml');
const protectedChanged = [];
const originalPaths = new Set(baselineManifest.protectedFiles.map(entry => entry.path));
for (const entry of baselineManifest.protectedFiles) {
  const p = path.join(root, entry.path);
  if (!fs.existsSync(p) || !matchesBlob(fs.readFileSync(p), entry.gitBlobSha1)) protectedChanged.push(entry.path);
}
const protectedDiff = protectedChanged.join('\n');
check(!protectedDiff, 'protected tracked paths unchanged', 'themes/layouts/static', protectedDiff);
const protectedAdded = ['themes', 'layouts', 'static'].flatMap(dir => walk(path.join(root, dir))).map(relative).filter(p => !originalPaths.has(p));
check(protectedAdded.every(p => p.startsWith('static/images/jd-match-cv/')), 'only new content assets', 'static', protectedAdded.join(', '));
const workflow = fs.readFileSync(path.join(root, '.github/workflows/hugo.yml'));
check(matchesBlob(workflow, baselineManifest.workflowBlobSha1), 'original deployment workflow', '.github/workflows/hugo.yml');
for (const p of ['package.json', 'report.config.json', 'scripts/build.mjs', 'scripts/serve.mjs', '.github/workflows/report.yml']) check(!fs.existsSync(path.join(root, p)), 'Node renderer retired', p);
const result = {
  checkedAt: new Date().toISOString(), clientReviewDate: '2026-11-30', baseline,
  scope: 'Offline source checks only; not Hugo build, rendered link/network validation, visual regression, or AWS verification.',
  counts, protectedTrackedDiff: protectedDiff || null, allowedNewContentAssets: protectedAdded,
  externalUrlAvailability: 'NOT VERIFIED by this script; no network requests made',
  pinnedProjectSourceCheck: existingSourceRepo ? 'Checked against sibling project Git objects' : 'SKIPPED: sibling JD-Match-Cv Git repository unavailable',
  protectedBaselineFiles: baselineManifest.protectedFiles.length,
  checkoutNormalization: 'Protected text files allow Git checkout CRLF/LF normalization; binary files compare Git blob hashes unchanged.',
  hugoBuild: 'Not run by this source checker; see docs/BUILD_NOTES.md for GitHub Actions build evidence.',
  visualRegression: 'Not performed by this source checker; browser validation is recorded separately.',
  status: findings.length ? 'FAIL' : 'PASS_SOURCE_CHECK_ONLY', findings,
};
const dest = path.join(root, 'docs/verification/report-source-check.json');
fs.mkdirSync(path.dirname(dest), {recursive: true});
fs.writeFileSync(dest, JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({status: result.status, counts, findings}, null, 2));
process.exitCode = findings.length ? 1 : 0;
