// usage: node lead-magnet/render.js  -> guide.html to PDF, and flags pages whose content overflows
const {chromium}=require('playwright');const path=require('path');
(async()=>{const dir=__dirname;const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+path.join(dir,'guide.html'));await p.evaluate(()=>document.fonts.ready);
const r=await p.$$eval('.page',ps=>ps.map((pg,i)=>{const pb=pg.getBoundingClientRect();let max=0;
 pg.querySelectorAll('*:not(.run):not(.run *):not(svg *)').forEach(e=>{if(e.closest('.run')||e.classList.contains('circles'))return;const r=e.getBoundingClientRect();if(r.height)max=Math.max(max,r.bottom-pb.top)});
 return {page:i+1,bottom:Math.round(max),limit:Math.round(pb.height-17*3.78)}}));
r.forEach(x=>console.log('page',x.page,x.bottom>x.limit?'OVERFLOW '+x.bottom+'>'+x.limit:'ok '+x.bottom));
await p.pdf({path:path.join(dir,'Mind-Body-Awareness-Guide.pdf'),format:'A4',printBackground:true,preferCSSPageSize:true});
if(process.argv[2]){await p.setViewportSize({width:794,height:1123});const ps=await p.$$('.page');for(let i=0;i<ps.length;i++)await ps[i].screenshot({path:process.argv[2]+'/p'+(i+1)+'.png'});}
await b.close();})();
