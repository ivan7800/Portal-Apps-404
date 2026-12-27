import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
test('ARCADE-WORLD-404 tiene ficha única y arte de portada y carátula autónomos',async()=>{
 const context={window:{}};vm.runInNewContext(await read('assets/data.js'),context);const data=context.window.PORTAL_DATA;
 const list=data.APPS.filter(x=>x.name==='ARCADE-WORLD-404');assert.equal(list.length,1);const app=list[0];
 assert.equal(data.LANGUAGES[app.name],'JavaScript');
 assert.equal(app.pages,'https://ivan7800.github.io/ARCADE-WORLD-404/');
 assert.equal(app.github,'https://github.com/ivan7800/ARCADE-WORLD-404');
 assert.notEqual(app.screenshot,app.poster);
 const sw=await read('sw.js');
 for(const [path,size] of [[app.screenshot,'1280 720'],[app.poster,'1024 1536']]){
  const svg=await read(path);
  assert.ok(svg.includes('viewBox="0 0 '+size+'"'));
  assert.ok(svg.includes('ARCADE WORLD'));
  assert.ok(svg.includes('THE ARCADE NEVER CLOSES'));
  assert.match(svg,/<\/svg>\s*$/);
  assert.ok(svg.length>45000, 'Illustration should be original and detailed');
  assert.ok(!/<image\b[^>]+(?:https?:|\/\/)/i.test(svg));
  assert.ok(!sw.includes(path));
 }
});
