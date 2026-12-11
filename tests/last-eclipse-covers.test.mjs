import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const read=p=>readFile(new URL('../'+p,import.meta.url));
test('THE-LAST-ECLIPSE-404 tiene ficha única y dos imágenes locales',async()=>{const s={window:{}};vm.runInNewContext((await read('assets/data.js')).toString(),s);const d=s.window.PORTAL_DATA;const a=d.APPS.filter(x=>x.name==='THE-LAST-ECLIPSE-404');assert.equal(a.length,1);assert.equal(d.LANGUAGES[a[0].name],'JavaScript');assert.notEqual(a[0].poster,a[0].screenshot);const jpg=await read(a[0].screenshot),webp=await read(a[0].poster);assert.equal(jpg.subarray(0,3).toString('hex'),'ffd8ff');assert.equal(jpg.subarray(-2).toString('hex'),'ffd9');assert.equal(webp.subarray(0,4).toString(),'RIFF');assert.equal(webp.subarray(8,12).toString(),'WEBP');assert.ok(jpg.length>100000&&webp.length>100000);const sw=(await read('sw.js')).toString();assert.ok(!sw.includes(a[0].screenshot)&&!sw.includes(a[0].poster));});
