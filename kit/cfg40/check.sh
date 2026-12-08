#!/bin/bash
# usage: check.sh id... -> build + cari MISS/ERR + urutan scene
cd /home/user/masasih-produksi/kit
for i in "$@"; do python3 build.py $i >/dev/null || echo "BUILD FAIL $i"; done
node -e "
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();let err='';p.on('pageerror',e=>err+=' ERR '+e.message);p.on('console',m=>{if(/MISS/.test(m.text()))err+=' '+m.text()});
for(const s of process.argv.slice(1)){err='';await p.goto('http://127.0.0.1:8765/scene.html?a=v&s='+s);try{await p.waitForFunction('window.READY===true',{timeout:15000});for(let t=0.6;t<await p.evaluate(()=>DUR);t+=0.9)await p.evaluate(t=>draw(t),t);const r=await p.evaluate(()=>S.map(x=>x.t0.toFixed(1)).join(' '));console.log(s.padEnd(15),err?err.slice(0,240):'OK',' |',r);}catch(e){console.log(s,'TIMEOUT',err.slice(0,200));}}
await b.close();})()" "$@"
