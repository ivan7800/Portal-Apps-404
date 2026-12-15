import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
test('NIGHT-PATROL-404 tiene ficha única y dos ilustraciones locales distintas',async()=>{const s={window:{}};vm.runInNewContext(await read('assets/data.js'),s);const d=s.window.PORTAL_DATA;const a=d.APPS.filter(x=>x.name==='NIGHT-PATROL-404');assert.equal(a.length,1);assert.equal(d.LANGUAGES[a[0].name],'JavaScript');assert.notEqual(a[0].poster,a[0].screenshot);const sw=await read('sw.js');for(const [p,size] of [[a[0].screenshot,'1280 720'],[a[0].poster,'1024 1536']]){const svg=await read(p);assert.ok(svg.includes('viewBox="0 0 '+size+'"'));assert.ok(svg.includes('NIGHT-PATROL-404'));assert.ok(svg.includes('BLACKWOOD COUNTY'));assert.ok(svg.trimEnd().endsWith('</svg>'));assert.ok(!/https?:\/\//.test(svg.replace('http://www.w3.org/2000/svg','')));assert.ok(!sw.includes(p));}});
