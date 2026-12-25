import { spawnSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import os from 'node:os';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const html=path.join(root,'tools/model-nhi/render.html');
const chrome='C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const profile=path.join(os.tmpdir(),'sen3d-model-render');
const r=spawnSync(chrome,['--headless=new','--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files',`--user-data-dir=${profile}`,'--virtual-time-budget=60000','--dump-dom',new URL(`file:///${html.replaceAll('\\','/')}`).href],{encoding:'utf8',maxBuffer:100*1024*1024,timeout:120000});
if(r.error)throw r.error;if(r.status!==0)throw new Error(r.stderr||`Chrome exit ${r.status}`);
const hit=r.stdout.match(/<pre id="out">([\s\S]*?)<\/pre>/);if(!hit)throw new Error('Chrome output không có #out');
const data=JSON.parse(hit[1].replaceAll('&quot;','"').replaceAll('&amp;','&'));
const out=path.join(root,'assets/model-nhi');await mkdir(out,{recursive:true});
for(const [name,url] of Object.entries(data)){if(!url.startsWith('data:image/webp;base64,'))throw new Error(`Sai định dạng: ${name}`);await writeFile(path.join(out,`${name}.webp`),Buffer.from(url.split(',')[1],'base64'));}
console.log(`Đã ghi ${Object.keys(data).length} ảnh.`);
