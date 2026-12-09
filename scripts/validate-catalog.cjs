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
const html=fs.readFileSync('index.html','utf8');
for(const id of ['chapterModal','noteEditor','chapterStatus','backupModal','exportBtn','importFile','toast','referencesView','referenceModal','referenceList','addReferenceBtn','referenceTitle','saveReferenceBtn'])assert.ok(html.includes('id="'+id+'"'),'missing UI element: '+id);
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
assert.ok(manifest.name&&manifest.start_url&&manifest.display,'manifest fields missing');
for(const icon of manifest.icons||[])assert.ok(fs.existsSync(icon.src),'manifest icon missing: '+icon.src);
const sw=fs.readFileSync('sw.js','utf8');
const assetsMatch=sw.match(/const ASSETS=\[(.*?)\];/s);
assert.ok(assetsMatch,'service worker asset list missing');
for(const match of assetsMatch[1].matchAll(/['"]([^'"]+)['"]/g))assert.ok(fs.existsSync(match[1]),'cached asset missing: '+match[1]);
const app=fs.readFileSync('app.js','utf8');\nassert.ok(app.includes('DB_VERSION=2'),'IndexedDB schema must be version 2');\nassert.ok(app.includes("createObjectStore('references'"),'reference books store missing');\nfor(const fn of ['renderReferences','openReferenceForm','saveReference','deleteReference'])assert.ok(app.includes('function '+fn)||app.includes('async function '+fn),fn+' missing');\nassert.ok(app.includes('references};'),'reference books missing from backup export');\nconsole.log('NCERT Command validation passed: '+bookIds.size+' books, '+chapterCount+' chapters, reference shelf, unique IDs, valid manifest and cached assets.');
