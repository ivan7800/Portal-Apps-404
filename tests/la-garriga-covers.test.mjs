import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
test('LA-GARRIGA-404 tiene ficha única, URLs propias y dos artes cinematográficos autónomos',async()=>{
 const context={window:{}};vm.runInNewContext(await read('assets/data.js'),context);const d=context.window.PORTAL_DATA;
 const apps=d.APPS.filter(x=>x.name==='LA-GARRIGA-404');assert.equal(apps.length,1);const a=apps[0];
 assert.equal(d.LANGUAGES[a.name],'JavaScript');
 assert.equal(a.pages,'https://ivan7800.github.io/La-Garriga-404/');
 assert.equal(a.github,'https://github.com/ivan7800/La-Garriga-404');
 assert.notEqual(a.screenshot,a.poster);
 const sw=await read('sw.js');
 for(const [p,size] of [[a.screenshot,'1280 720'],[a.poster,'1024 1536']]){
  const svg=await read(p);
  assert.ok(svg.includes('viewBox="0 0 '+size+'"'));
  assert.ok(svg.includes('LA GARRIGA'));
  assert.ok(svg.includes('Cinematic key art')||svg.includes('cinematic key art'));
  assert.match(svg,/<\/svg>\s*$/);
  assert.ok(svg.length>25000,p+' debe contener ilustración propia detallada');
  assert.ok(!/<image\b[^>]+(?:https?:|\/\/)/i.test(svg));
  assert.ok(!sw.includes(p),'no precargar artwork de gran tamaño');
 }
});
