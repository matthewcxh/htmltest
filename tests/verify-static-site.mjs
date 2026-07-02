import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const files = [
  'index.html',
  'reports.html',
  'chest-report.html',
  'thyroid-report.html',
  'assets/styles.css',
  'assets/app.js',
  '手术标本检查报告.jpg',
  '病理诊断.png',
];

for (const file of files) {
  assert.equal(existsSync(file), true, `${file} should exist`);
}

const index = readFileSync('index.html', 'utf8');
assert.match(index, /name="viewport"/, 'index.html should define a mobile viewport');
assert.match(index, /href="reports\.html"/, 'report tile should link to reports.html');
assert.match(index, /报告查询/, 'homepage should include the report query tile');
assert.match(index, /class="notice-track"/, 'homepage notice should use a scrolling text track');
const noticeMessages = index.match(/医保线上挂号功能已上线!/g) ?? [];
assert.equal(noticeMessages.length, 2, 'homepage scrolling notice should include two complete copies of the message');
assert.doesNotMatch(index, /https?:\/\//, 'homepage should not depend on remote URLs');
assert.doesNotMatch(index, /status-bar|status-icons|signal|wifi|battery/, 'homepage should not show a phone system status bar');

const reports = readFileSync('reports.html', 'utf8');
assert.match(reports, /报告单列表/, 'reports page should use the supplied report list title');
assert.match(reports, /若目前查询到的报告没有您需要的数据的原因可能如下/, 'reports page should include the orange notice text');
assert.match(reports, /陈云伟/, 'reports page should include the selected patient');
assert.match(reports, /按报告时间/, 'reports page should include report time tab');
assert.match(reports, /按就诊记录/, 'reports page should include visit record tab');
assert.match(reports, /近半年/, 'reports page should include the half-year filter');
assert.match(reports, /甲状腺功能/, 'reports page should include the first lab report');
assert.match(reports, /胸部正位/, 'reports page should include the x-ray report');
assert.match(reports, /返回首页/, 'reports page should include a home return action');
const thyroidReportLinks = reports.match(/href="thyroid-report\.html"/g) ?? [];
assert.equal(thyroidReportLinks.length, 1, 'thyroid report card should link to the thyroid report page');
const chestReportLinks = reports.match(/href="chest-report\.html"/g) ?? [];
assert.equal(chestReportLinks.length, 2, 'both chest x-ray report cards should link to the chest report page');
const surgeryReportLinks = reports.match(/href="手术标本检查报告\.jpg"/g) ?? [];
assert.equal(surgeryReportLinks.length, 1, 'the 2026-02-25 surgical specimen report card should keep linking to the original report image');
const pathologyReportLinks = reports.match(/href="病理诊断\.png"/g) ?? [];
assert.equal(pathologyReportLinks.length, 1, 'the 2026-02-14 surgical specimen report card should link to the pathology diagnosis image');
assert.match(reports, /href="病理诊断\.png"[\s\S]*?2026-02-14 09:13:41/, 'the pathology diagnosis link should be on the 2026-02-14 report card');
assert.doesNotMatch(reports, /placeholder-card/, 'reports page should no longer use placeholder content');
assert.doesNotMatch(reports, /status-bar|status-icons|signal|wifi|battery/, 'reports page should not show a phone system status bar');

const chestReport = readFileSync('chest-report.html', 'utf8');
assert.match(chestReport, /胸部正位/, 'chest detail page should show the report title');
assert.match(chestReport, /机构名称 复旦大学附属中山医院/, 'chest detail page should show the institution');
assert.match(chestReport, /陈云伟 男 72岁/, 'chest detail page should show patient demographics');
assert.match(chestReport, /2026-03-16 11:16:42/, 'chest detail page should show the report time');
assert.match(chestReport, /左肺术后，两肺少许慢性炎症。/, 'chest detail page should show the diagnosis conclusion');
assert.match(chestReport, /此报告仅作参考，以医院实际纸质为准/, 'chest detail page should show the red disclaimer');
assert.match(chestReport, /href="index\.html"/, 'chest detail page should include a return home link');
assert.doesNotMatch(chestReport, /status-bar|status-icons|signal|wifi|battery/, 'chest detail page should not show a phone system status bar');

const thyroidReport = readFileSync('thyroid-report.html', 'utf8');
assert.match(thyroidReport, /甲状腺功能/, 'thyroid detail page should show the report title');
assert.match(thyroidReport, /机构名称 复旦大学附属中山医院/, 'thyroid detail page should show the institution');
assert.match(thyroidReport, /陈云伟 男 72岁/, 'thyroid detail page should show patient demographics');
assert.match(thyroidReport, /采样时间/, 'thyroid detail page should show sample time');
assert.match(thyroidReport, /总数： 8/, 'thyroid detail page should show total item count');
assert.match(thyroidReport, /抗甲状腺球蛋白抗体/, 'thyroid detail page should include abnormal antibody item');
assert.match(thyroidReport, /990\.0 ↑/, 'thyroid detail page should show high result');
assert.match(thyroidReport, /0\.85 ↓/, 'thyroid detail page should show low result');
assert.match(thyroidReport, /促甲状腺激素受体抗体/, 'thyroid detail page should include receptor antibody item');
assert.match(thyroidReport, /此报告仅作参考，以医院实际纸质为准/, 'thyroid detail page should show the red disclaimer');
assert.match(thyroidReport, /href="index\.html"/, 'thyroid detail page should include a return home link');
assert.doesNotMatch(thyroidReport, /status-bar|status-icons|signal|wifi|battery/, 'thyroid detail page should not show a phone system status bar');

const styles = readFileSync('assets/styles.css', 'utf8');
assert.match(styles, /max-width:\s*480px/, 'app shell should be capped for phone portrait browsing');
assert.match(styles, /@media/, 'styles should include responsive adjustments');
assert.match(styles, /@keyframes\s+notice-scroll/, 'styles should define the homepage notice scrolling animation');
assert.match(styles, /animation:\s*notice-scroll/, 'homepage notice track should use the scrolling animation');
assert.doesNotMatch(styles, /status-bar|status-icons|signal|wifi|battery/, 'styles should not include removed phone system status bar rules');
