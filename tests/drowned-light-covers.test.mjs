import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
test('THE-DROWNED-LIGHT-404 tiene ficha única y arte autónomo',async()=>{const s={window:{}};vm.runInNewContext(await read('assets/data.js'),s);const d=s.window.PORTAL_DATA;const a=d.APPS.filter(x=>x.name==='THE-DROWNED-LIGHT-404');assert.equal(a.length,1);assert.equal(d.LANGUAGES[a[0].name],'JavaScript');assert.notEqual(a[0].poster,a[0].screenshot);for(const [p,size] of [[a[0].screenshot,'1280 720'],[a[0].poster,'1024 1536']]){const svg=await read(p);assert.ok(svg.includes('viewBox="0 0 '+size+'"'));const b=Buffer.from(svg.match(/data:image\/jpeg;base64,([A-Za-z0-9+/=]+)/)[1],'base64');assert.equal(b.subarray(0,3).toString('hex'),'ffd8ff');assert.equal(b.subarray(-2).toString('hex'),'ffd9');assert.ok(!(await read('sw.js')).includes(p));}});
