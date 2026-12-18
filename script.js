'use strict';
const $=s=>document.querySelector(s),E=(t,p={})=>Object.assign(document.createElement(t),p);
const T={en:{up:'Upload Template',save:'Save',undo:'Undo',redo:'Redo',prev:'Preview',dl:'Download',front:'Front',back:'Back',upb:'Upload Back',addt:'Add Text',dates:'Add Issue/Expiry Dates',photo:'Upload Photo',addc:'Add to Card',qrg:'Generate QR Code',qrd:'Download QR PNG',layers:'Layers',props:'Properties',open:'Open Saved',ej:'Export JSON',ij:'Import JSON',reset:'Reset',pf:'Print Front',pb:'Print Back',pa:'Print All',close:'Close',zr:'Reset Zoom',needT:'Upload a template first',badf:'Only PNG/JPG allowed',big:'File too large',saved:'Saved in this browser',stor:'Browser storage full/unavailable. Use Export JSON.',bad:'Invalid project file',conf:'Reset project? This cannot be undone.',qph:'Verification URL or record ID',nobk:'No back template',none:'Nothing saved',dup:'Duplicate',del:'Delete',hide:'Hide/Show',lock:'Lock/Unlock',rep:'Replace photo',nolib:'Library not loaded (check internet)',empty:'Upload a card template to begin'},
bn:{up:'টেমপ্লেট আপলোড',save:'সেভ',undo:'আনডু',redo:'রিডু',prev:'প্রিভিউ',dl:'ডাউনলোড',front:'সামনে',back:'পেছনে',upb:'পেছনের টেমপ্লেট',addt:'লেখা যোগ করুন',dates:'ইস্যু/মেয়াদ তারিখ যোগ',photo:'ছবি আপলোড',addc:'কার্ডে যোগ করুন',qrg:'QR কোড তৈরি',qrd:'QR PNG ডাউনলোড',layers:'লেয়ার',props:'প্রপার্টি',open:'সেভ করা খুলুন',ej:'JSON এক্সপোর্ট',ij:'JSON ইমপোর্ট',reset:'রিসেট',pf:'সামনে প্রিন্ট',pb:'পেছনে প্রিন্ট',pa:'সব প্রিন্ট',close:'বন্ধ',zr:'জুম রিসেট',needT:'আগে টেমপ্লেট আপলোড করুন',badf:'শুধু PNG/JPG',big:'ফাইল অনেক বড়',saved:'এই ব্রাউজারে সেভ হয়েছে',stor:'ব্রাউজার স্টোরেজ ভরা। JSON এক্সপোর্ট করুন।',bad:'ভুল প্রজেক্ট ফাইল',conf:'প্রজেক্ট রিসেট করবেন? ফেরানো যাবে না।',qph:'ভেরিফিকেশন URL বা রেকর্ড আইডি',nobk:'পেছনের টেমপ্লেট নেই',none:'কিছু সেভ নেই',dup:'কপি',del:'মুছুন',hide:'লুকান/দেখান',lock:'লক/আনলক',rep:'ছবি বদলান',nolib:'লাইব্রেরি লোড হয়নি (ইন্টারনেট দেখুন)',empty:'শুরু করতে কার্ড টেমপ্লেট আপলোড করুন'}};
Object.assign(T.en,{ovl:'Layer overlaps another layer',dimw:'Back template size differs from front. Each side exports at its own size.',large:'Project is large; browser storage may fail. Export a JSON backup.',tofr:'Bring to front',toba:'Send back',crop:'Crop (drag/pinch)',zip:'ZIP (all)',spot:'Suggest blank spot',spotd:'Moved to a blank area (heuristic). Adjust or Undo.',nospot:'No suitable blank area',ocr:'Scan Text (OCR)',ocrw:'Scanning',ocrd:'Found lines',ust:'Use as text'});Object.assign(T.bn,{ovl:'লেয়ার অন্য লেয়ারের ওপর পড়েছে',dimw:'পেছনের টেমপ্লেটের মাপ সামনের থেকে আলাদা। প্রতিটি নিজের মাপে এক্সপোর্ট হবে।',large:'প্রজেক্ট বড়, ব্রাউজার স্টোরেজে সেভ নাও হতে পারে। JSON ব্যাকআপ নিন।',tofr:'সামনে আনুন',toba:'পেছনে পাঠান',crop:'ক্রপ (টানুন/পিঞ্চ)',zip:'ZIP (সব)',spot:'ফাঁকা জায়গা খুঁজুন',spotd:'ফাঁকা জায়গায় সরানো হয়েছে (আন্দাজ)। ঠিক করুন বা আনডু করুন।',nospot:'উপযুক্ত ফাঁকা জায়গা নেই',ocr:'লেখা স্ক্যান (OCR)',ocrw:'স্ক্যান হচ্ছে',ocrd:'পাওয়া লাইন',ust:'লেখা হিসেবে যোগ'});
const FLD=['Full Name|পূর্ণ নাম','ID Number|আইডি নম্বর','Employee Number|কর্মী নম্বর','Company Name|প্রতিষ্ঠান','Certificate Number|সনদ নম্বর','Course Name|কোর্সের নাম','Custom Text|নিজের লেখা'];
const FD={text:[['t','Text|লেখা','ta'],['ff','Font|ফন্ট','sel',['Noto Sans Bengali','Arial','Georgia','Courier New']],['fs','Size|সাইজ','num'],['b','Bold|বোল্ড','chk'],['i','Italic|ইটালিক','chk'],['c','Color|রং','col'],['al','Align|অ্যালাইন','sel',['left','center','right']],['ls','Letter spacing|অক্ষর ফাঁক','num'],['lh','Line spacing|লাইন ফাঁক','num'],['af','Auto Fit|অটো ফিট','chk']],
photo:[['z','Zoom/Crop|জুম/ক্রপ','rng',1,3,.05],['px','Pan X|সরান X','rng',-50,50,1],['py','Pan Y|সরান Y','rng',-50,50,1],['rad','Rounding %|গোলাকার %','rng',0,50,1],['bw','Border|বর্ডার','num'],['bc','Border color|বর্ডার রং','col']],
qr:[['q','Content|কনটেন্ট','txt'],['qc','Color|রং','col']]};
const FC=[['x','X','num'],['y','Y','num'],['w','Width|প্রস্থ','num'],['h','Height|উচ্চতা','num'],['r','Rotate|ঘোরান','rng',-180,180,1]];
let S={tpl:{front:null,back:null},A:{},L:{front:[],back:[]}},side='front',sel=null,zoom=1,hist=[],hi=-1,drag=null,pend=null,lang=localStorage.getItem('lang')||'en';
const cv=$('#cv'),imgs={},qcache={};
const tr=k=>T[lang][k]||k,uid=()=>Math.random().toString(36).slice(2,9),cur=()=>S.L[side].find(l=>l.id===sel);
const msg=t=>{const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(msg.t);msg.t=setTimeout(()=>e.hidden=true,3500)};
const getImg=s=>{if(!imgs[s]){const i=new Image();i.onload=()=>draw();i.src=s;imgs[s]=i}return imgs[s]};
const sc=()=>(cv.clientWidth/cv.width)||1,hs=()=>30/sc();
function readF(f,max,cb){if(!f)return;if(!/^image\/(png|jpeg)$/.test(f.type))return msg(tr('badf'));if(f.size>max)return msg(tr('big'));const r=new FileReader();r.onload=()=>cb(r.result,f.name);r.readAsDataURL(f)}
// ---------- QR ----------
if(window.qrcode)qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];
function drawQR(g,s,t,col){let q=qcache[t];if(!q){q=qrcode(0,'M');q.addData(t);q.make();qcache[t]=q}const n=q.getModuleCount(),m=s/(n+2);g.fillStyle='#fff';g.fillRect(0,0,s,s);g.fillStyle=col;for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))g.fillRect((c+1)*m,(r+1)*m,m+.5,m+.5)}
// ---------- Render ----------
const fnt=(l,fs)=>`${l.i?'italic ':''}${l.b?'bold ':''}${fs}px "${l.ff}",sans-serif`;
function wrap(g,l,fs){g.font=fnt(l,fs);g.letterSpacing=l.ls+'px';const o=[];for(const p of l.t.split('\n')){let c='';for(const w of p.split(' ')){const t=c?c+' '+w:w;if(g.measureText(t).width>l.w&&c){o.push(c);c=w}else c=t}o.push(c)}return o}
function fit(g,l){let fs=l.fs;if(l.af)while(fs>6){const ls=wrap(g,l,fs);if(ls.length*fs*l.lh<=l.h&&Math.max(...ls.map(s=>g.measureText(s).width))<=l.w)break;fs--}return fs}
function lay(g,l){
 if(l.type==='text'){const fs=fit(g,l),ls=wrap(g,l,fs);g.fillStyle=l.c;g.textBaseline='top';g.textAlign=l.al;const x=l.al==='left'?0:l.al==='center'?l.w/2:l.w;ls.forEach((s,i)=>g.fillText(s,x,i*fs*l.lh))}
 else if(l.type==='photo'){const im=getImg(S.A[l.a]);if(!im.naturalWidth)return;const rd=Math.min(l.w,l.h)*l.rad/100;g.save();g.beginPath();g.roundRect(0,0,l.w,l.h,rd);g.clip();const k=Math.max(l.w/im.naturalWidth,l.h/im.naturalHeight)*l.z,dw=im.naturalWidth*k,dh=im.naturalHeight*k;g.drawImage(im,(l.w-dw)/2+l.px*l.w/100,(l.h-dh)/2+l.py*l.h/100,dw,dh);g.restore();if(l.bw>0){g.lineWidth=l.bw;g.strokeStyle=l.bc;g.beginPath();g.roundRect(l.bw/2,l.bw/2,l.w-l.bw,l.h-l.bw,rd);g.stroke()}}
 else if(l.type==='qr'){try{drawQR(g,l.w,l.q,l.qc)}catch(e){g.fillStyle='#fee';g.fillRect(0,0,l.w,l.h)}}}
function render(c,sd,sh){const g=c.getContext('2d'),t=S.tpl[sd];
 if(!t){c.width=900;c.height=560;g.fillStyle='#fff';g.fillRect(0,0,900,560);g.fillStyle='#64748b';g.font='32px sans-serif';g.textAlign='center';g.fillText(tr(sd==='back'?'nobk':'empty'),450,280);return false}
 const im=getImg(t);if(!im.complete||!im.naturalWidth)return false;
 c.width=im.naturalWidth;c.height=im.naturalHeight;g.drawImage(im,0,0);
 for(const l of S.L[sd]){if(l.hidden)continue;g.save();g.translate(l.x+l.w/2,l.y+l.h/2);g.rotate(l.r*Math.PI/180);g.translate(-l.w/2,-l.h/2);lay(g,l);
  if(sh&&l.id===sel){g.strokeStyle='#2563eb';g.lineWidth=3/sc();g.strokeRect(0,0,l.w,l.h);if(!l.locked){g.fillStyle='#2563eb';const H=hs();g.fillRect(l.w-H,l.h-H,H,H)}}g.restore()}
 return true}
function draw(){if(render(cv,side,true)&&ocr[side].length){const g=cv.getContext('2d');g.save();g.setLineDash([8/sc(),6/sc()]);g.lineWidth=3/sc();ocr[side].forEach((o,i)=>{g.strokeStyle=i===ocrSel?'#e11d48':'#f59e0b';g.strokeRect(o.b.x0,o.b.y0,o.b.x1-o.b.x0,o.b.y1-o.b.y0)});g.restore()}$('#dim').textContent=S.tpl[side]?cv.width+'×'+cv.height+' px':'';$('#bF').className=side==='front'?'on':'';$('#bB').className=side==='back'?'on':'';cv.style.width=zoom*100+'%'}
// ---------- Pointer (touch + mouse) ----------
const pt=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*cv.width/r.width,y:(e.clientY-r.top)*cv.height/r.height}};
const loc=(l,p)=>{const a=-l.r*Math.PI/180,dx=p.x-l.x-l.w/2,dy=p.y-l.y-l.h/2;return{x:dx*Math.cos(a)-dy*Math.sin(a)+l.w/2,y:dx*Math.sin(a)+dy*Math.cos(a)+l.h/2}};
const ptrs=new Map(),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));let gest=null,crop=false,psel=null;
const clampL=l=>{l.w=Math.min(l.w,cv.width);l.h=Math.min(l.h,cv.height);if(l.type==='qr')l.w=l.h=Math.min(l.w,l.h);l.x=clamp(l.x,0,cv.width-l.w);l.y=clamp(l.y,0,cv.height-l.h)};
const ovl=t=>S.L[side].some(o=>o!==t&&!o.hidden&&t.x<o.x+o.w&&t.x+t.w>o.x&&t.y<o.y+o.h&&t.y+t.h>o.y);
const sync=t=>['x','y','w','h','r'].forEach(k=>{const i=$('#pp [data-k='+k+']');if(i)i.value=Math.round(t[k])});
const gd=()=>{const[a,b]=[...ptrs.values()];return{d:Math.hypot(a.x-b.x,a.y-b.y)||1,a:Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI}};
cv.onpointerdown=e=>{if(!S.tpl[side])return;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});const s=cur()||(ptrs.size===2?S.L[side].find(l=>l.id===psel):null);
 if(ptrs.size===2&&s&&!s.locked){sel=s.id;const g=gd();gest={s,d:g.d,a:g.a,w:s.w,h:s.h,r:s.r,z:s.z};drag=null;return}
 if(ptrs.size>1)return;
 const p=pt(e);let m='mv',t=null;
 if(s&&!s.hidden&&!s.locked){const q=loc(s,p),H=hs();if(q.x>s.w-H&&q.x<s.w+H&&q.y>s.h-H&&q.y<s.h+H&&!crop){t=s;m='rs'}}
 if(!t){const ls=S.L[side];for(let i=ls.length-1;i>=0;i--){const l=ls[i];if(l.hidden)continue;const q=loc(l,p);if(q.x>=0&&q.y>=0&&q.x<=l.w&&q.y<=l.h){t=l;break}}}
 const prev=sel;sel=t?t.id:null;if(sel!==prev){crop=false;psel=prev||psel}
 drag=t&&!t.locked?{t,m,p,moved:false}:null;if(drag)try{cv.setPointerCapture(e.pointerId)}catch(x){}ui();draw()};
cv.onpointermove=e=>{if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(gest){if(ptrs.size<2)return;const g=gd(),s=gest.s,f=g.d/gest.d;
  if(crop&&s.type==='photo')s.z=clamp(gest.z*f,1,3);else{s.r=Math.round(((gest.r+g.a-gest.a+540)%360)-180);s.w=Math.max(20,gest.w*f);s.h=s.type==='qr'?s.w:Math.max(20,gest.h*f)}
  gest.moved=true;draw();sync(s);return}
 if(!drag)return;const p=pt(e),t=drag.t;drag.moved=true;
 if(drag.m==='mv'){if(crop&&t.type==='photo'){t.px=clamp(t.px+(p.x-drag.p.x)/t.w*100,-50,50);t.py=clamp(t.py+(p.y-drag.p.y)/t.h*100,-50,50)}else{t.x+=p.x-drag.p.x;t.y+=p.y-drag.p.y;if(!t.r)clampL(t)}drag.p=p}
 else{const q=loc(t,p);t.w=Math.max(20,q.x);t.h=t.type==='qr'?t.w:Math.max(20,q.y);if(!t.r){t.w=Math.min(t.w,cv.width-t.x);t.h=Math.min(t.h,cv.height-t.y);if(t.type==='qr')t.w=t.h=Math.min(t.w,t.h)}}
 draw();sync(t)};
cv.onpointerup=cv.onpointercancel=e=>{ptrs.delete(e.pointerId);if(gest){if(ptrs.size<2){if(gest.moved){commit();ui()}gest=null}return}if(drag&&drag.moved){commit();if(ovl(drag.t))msg(tr('ovl'))}drag=null};
// ---------- Panel ----------
function ui(){ocrUi();const l=cur(),P=$('#pp'),LL=$('#ll');P.innerHTML='';LL.innerHTML='';
 S.L[side].forEach(x=>LL.append(E('button',{className:'li'+(x.id===sel?' on':''),textContent:(ovl(x)&&!x.hidden?'⚠ ':'')+(x.hidden?'🚫 ':'')+(x.locked?'🔒 ':'')+x.type+': '+(x.t||x.q||x.fn||''),onclick:()=>{sel=x.id;ui();draw()}})));
 if(!l)return;
 [...FC,...FD[l.type]].forEach(([k,lb,ty,a,b,st])=>{const L=E('label',{textContent:lb.split('|')[lang==='bn'?1:0]||lb});let i;
  if(ty==='ta')i=E('textarea');else if(ty==='sel'){i=E('select');a.forEach(o=>i.append(new Option(o,o)))}else{i=E('input');i.type={num:'number',chk:'checkbox',col:'color',rng:'range',txt:'text'}[ty];if(ty==='rng'){i.min=a;i.max=b;i.step=st}}
  i.dataset.k=k;if(ty==='chk')i.checked=!!l[k];else i.value=l[k];
  i.oninput=()=>{if(l.locked&&k!=='x')return;l[k]=ty==='chk'?i.checked:(ty==='num'||ty==='rng')?(+i.value||0):i.value;if(l.type==='qr'&&(k==='w'||k==='h'))l.w=l.h=l[k];draw()};
  i.onchange=commit;L.append(i);P.append(L)});
 const A=E('div',{className:'acts'}),ac=(t,f)=>A.append(E('button',{textContent:tr(t),onclick:f}));
 ac('dup',()=>{const c={...l,id:uid(),x:l.x+20,y:l.y+20,locked:false};S.L[side].push(c);sel=c.id;commit();ui();draw()});
 ac('hide',()=>{l.hidden=!l.hidden;commit();ui();draw()});ac('lock',()=>{l.locked=!l.locked;commit();ui();draw()});
 ac('spot',()=>{const p=spot(l);if(!p)return msg(tr('nospot'));l.x=p.x;l.y=p.y;commit();ui();draw();msg(tr('spotd'))});
 ac('tofr',()=>{const a=S.L[side];a.splice(a.indexOf(l),1);a.push(l);commit();ui();draw()});ac('toba',()=>{const a=S.L[side];a.splice(a.indexOf(l),1);a.unshift(l);commit();ui();draw()});
 ac('del',()=>{S.L[side]=S.L[side].filter(x=>x!==l);sel=null;commit();ui();draw()});
 if(l.type==='photo'){A.append(E('button',{className:crop?'on':'',textContent:tr('crop')+(crop?' ✔':''),onclick:()=>{crop=!crop;ui()}}));const r=E('label',{className:'btn'}),inp=E('input',{type:'file',accept:'image/png,image/jpeg',hidden:true});r.append(E('span',{textContent:tr('rep')}),inp);inp.onchange=()=>readF(inp.files[0],15e6,(d,n)=>{const id=uid();S.A[id]=d;l.a=id;l.fn=n;commit();ui();draw()});A.append(r)}
 P.append(A)}
// ---------- Layers ----------
const add=l=>{if(!l.r)clampL(l);S.L[side].push(l);sel=l.id;commit();ui();draw()};
const need=()=>S.tpl[side]?true:(msg(tr('needT')),false);
const base=(type,o)=>({id:uid(),type,x:Math.round(cv.width*.1),y:Math.round(cv.height*.4),w:200,h:60,r:0,hidden:false,locked:false,...o});
function mkText(t,y){return base('text',{t,y:Math.round(cv.height*y),w:Math.round(cv.width*.5),h:Math.round(cv.height*.1),ff:'Noto Sans Bengali',fs:Math.round(cv.height*.05),b:false,i:false,c:'#000000',al:'left',ls:0,lh:1.2,af:true})}
$('#bAddT').onclick=()=>{if(!need())return;const v=$('#fld').value;add(mkText(v.split('|')[lang==='bn'?1:0],.4))};
$('#bDates').onclick=()=>{if(!need())return;const d=new Date(),e=new Date(d.getFullYear()+1,d.getMonth(),d.getDate());if(e.getMonth()!==d.getMonth())e.setDate(0);/* Feb 29 -> Feb 28 */
 const f=x=>x.toLocaleDateString(lang==='bn'?'bn-BD':'en-GB',{day:'numeric',month:'long',year:'numeric'});
 add(mkText((lang==='bn'?'ইস্যু: ':'Issue Date: ')+f(d),.55));add(mkText((lang==='bn'?'মেয়াদ: ':'Expiry Date: ')+f(e),.65))};
$('#fP').onchange=e=>{readF(e.target.files[0],15e6,(d,n)=>{pend={d,n};$('#pvI').src=d;$('#pvP').hidden=false;e.target.value=''})};
$('#bAddP').onclick=()=>{if(!pend||!need())return;const id=uid();S.A[id]=pend.d;const w=Math.round(cv.width*.25);add(base('photo',{a:id,fn:pend.n,w,h:Math.round(w*1.25),z:1,px:0,py:0,rad:0,bw:0,bc:'#ffffff'}));pend=null;$('#pvP').hidden=true};
$('#bQg').onclick=()=>{const t=$('#qt').value.trim();if(!t)return;try{drawQR($('#qp').getContext('2d'),200,t,'#000000');$('#qv').hidden=false}catch(e){msg(window.qrcode?'QR error: text too long':tr('nolib'))}};
$('#bQa').onclick=()=>{const t=$('#qt').value.trim();if(!t||!need())return;const w=Math.round(cv.width*.2);add(base('qr',{q:t,qc:'#000000',w,h:w}))};
$('#bQd').onclick=()=>{const t=$('#qt').value.trim();if(!t)return;const c=E('canvas',{width:800,height:800});drawQR(c.getContext('2d'),800,t,'#000000');c.toBlob(b=>dl(b,'qr.png'))};
// ---------- History / save ----------
function commit(){const sn=JSON.stringify(S.L);if(hist[hi]===sn){auto();return}hist=hist.slice(0,hi+1);hist.push(sn);if(hist.length>60)hist.shift();hi=hist.length-1;auto()}
function auto(show){try{const j=JSON.stringify(S);localStorage.setItem('idcs',j);if(j.length>4e6&&!auto.w){auto.w=1;msg(tr('large'))}else if(show)msg(tr('saved'));return true}catch(e){msg(tr('stor'));return false}}
function go(i){if(i<0||i>=hist.length)return;hi=i;S.L=JSON.parse(hist[i]);sel=null;ui();draw();auto()}
$('#bUndo').onclick=()=>go(hi-1);$('#bRedo').onclick=()=>go(hi+1);$('#bSave').onclick=()=>auto(true);
function valid(d){const ok=x=>x==null||/^data:image\/(png|jpeg);base64,/.test(x);if(!d||typeof d!=='object'||!d.tpl||!d.L||!d.A||!ok(d.tpl.front)||!ok(d.tpl.back))return false;for(const k in d.A)if(!d.A[k]||!ok(d.A[k]))return false;
 for(const s of['front','back']){if(!Array.isArray(d.L[s]))return false;for(const l of d.L[s]){if(!['text','photo','qr'].includes(l.type))return false;for(const k of['x','y','w','h','r'])if(!Number.isFinite(l[k]))return false;if(l.type==='photo'&&!d.A[l.a])return false;if(l.type==='text'&&typeof l.t!=='string')return false;if(l.type==='qr'&&typeof l.q!=='string')return false}}return true}
function load(d){S={tpl:{front:d.tpl.front||null,back:d.tpl.back||null},A:d.A,L:{front:d.L.front,back:d.L.back}};side='front';sel=null;ocr={front:[],back:[]};hist=[];hi=-1;commit();ui();draw()}
$('#bOpen').onclick=()=>{try{const d=JSON.parse(localStorage.getItem('idcs'));if(!d)return msg(tr('none'));valid(d)?load(d):msg(tr('bad'))}catch(e){msg(tr('bad'))}};
$('#bEj').onclick=()=>dl(new Blob([JSON.stringify({app:'idcs',v:1,...S})],{type:'application/json'}),'id-card-project.json');
$('#fIj').onchange=async e=>{try{const d=JSON.parse(await e.target.files[0].text());valid(d)?load(d):msg(tr('bad'))}catch(x){msg(tr('bad'))}e.target.value=''};
$('#bReset').onclick=()=>{if(!confirm(tr('conf')))return;S={tpl:{front:null,back:null},A:{},L:{front:[],back:[]}};side='front';sel=null;hist=[];hi=-1;commit();ui();draw()};
// ---------- Templates / sides ----------
$('#fT').onchange=e=>{readF(e.target.files[0],30e6,d=>{S.tpl.front=d;side='front';ocr.front=[];commit();ui();draw()});e.target.value=''};
$('#fB').onchange=e=>{readF(e.target.files[0],30e6,d=>{S.tpl.back=d;side='back';sel=null;ocr.back=[];const bi=new Image();bi.onload=()=>{const f=getImg(S.tpl.front);if(f.naturalWidth&&(f.naturalWidth!==bi.naturalWidth||f.naturalHeight!==bi.naturalHeight))msg(tr('dimw'))};bi.src=d;commit();ui();draw()});e.target.value=''};
$('#bF').onclick=()=>{side='front';sel=null;ui();draw()};
$('#bB').onclick=()=>{if(!S.tpl.back)return msg(tr('nobk'));side='back';sel=null;ui();draw()};
$('#zi').onclick=()=>{zoom=Math.min(4,zoom+.25);draw()};$('#zo').onclick=()=>{zoom=Math.max(.5,zoom-.25);draw()};$('#zr').onclick=()=>{zoom=1;draw()};
// ---------- Export / print ----------
function dl(b,n){const a=E('a',{href:URL.createObjectURL(b),download:n});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
const off=s=>{const c=E('canvas');return render(c,s,false)?c:null};
function png(s){const c=off(s);if(!c)return msg(tr(s==='back'?'nobk':'needT'));c.toBlob(b=>dl(b,'card-'+s+'.png'))}
$('#xPNGf').onclick=()=>png('front');$('#xPNGb').onclick=()=>png('back');
$('#xPDF').onclick=()=>{if(!window.jspdf)return msg(tr('nolib'));let pdf;for(const s of['front','back']){const c=off(s);if(!c){if(s==='front')return msg(tr('needT'));continue}const o=c.width>c.height?'l':'p';if(!pdf)pdf=new jspdf.jsPDF({orientation:o,unit:'px',format:[c.width,c.height],compress:true});else pdf.addPage([c.width,c.height],o);pdf.addImage(c.toDataURL('image/png'),'PNG',0,0,c.width,c.height)}pdf.save('id-card.pdf')};
const txtStr=()=>{let o='ID Card Studio export\n';for(const s of['front','back']){if(!S.tpl[s])continue;o+='\n['+s.toUpperCase()+']\n';S.L[s].forEach(l=>{o+=l.type==='text'?'Text: '+l.t+'\n':l.type==='photo'?'Photo file: '+(l.fn||'unknown')+' (not embedded in TXT)\n':'QR content: '+l.q+'\n'})}return o};$('#xTXT').onclick=()=>dl(new Blob([txtStr()],{type:'text/plain'}),'card-info.txt');
$('#bDl').onclick=()=>{$('#dlp').hidden=!$('#dlp').hidden};
$('#bPrev').onclick=()=>{const b=$('#pvb');b.innerHTML='';for(const s of['front','back']){const c=off(s);if(c)b.append(E('img',{src:c.toDataURL('image/png')}))}if(!b.children.length)return msg(tr('needT'));$('#dlgP').showModal()};
async function prt(list){const pa=$('#pa');pa.innerHTML='';for(const s of list){const c=off(s);if(c)pa.append(E('img',{src:c.toDataURL('image/png')}))}if(!pa.children.length)return msg(tr('nobk'));await Promise.all([...pa.children].map(i=>i.decode()));window.print()}
$('#pPf').onclick=()=>prt(['front']);$('#pPb').onclick=()=>prt(['back']);$('#pPa').onclick=()=>prt(['front','back']);$('#pX').onclick=()=>$('#dlgP').close();
$('#xZIP').onclick=async()=>{if(!S.tpl.front)return msg(tr('needT'));try{await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js')}catch(e){return msg(tr('nolib'))}
 const z=new JSZip();for(const s of['front','back']){const c=off(s);if(c)z.file('card-'+s+'.png',c.toDataURL('image/png').split(',')[1],{base64:true})}
 z.file('card-info.txt',txtStr());z.file('project.json',JSON.stringify({app:'idcs',v:1,...S}));dl(await z.generateAsync({type:'blob'}),'id-card.zip')};
// ---------- Blank-space suggestion (plain canvas math, heuristic) ----------
function spot(l){const t=getImg(S.tpl[side]);if(!t.naturalWidth)return null;const k=Math.max(1,Math.round(Math.max(t.naturalWidth,t.naturalHeight)/300)),W=Math.ceil(t.naturalWidth/k),H=Math.ceil(t.naturalHeight/k);
 const c=E('canvas',{width:W,height:H}),g=c.getContext('2d');g.drawImage(t,0,0,W,H);const d=g.getImageData(0,0,W,H).data,M=W+1,I=new Float64Array(M*(H+1)),Q=new Float64Array(M*(H+1));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const o=(y*W+x)*4,v=.299*d[o]+.587*d[o+1]+.114*d[o+2];I[(y+1)*M+x+1]=v+I[y*M+x+1]+I[(y+1)*M+x]-I[y*M+x];Q[(y+1)*M+x+1]=v*v+Q[y*M+x+1]+Q[(y+1)*M+x]-Q[y*M+x]}
 const w=Math.max(2,Math.round(l.w/k)),h=Math.max(2,Math.round(l.h/k));if(w>=W||h>=H)return null;
 const sm=(A,x,y)=>A[(y+h)*M+x+w]-A[y*M+x+w]-A[(y+h)*M+x]+A[y*M+x],others=S.L[side].filter(o=>o!==l&&!o.hidden),st=Math.max(1,Math.round(8/k));let best=null,bv=1e18;
 for(let y=0;y<=H-h;y+=st)for(let x=0;x<=W-w;x+=st){if(others.some(o=>x*k<o.x+o.w&&(x+w)*k>o.x&&y*k<o.y+o.h&&(y+h)*k>o.y))continue;const n=w*h,m=sm(I,x,y)/n,v=sm(Q,x,y)/n-m*m;if(v<bv){bv=v;best={x:x*k,y:y*k}}}
 return best}
// ---------- Language ----------
function applyL(){document.documentElement.lang=lang;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=tr(e.dataset.t));$('#qt').placeholder=tr('qph');
 const f=$('#fld');f.innerHTML='';FLD.forEach(o=>f.append(new Option(o.split('|')[lang==='bn'?1:0],o)));$('#bLang').textContent=lang==='bn'?'English':'বাংলা';ui();draw()}
$('#bLang').onclick=()=>{lang=lang==='bn'?'en':'bn';localStorage.setItem('lang',lang);applyL()};
// ---------- OCR (helper only: never edits the template) ----------
let ocr={front:[],back:[]},ocrSel=null;
const guess=t=>/name|নাম/i.test(t)?'Name':/\bid\b|আইডি|নম্বর|no\./i.test(t)?'ID':/date|dob|exp|তারিখ|মেয়াদ/i.test(t)?'Date':/company|ltd|inc|কোম্পানি|প্রতিষ্ঠান/i.test(t)?'Company':'';
const loadScript=u=>new Promise((ok,no)=>{if(window.Tesseract)return ok();document.head.append(E('script',{src:u,onload:ok,onerror:no}))});
$('#bOcr').onclick=async()=>{if(!S.tpl[side])return msg(tr('needT'));const b=$('#bOcr'),st=$('#ocrS');b.disabled=true;st.textContent=tr('ocrw')+'…';
 try{await loadScript('https://cdnjs.cloudflare.com/ajax/libs/tesseract.js/5.1.1/tesseract.min.js');
  const r=await Tesseract.recognize(S.tpl[side],$('#ol').value,{logger:m=>{if(m.status==='recognizing text')st.textContent=tr('ocrw')+' '+Math.round(m.progress*100)+'%'}});
  const d=r.data,ls=d.lines||(d.blocks||[]).flatMap(x=>x.paragraphs.flatMap(p=>p.lines));
  ocr[side]=ls.filter(l=>l.text.trim()).map(l=>({t:l.text.trim(),c:Math.round(l.confidence),b:l.bbox}));ocrSel=null;st.textContent=tr('ocrd')+': '+ocr[side].length}
 catch(e){st.textContent=tr('nolib')}
 b.disabled=false;ocrUi();draw()};
function ocrUi(){const L=$('#ocrL');L.innerHTML='';ocr[side].forEach((o,i)=>{const r=E('div',{className:'orow'}),g=guess(o.t),inp=E('input',{value:o.t});
 inp.oninput=()=>o.t=inp.value;inp.onfocus=()=>{ocrSel=i;draw()};
 r.append(E('small',{textContent:o.c+'%'+(g?' · '+g:'')}),inp,E('button',{textContent:tr('ust'),onclick:()=>{if(!need())return;const b=o.b,h=b.y1-b.y0,l=mkText(o.t,0);Object.assign(l,{x:b.x0,y:Math.min(b.y1+10,cv.height-h),w:Math.max(100,b.x1-b.x0),h,fs:Math.round(h*.8)});add(l)}}));L.append(r)})}
// ---------- Init ----------
try{const d=JSON.parse(localStorage.getItem('idcs'));if(d&&valid(d))S={tpl:d.tpl,A:d.A,L:d.L}}catch(e){}
hist=[JSON.stringify(S.L)];hi=0;applyL();
