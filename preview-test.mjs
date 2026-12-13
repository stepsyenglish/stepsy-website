#!/usr/bin/env node
/* preview-test.mjs - deploy the repo to a preview branch, never production.
   Usage: CF_API_TOKEN=... node preview-test.mjs --hash sha256|md5 [--protocol raw|assets] [--branch preview-test] */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const ACCT='9ddfeeb93433d19b0bae8b257fb3fc98', PROJ='stepsy', REPO='/downloads/repo';
const argv=process.argv.slice(2); const arg=(n,d)=>{const i=argv.indexOf(n);return i>=0?argv[i+1]:d;};
const algo=arg('--hash','md5'), protocol=arg('--protocol','raw'), branch=arg('--branch','preview-test');
const token=process.env.CF_API_TOKEN; if(!token){console.error('missing CF_API_TOKEN');process.exit(2);}
const H=(b)=>crypto.createHash(algo).update(b).digest('hex');
const EXCLUDE=[/^publish\.mjs$/,/^preview-test\.mjs$/,/^checks\.mjs$/,/^checks\.json$/,/^PUBLISHING-RULES\.md$/,/^NOTES-.*\.md$/,/^\./,/^README\.md$/,/^tools\//,/^promote\.mjs$/];
const files=[];
for(const rel of fs.readdirSync(REPO,{recursive:true})){
  const p=rel.split(path.sep).join('/');
  if(EXCLUDE.some(r=>r.test(p))) continue;
  const abs=path.join(REPO,p); if(!fs.statSync(abs).isFile()) continue;
  const buf=fs.readFileSync(abs); files.push({p:'/'+p,buf,hash:H(buf)});
}
console.log('files',files.length,'hash',algo,'protocol',protocol,'branch',branch);
const api=(p,o={})=>fetch('https://api.cloudflare.com/client/v4'+p,{...o,headers:{Authorization:'Bearer '+token,...(o.headers||{})}});
const manifest={}; for(const f of files) manifest[f.p]=f.hash;
const ct=(p)=>p.endsWith('.html')?'text/html':p.endsWith('.js')?'application/javascript':p.endsWith('.css')?'text/css':p.endsWith('.json')?'application/json':'application/octet-stream';
if(protocol==='assets'){
  const t=await (await api(`/accounts/${ACCT}/pages/projects/${PROJ}/upload-token`)).json();
  if(!t.success){console.error('upload-token',JSON.stringify(t.errors));process.exit(1);}
  const J={Authorization:'Bearer '+t.result.jwt};
  const hashes=files.map(f=>f.hash);
  const cm=await (await fetch('https://api.cloudflare.com/client/v4/pages/assets/check-missing',{method:'POST',headers:{...J,'Content-Type':'application/json'},body:JSON.stringify({hashes})})).json();
  const missing=cm.result||[];
  console.log('missing assets',missing.length);
  if(missing.length){
    const toUp=files.filter(f=>missing.includes(f.hash));
    for(let i=0;i<toUp.length;i+=40){
      const body=toUp.slice(i,i+40).map(f=>({key:f.hash,value:f.buf.toString('base64'),metadata:{contentType:ct(f.p)},base64:true}));
      const up=await fetch('https://api.cloudflare.com/client/v4/pages/assets/upload',{method:'POST',headers:{...J,'Content-Type':'application/json'},body:JSON.stringify(body)});
      if(!up.ok){console.error('asset upload failed',up.status,(await up.text()).slice(0,300));process.exit(1);}
    }
    await fetch('https://api.cloudflare.com/client/v4/pages/assets/upsert-hashes',{method:'POST',headers:{...J,'Content-Type':'application/json'},body:JSON.stringify({hashes})});
  }
  const fd=new FormData();
  fd.append('manifest',JSON.stringify(manifest));
  fd.append('branch',branch);
  fd.append('commit_message','preview test '+algo+' '+protocol);
  const dr=await (await api(`/accounts/${ACCT}/pages/projects/${PROJ}/deployments`,{method:'POST',body:fd})).json();
  if(!dr.success){console.error('deploy failed',JSON.stringify(dr.errors));process.exit(1);}
  console.log(JSON.stringify({id:dr.result.id,url:dr.result.url,env:dr.result.environment}));
} else {
  const fd=new FormData();
  fd.append('manifest',JSON.stringify(manifest));
  fd.append('branch',branch);
  fd.append('commit_message','preview test '+algo+' '+protocol);
  for(const f of files) fd.append(f.p,new Blob([f.buf],{type:ct(f.p)}),f.p);
  const dr=await (await api(`/accounts/${ACCT}/pages/projects/${PROJ}/deployments`,{method:'POST',body:fd})).json();
  if(!dr.success){console.error('deploy failed',JSON.stringify(dr.errors));process.exit(1);}
  console.log(JSON.stringify({id:dr.result.id,url:dr.result.url,env:dr.result.environment}));
}
