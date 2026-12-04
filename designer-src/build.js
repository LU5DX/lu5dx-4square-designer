const fs=require('fs');const strip=s=>s.replace(/\nif \(typeof module[^\n]*\n?/,'\n');
let h=fs.readFileSync('template.html','utf8');
h=h.replace('/*__CSS__*/',()=>fs.readFileSync('style.css','utf8')).replace('/*__CORE__*/',()=>strip(fs.readFileSync('core.js','utf8'))).replace('/*__MODEL__*/',()=>strip(fs.readFileSync('model.js','utf8'))).replace('/*__NEC__*/',()=>strip(fs.readFileSync('nec.js','utf8'))).replace('/*__WASI__*/',()=>strip(fs.readFileSync('wasi.js','utf8'))).replace('/*__WASM__*/',()=>fs.readFileSync('nec2c.wasm').toString('base64')).replace('/*__UI__*/',()=>fs.readFileSync('ui.js','utf8'));
fs.mkdirSync('../docs/designer',{recursive:true});fs.writeFileSync('../docs/designer/index.html',h);console.log('bytes',h.length);
