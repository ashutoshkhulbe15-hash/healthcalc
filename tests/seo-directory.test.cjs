const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {contentDateISO}=require('../src/lib/content-date.js');
const resources=require('../src/lib/resource-directory.json'),articles=require('../src/lib/article-directory.json');
test('historical exact dates are preserved while unknown days and invalid dates are withheld',()=>{
 for(const [input,expected]of [['October 5, 2026','2026-10-05T00:00:00.000Z'],['October 3, 2026','2026-10-03T00:00:00.000Z'],['2026-10-22','2026-10-22T00:00:00.000Z'],['February 29, 2024','2024-02-29T00:00:00.000Z'],['October 2026',undefined],['February 29, 2025',undefined],['February 31, 2026',undefined],['2026-02-30',undefined],[undefined,undefined]])assert.equal(contentDateISO(input),expected);
});
test('guidance-only pages and interactive button tools retain distinct capability labels',()=>{
 assert.equal(resources.length,40);assert.equal(new Set(resources.map(r=>r.slug)).size,40);
 for(const slug of ['one-rep-max-calculator','anemia-risk-checker','body-frame-size-calculator','macro-calculator-pcos','postpartum-depression-screening','stress-level-test'])assert.equal(resources.find(r=>r.slug===slug).kind,'guide');
 assert.equal(resources.find(r=>r.slug==='anxiety-self-assessment').kind,'questionnaire');assert.equal(resources.find(r=>r.slug==='contraction-timer').kind,'tracker');assert.equal(resources.find(r=>r.slug==='safe-food-checker').kind,'search');assert.equal(resources.find(r=>r.slug==='body-frame-size-calculator').live,true);
});
test('every article has useful related destinations and remains discoverable in the related graph',()=>{
 const routes=new Set(articles.map(a=>a.route)),incoming=new Set();assert.equal(articles.length,76);assert.equal(new Set(articles.map(a=>a.heading)).size,76);
 for(const a of articles){assert.ok(fs.existsSync(path.join(__dirname,'../content',a.file)));assert.ok(a.related.length>=1);for(const r of a.related){assert.ok(routes.has(r.route));assert.notEqual(a.route,r.route);incoming.add(r.route);}}
 assert.equal(incoming.size,76);
});
test('generated AI directory agrees with registry and avoids withdrawn feature promises',()=>{
 const text=fs.readFileSync(path.join(__dirname,'../public/llms.txt'),'utf8');for(const r of resources)assert.ok(text.includes(`https://prohealthit.com/${r.category}/${r.slug}`));
 for(const stale of ['conception probability data','Symptom-based weighted screening','PSQI-based 7-component','Detailed CKD staging with action recommendations','Every tool uses peer-reviewed formulas'])assert.ok(!text.includes(stale),stale);
});
