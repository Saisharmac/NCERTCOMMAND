const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
for(const file of ['app.js','data.js','sw.js'])assert.ok(fs.existsSync(file),file+' is missing');
const context={window:{}};
vm.runInNewContext(fs.readFileSync('data.js','utf8'),context);
const catalog=context.window.NCERT_DATA;
assert.ok(catalog&&Array.isArray(catalog.books),'NCERT_DATA.books must exist');
assert.ok(catalog.books.length>0,'catalog must not be empty');
const bookIds=new Set(),chapterIds=new Set();
let chapterCount=0;
for(const book of catalog.books){
 assert.ok(book.id&&typeof book.id==='string','book id is required');
 assert.ok(!bookIds.has(book.id),'duplicate book id: '+book.id);bookIds.add(book.id);
 assert.ok(Number.isInteger(book.class)&&book.class>=6&&book.class<=12,'invalid class for '+book.id);
 assert.ok(book.title&&book.subject,'book title and subject are required for '+book.id);
 assert.ok(Array.isArray(book.chapters)&&book.chapters.length>0,'chapters missing for '+book.id);
 for(let i=0;i<book.chapters.length;i++){
  const title=book.chapters[i],id=book.id+'-'+(i+1);
  assert.ok(typeof title==='string'&&title.trim(),'empty chapter title in '+book.id);
  assert.ok(!chapterIds.has(id),'duplicate chapter id: '+id);chapterIds.add(id);chapterCount++;
 }
}
assert.ok(fs.existsSync('study-guides.js'),'UPSC study guides file missing');
vm.runInNewContext(fs.readFileSync('study-guides.js','utf8'),context);
const guides=context.window.NCERT_STUDY_GUIDES;
assert.ok(guides&&typeof guides==='object','study guides data missing');
for(const [id,guide] of Object.entries(guides)){
 assert.ok(chapterIds.has(id),'study guide references unknown chapter: '+id);
 assert.ok(Array.isArray(guide.points)&&guide.points.length>=3,'high-yield points missing: '+id);
 assert.ok(Array.isArray(guide.links)&&guide.links.length>=2,'cross-topic links missing: '+id);
 assert.ok(Array.isArray(guide.qa)&&guide.qa.length>=2,'Mains questions/answers missing: '+id);
 for(const qa of guide.qa)assert.ok(qa.q&&qa.a,'incomplete Mains answer: '+id);
}
const html=fs.readFileSync('index.html','utf8');
assert.ok(html.includes('id="studyGuide"'),'chapter study guide panel missing');
for(const id of ['chapterModal','noteEditor','chapterStatus','backupModal','exportBtn','importFile','toast','referencesView','referenceModal','referenceList','addReferenceBtn','referenceTitle','saveReferenceBtn','studyGuide'])assert.ok(html.includes('id="'+id+'"'),'missing UI element: '+id);
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
assert.ok(manifest.name&&manifest.start_url&&manifest.display,'manifest fields missing');
for(const icon of manifest.icons||[])assert.ok(fs.existsSync(icon.src),'manifest icon missing: '+icon.src);
const sw=fs.readFileSync('sw.js','utf8');
const assetsMatch=sw.match(/const ASSETS=\[(.*?)\];/s);
assert.ok(assetsMatch,'service worker asset list missing');
for(const match of assetsMatch[1].matchAll(/['"]([^'"]+)['"]/g))assert.ok(fs.existsSync(match[1]),'cached asset missing: '+match[1]);
const app=fs.readFileSync('app.js','utf8');
assert.ok(app.includes('DB_VERSION=2'),'IndexedDB schema must be version 2');
assert.ok(app.includes("createObjectStore('references'"),'reference books store missing');
for(const fn of ['renderReferences','openReferenceForm','saveReference','deleteReference'])assert.ok(app.includes('function '+fn)||app.includes('async function '+fn),fn+' missing');
assert.ok(app.includes('references};'),'reference books missing from backup export');
console.log('NCERT Command validation passed: '+bookIds.size+' books, '+chapterCount+' chapters, reference shelf, '+Object.keys(guides).length+' UPSC study guides, unique IDs, valid manifest and cached assets.');
