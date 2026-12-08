import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const read = p => readFile(new URL('../'+p, import.meta.url),'utf8');
test('EVENT HORIZON y ABYSSAL SIGNAL tienen fichas y cuatro carátulas propias', async () => {
 const sandbox={window:{}}; vm.runInNewContext(await read('assets/data.js'),sandbox);
 const data=sandbox.window.PORTAL_DATA, paths=new Set(), contents=new Set();
 const sw=await read('sw.js');
 for (const name of ['EVENT-HORIZON-404','ABYSSAL-SIGNAL-404']) {
  const entries=data.APPS.filter(a=>a.name===name); assert.equal(entries.length,1);
  const app=entries[0]; assert.equal(data.LANGUAGES[name],'JavaScript');
  for(const [path,size] of [[app.screenshot,'1280 720'],[app.poster,'1024 1536']]) {
   const svg=await read(path); assert.ok(svg.length>10000); assert.ok(svg.includes('viewBox="0 0 '+size+'"')); assert.ok(svg.includes(name)); assert.ok(svg.trimEnd().endsWith('</svg>')); assert.ok(!paths.has(path)); assert.ok(!contents.has(svg)); assert.ok(!sw.includes(path)); paths.add(path); contents.add(svg);
  }
  if(name==='ABYSSAL-SIGNAL-404'){assert.equal(app.delivery,'repository');assert.equal(app.pages,app.github);assert.equal(app.status,'experimental');}
 }
});
