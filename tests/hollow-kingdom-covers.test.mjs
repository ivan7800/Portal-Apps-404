import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
test('HOLLOW-KINGDOM-404 dispone de una ficha única y dos composiciones cinematográficas autónomas',async()=>{
 const s={window:{}};vm.runInNewContext(await read('assets/data.js'),s);
 const d=s.window.PORTAL_DATA, apps=d.APPS.filter(a=>a.name==='HOLLOW-KINGDOM-404');assert.equal(apps.length,1);
 const a=apps[0];assert.equal(a.pages,'https://ivan7800.github.io/HOLLOW-KINGDOM-404/');assert.equal(a.github,'https://github.com/ivan7800/HOLLOW-KINGDOM-404');assert.equal(d.LANGUAGES[a.name],'JavaScript');assert.notEqual(a.screenshot,a.poster);
 const sw=await read('sw.js');const images=[];
 for(const [p,size] of [[a.screenshot,'1280 720'],[a.poster,'1024 1536']]){
  const svg=await read(p);assert.ok(svg.includes('viewBox="0 0 '+size+'"'));assert.ok(svg.includes('HOLLOW KINGDOM 404'));assert.ok(svg.trimEnd().endsWith('</svg>'));assert.ok(svg.includes('data:image/png;base64,iVBOR'));assert.ok(svg.length>2000000);assert.ok(!sw.includes(p));images.push(svg);
 }assert.notEqual(images[0],images[1]);
});
