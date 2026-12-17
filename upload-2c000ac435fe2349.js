/* Омега Пласт — логіка сайту. Ціни беруться з prices.js */
{
/* CRM: сюди вставити адресу веб-застосунку Google Apps Script (Розгорнути → Веб-застосунок).
   Поки порожньо — кнопка «Надіслати заявку» схована, працює тільки Telegram. */
const CRM_URL='';
const PHONE='380688585073', TG='olexandr_omegaplast';
const FORM={url:'https://docs.google.com/forms/d/e/1FAIpQLSctTOsrM8fOvyd2sqje5DDsFXIOGozpOBGL3c4DFkSjajQtXA/formResponse',text:'entry.689810802',phone:'entry.1478066652'};
const BB=window.BIGBAGS||[], $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Велике замовлення (поріг у prices.js → VOLUME) */
const VOL=window.VOLUME||{};
const bigOrd=(what)=>`<div class="bigord" role="status"><i class="bo-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z"/></svg></i><div><b>Велике замовлення</b><span>${what}: індивідуальний прорахунок. Менеджер порахує й відповість.</span></div></div>`;
const money=n=>n>=100?Math.round(n).toLocaleString('uk-UA'):(+n).toFixed(2).replace('.',',');
const minOf=a=>a.length?Math.min(...a):null;
const ARW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const TOPS={open:{n:'Відкритий',d:'Засипати зверху, без рукава'},spout:{n:'Верхній клапан',d:'Завантажувальний рукав, захищає від пилу'},skirt:{n:'Фартух (юбка)',d:'Тканинна спідниця, зав’язується'}};
const BOTS={flat:{n:'Глухе дно',d:'Найдешевше, при розвантаженні розрізають'},spout:{n:'Нижній клапан',d:'Розвантажувальний рукав, висипати порціями'}};
const LOOPS={'2/3':'Стропи на 2/3','full':'Стропи до дна','2loop':'2 петлі'};
const loopTxt=l=>l==='2loop'?'2 петлі':l==='full'?'4 стропи до дна':'4 стропи на 2/3';
const SIZES=[...new Set(BB.map(r=>r.size))];

/* ================= SVG біг-бега ================= */
const defs=document.createElement('div');
defs.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<pattern id="pw" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 2.5h5M2.5 0v5" stroke="#0f2a5c" stroke-width=".5" opacity=".09"/></pattern>
<linearGradient id="gf" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#eef3f7"/></linearGradient>
<linearGradient id="gs" x1="0" x2="1"><stop offset="0" stop-color="#d9e2eb"/><stop offset="1" stop-color="#c7d3df"/></linearGradient>
<linearGradient id="gi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d4f66"/><stop offset="1" stop-color="#8b9bb0"/></linearGradient>
<linearGradient id="gt" x1="0" x2="1"><stop offset="0" stop-color="#f4f7fa"/><stop offset=".55" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd9e3"/></linearGradient>
</defs></svg>`;
document.body.prepend(defs);

function geo(size){
 const m=String(size||'').match(/(\d+)\D+(\d+)\D+(\d+)/);const a=m?+m[1]:90,c=m?+m[3]:170;
 const fw=Math.max(120,Math.min(165,150*a/90)), h=Math.max(110,Math.min(215,120+(c-140)*1.5));
 const x0=(320-fw-42)/2, x1=x0+fw, FB=340, T=FB-h;
 return {x0,x1,FB,T,fw,cx:(x0+x1+42)/2,mid:(T+FB)/2};
}
function bag(o,view){
 const {x0,x1,FB,T,mid,cx}=geo(o.size), S='#a9b8c8', G='#1f8f4e', GD='#156b3a', N='#0f2a5c';
 const L=o.loops==='full'?FB-T:(FB-T)*2/3;
 let s='';
 s+=`<ellipse cx="${cx}" cy="404" rx="120" ry="9" fill="#0f2a5c" opacity=".14"/>`;
 if(o.bottom==='spout'){const bx=cx-20;
  s+=`<g class="partb"><path d="M${bx} ${FB-12} v46 q20 10 40 0 v-46z" fill="url(#gt)" stroke="${S}" stroke-width="1.4"/>
  <path d="M${bx+6} ${FB+8} v24 M${bx+20} ${FB+6} v30 M${bx+33} ${FB+8} v24" stroke="${S}" stroke-width=".9" opacity=".7"/>
  <path d="M${bx-2} ${FB+22} q22 8 44 0" stroke="${N}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
  <path d="M${bx+40} ${FB+24} l10 9 M${bx+40} ${FB+24} l12 2" stroke="${N}" stroke-width="2.4" stroke-linecap="round"/>
  <ellipse cx="${cx}" cy="${FB+35}" rx="20" ry="5" fill="#c9d4df" stroke="${S}" stroke-width="1.2"/></g>`;}
 // бічна і передня грані
 s+=`<path d="M${x1} ${T} L${x1+42} ${T-26} Q${x1+47} ${mid-26} ${x1+42} ${FB-26} L${x1} ${FB} Q${x1+5} ${mid} ${x1} ${T}Z" fill="url(#gs)" stroke="${S}" stroke-width="1.5"/>
 <path d="M${x1} ${T} L${x1+42} ${T-26} Q${x1+47} ${mid-26} ${x1+42} ${FB-26} L${x1} ${FB} Q${x1+5} ${mid} ${x1} ${T}Z" fill="url(#pw)"/>
 <path d="M${x0} ${T} Q${x0-7} ${mid} ${x0} ${FB} L${x1} ${FB} Q${x1+5} ${mid} ${x1} ${T}Z" fill="url(#gf)" stroke="${S}" stroke-width="1.5"/>
 <path d="M${x0} ${T} Q${x0-7} ${mid} ${x0} ${FB} L${x1} ${FB} Q${x1+5} ${mid} ${x1} ${T}Z" fill="url(#pw)"/>
 <path d="M${x0+3} ${T+6} Q${x0-3} ${mid} ${x0+3} ${FB-4} M${x1-3} ${T+6} Q${x1+1} ${mid} ${x1-3} ${FB-4}" stroke="${S}" stroke-width=".8" stroke-dasharray="3 3" fill="none"/>
 <path d="M${x0+30} ${mid-30} q30 -6 60 4 M${x0+40} ${mid+30} q30 6 70 -2" stroke="#dfe7ef" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 // стропи на гранях
 const strap=(x,y,dx,dy)=>`<path d="M${x} ${y} l${dx} ${dy}" stroke="${G}" stroke-width="9" stroke-linecap="butt"/><path d="M${x-3} ${y} l${dx} ${dy} M${x+3} ${y} l${dx} ${dy}" stroke="${GD}" stroke-width=".8" stroke-dasharray="2 2"/>`;
 const two=o.loops==='2loop';
 if(!two)s+=`<g class="body">${strap(x0+8,T,0,L)}${strap(x1-8,T,0,L)}${strap(x1+38,T-24,0,L)}</g>`;
 // задні петлі
 const loop=(x,y,k=1)=>`<path d="M${x-6} ${y+3} C${x-10} ${y-46*k} ${x+14} ${y-46*k} ${x+10} ${y+3}" stroke="${G}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M${x-6} ${y+3} C${x-10} ${y-46*k} ${x+14} ${y-46*k} ${x+10} ${y+3}" stroke="${GD}" stroke-width="1" fill="none" stroke-dasharray="2 3"/>`;
 const loop2=(xa,xb,y,hh)=>{const m=(xa+xb)/2;return `<path d="M${xa} ${y} C${xa-4} ${y-hh} ${m-10} ${y-hh-14} ${m} ${y-hh-14} C${m+10} ${y-hh-14} ${xb+4} ${y-hh} ${xb} ${y}" stroke="#c3ced9" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M${xa} ${y} C${xa-4} ${y-hh} ${m-10} ${y-hh-14} ${m} ${y-hh-14} C${m+10} ${y-hh-14} ${xb+4} ${y-hh} ${xb} ${y}" stroke="#f6f9fb" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M${xa} ${y} C${xa-4} ${y-hh} ${m-10} ${y-hh-14} ${m} ${y-hh-14} C${m+10} ${y-hh-14} ${xb+4} ${y-hh} ${xb} ${y}" stroke="${S}" stroke-width=".8" fill="none" stroke-dasharray="3 3"/>`};
 if(two)s+=loop2(x1-2,x1+40,T-12,46);else s+=loop(x0+46,T-24,.85)+loop(x1+38,T-24,.9);
 // верх
 const rh=`M${x0} ${T} L${x0+42} ${T-26} L${x1+42} ${T-26} L${x1} ${T}Z`;
 if(o.top==='open'){
  s+=`<g class="part"><path d="${rh}" fill="url(#gi)" stroke="${S}" stroke-width="1.5"/>
  <path d="M${x0+8} ${T-3} L${x0+44} ${T-23} L${x1+34} ${T-23} L${x1} ${T-3}" fill="none" stroke="#c7d3df" stroke-width="2"/>
  <path d="M${x0} ${T} L${x1} ${T}" stroke="#fff" stroke-width="2"/></g>`;
 } else if(o.top==='spout'){const c=(x0+x1+42)/2, y=T-13;
  s+=`<g class="part"><path d="${rh}" fill="#eef2f6" stroke="${S}" stroke-width="1.5"/><path d="${rh}" fill="url(#pw)"/>
  <path d="M${c-22} ${y} v-54 q22 -9 44 0 v54z" fill="url(#gt)" stroke="${S}" stroke-width="1.4"/>
  <ellipse cx="${c}" cy="${y}" rx="22" ry="7" fill="none" stroke="${S}" stroke-width="1.2"/>
  <path d="M${c-14} ${y-8} v-38 M${c} ${y-6} v-44 M${c+13} ${y-8} v-38" stroke="${S}" stroke-width=".9" opacity=".7"/>
  <path d="M${c-24} ${y-40} q24 8 48 0" stroke="${N}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
  <path d="M${c+24} ${y-40} l11 -6 M${c+24} ${y-40} l9 8" stroke="${N}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M${c-22} ${y-54} q-6 -10 6 -14 q16 4 32 0 q12 4 6 14" fill="#f4f7fa" stroke="${S}" stroke-width="1.3"/></g>`;
 } else {const c=(x0+x1+42)/2, ny=T-84;
  s+=`<g class="part"><path d="M${x1} ${T} L${x1+42} ${T-26} C${x1+30} ${T-52} ${c+30} ${T-56} ${c+16} ${ny} L${c+4} ${ny+2}Z" fill="url(#gs)" stroke="${S}" stroke-width="1.4"/>
  <path d="M${x0} ${T} C${x0+12} ${T-40} ${c-38} ${T-46} ${c-16} ${ny} L${c+16} ${ny} C${c+10} ${T-50} ${x1-6} ${T-34} ${x1} ${T}Z" fill="url(#gf)" stroke="${S}" stroke-width="1.4"/>
  <path d="M${x0+30} ${T-6} C${x0+44} ${T-34} ${c-30} ${T-50} ${c-8} ${ny+4} M${c} ${T-4} C${c-2} ${T-34} ${c+2} ${T-60} ${c+4} ${ny+4} M${x1-28} ${T-6} C${x1-30} ${T-36} ${c+14} ${T-56} ${c+10} ${ny+4}" stroke="${S}" stroke-width=".9" fill="none" opacity=".8"/>
  <path d="M${c-18} ${ny+2} q18 7 36 0" stroke="${N}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <path d="M${c+17} ${ny+3} l12 -5 M${c+17} ${ny+3} l10 9" stroke="${N}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M${c-16} ${ny} c-14 -6 -10 -22 2 -18 c4 -8 14 -8 16 0 c6 -8 18 -4 14 6 c10 2 6 14 -4 12z" fill="#f7f9fb" stroke="${S}" stroke-width="1.3"/></g>`;
 }
 if(o.logo){const lx=x0+19,lw=x1-x0-38,lh=Math.min(74,(FB-T)*.42),ly=T+(FB-T)*.42-lh/2,cx2=lx+lw/2,cy2=ly+lh/2;
  if(o.logo.img)s+=`<g class="logo"><image href="${o.logo.img}" x="${lx+4}" y="${ly+4}" width="${lw-8}" height="${lh-8}" preserveAspectRatio="xMidYMid meet"/></g>`;
  else if(o.logo.text){const raw=o.logo.text.slice(0,28).trim();let ls=[raw];
   if(raw.length>12&&raw.includes(' ')){const m=raw.length/2;let k=-1,best=1e9;raw.replace(/ /g,(_,i)=>{if(Math.abs(i-m)<best){best=Math.abs(i-m);k=i}});ls=[raw.slice(0,k),raw.slice(k+1)]}
   const L=Math.max(...ls.map(x=>x.length)),fs=Math.max(8,Math.min(20,(lw-12)/(L*.82),lh/(ls.length*1.25)));
   s+=`<g class="logo">`+ls.map((x,i)=>`<text x="${cx2}" y="${(cy2+fs*.35+(i-(ls.length-1)/2)*fs*1.2).toFixed(1)}" text-anchor="middle" font-family="Unbounded,Manrope,sans-serif" font-weight="700" font-size="${fs.toFixed(1)}" fill="#0f2a5c"${x.length*fs*.82>lw-12?` textLength="${lw-12}" lengthAdjust="spacingAndGlyphs"`:''}>${esc(x)}</text>`).join('')+`</g>`}
  else s+=`<g class="logo slot" data-logo-slot><rect x="${lx}" y="${ly}" width="${lw}" height="${lh}" rx="10" fill="rgba(79,224,143,.08)" stroke="#1f8f4e" stroke-width="1.6" stroke-dasharray="5 4"/>
   <path d="M${cx2-7} ${ly+lh*.3} h14 M${cx2} ${ly+lh*.3-7} v14" stroke="#1f8f4e" stroke-width="2.4" stroke-linecap="round"/>
   <text x="${cx2}" y="${ly+lh*.62}" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="10.5" fill="#1f8f4e">Місце для</text>
   <text x="${cx2}" y="${ly+lh*.62+13}" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="10.5" fill="#1f8f4e">вашого логотипу</text></g>`;}
 if(two)s+=loop2(x0+2,x0+44,T-12,52);else s+=loop(x0+8,T,1)+loop(x1-8,T,1);
 const vb=view==='top'?`${x0-18} ${T-118} ${x1-x0+78} 160`:view==='bot'?`${x0-18} ${FB-70} ${x1-x0+78} 130`:'0 0 320 420';
 return `<svg class="bagsvg" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Схема біг-бега">${s}</svg>`;
}

/* ================= Конфігуратор: готова ціна за прайсом або індивідуальний пошив ================= */
const PROD=window.BB_FOR_PRODUCT||{}, PREC=window.BB_REC||{};
const st={size:'90×90×160',own:'',top:'skirt',bottom:'spout',loops:'2/3',fabric:140,liner:false,logo:false,qty:50,prod:'',ltext:'',limg:'',lname:''};
const isOther=()=>st.size==='other';
const sizeTxt=()=>isOther()?(st.own||'свій розмір'):st.size;
const rows=f=>BB.filter(r=>Object.entries(f).every(([k,v])=>r[k]===v));
const fromP=f=>minOf(rows(f).map(r=>r.price));
function autoFabric(){if(isOther())return;const r=rows({size:st.size,top:st.top,bottom:st.bottom,loops:st.loops}).sort((a,b)=>a.price-b.price);if(r.length&&!r.some(x=>x.fabric===st.fabric))st.fabric=r[0].fabric}
function baseRow(){if(isOther())return null;return rows({size:st.size,top:st.top,bottom:st.bottom,loops:st.loops,fabric:st.fabric})[0]||null}
/* ready = точна позиція з прайсу без доповнень; інакше — індивідуальний пошив */
function quote(){const r=baseRow(),extra=[st.liner&&'вкладиш',st.logo&&'логотип'].filter(Boolean);
 if(r&&!extra.length)return {ready:true,price:r.price};
 let why=isOther()||!SIZES.includes(st.size)?'розмір під замовлення':!r?'такої комплектації немає в прайсі':'додано '+extra.join(' і ');
 return {ready:false,base:r?r.price:null,why}}
function recOf(p){if(!p||!PROD[p])return null;const r=PREC[p]||{top:'skirt',bottom:'spout'};return {size:PROD[p],top:r.top,bottom:r.bottom}}
const REC_TAG='<i class="rtag">Радимо</i>';
const hint=p=>p==null?'<em class="no">індивідуально</em>':`<em>від ${money(p)} грн</em>`;
function renderCfg(){
 const rec=recOf(st.prod), base=isOther()?null:{size:st.size};
 $('#prods').innerHTML=Object.keys(PROD).map(p=>`<button class="pchip${st.prod===p?' on':''}" data-prod="${esc(p)}">${esc(p)}</button>`).join('');
 $('#rec').innerHTML=rec?`Під «${esc(st.prod.toLowerCase())}» радимо: <b>${rec.size} см</b>, ${TOPS[rec.top].n.toLowerCase()} зверху, ${BOTS[rec.bottom].n.toLowerCase()} знизу. Вже виставлено на схемі.`+(SIZES.includes(rec.size)?'':' Такий розмір шиємо індивідуально, ціну порахуємо.'):'';
 const list=[...SIZES];if(rec&&!list.includes(rec.size))list.push(rec.size);if(!isOther()&&!list.includes(st.size))list.push(st.size);
 $('#sizes').innerHTML=list.map(s=>{const p=fromP({size:s});return `<button class="chip${st.size===s?' on':''}${rec&&rec.size===s?' rc':''}" data-size="${s}">${s}<small>${rec&&rec.size===s?'радимо · ':''}${p==null?'індивідуально':'від '+money(p)}</small></button>`}).join('')+`<button class="chip${isOther()?' on':''}" data-size="other">Інший розмір<small>індивідуально</small></button>`;
 $('#ownsize').classList.toggle('show',isOther());
 $('#tops').innerHTML=Object.entries(TOPS).map(([k,v])=>`<button class="opt${st.top===k?' on':''}" data-top="${k}">${rec&&rec.top===k?REC_TAG:''}${PHOTO('bb-'+k+'-flat')?`<span class="oph pt">${phImg('bb-'+k+'-flat',v.n)}</span>`:bag({size:'90×90×160',top:k,bottom:'flat',loops:'2/3'},'top')}<b>${v.n}</b><span>${v.d}</span>${hint(base&&fromP({...base,top:k}))}</button>`).join('');
 $('#bots').innerHTML=Object.entries(BOTS).map(([k,v])=>`<button class="opt${st.bottom===k?' on':''}" data-bot="${k}">${rec&&rec.bottom===k?REC_TAG:''}${PHOTO('bb-open-'+k)?`<span class="oph pb">${phImg('bb-open-'+k,v.n)}</span>`:bag({size:'90×90×160',top:'open',bottom:k,loops:'2/3'},'bot')}<b>${v.n}</b><span>${v.d}</span>${hint(base&&fromP({...base,top:st.top,bottom:k}))}</button>`).join('');
 {const two=st.loops==='2loop',fs=base?['2/3','full'].map(k=>fromP({...base,top:st.top,bottom:st.bottom,loops:k})).filter(x=>x!=null):[],p4=fs.length?Math.min(...fs):null,s4='bb-'+st.top+'-'+st.bottom;$('#ltype').innerHTML=`<button class="opt${two?'':' on'}" data-ltype="4">${PHOTO(s4)?`<span class="oph pt">${phImg(s4,'4 стропи')}</span>`:''}<b>4 стропи</b><span>для крана й навантажувача</span>${hint(p4)}</button>`+`<button class="opt${two?' on':''}" data-ltype="2">${PHOTO('bb-2loop')?`<span class="oph pf">${phImg('bb-2loop','2 петлі')}</span>`:''}<b>2 петлі</b><span>дві петлі зверху</span>${hint(null)}</button>`;$('#loops').style.display=two?'none':'';{const l3=document.querySelector('#config .l3d');if(l3)l3.style.display=two?'none':''}$('#loops').innerHTML=two?'':['2/3','full'].map(k=>{const p=base&&fromP({...base,top:st.top,bottom:st.bottom,loops:k});return `<button class="chip lchip${st.loops===k?' on':''}" data-loops="${k}">${strapSVG(k,'lcs')}<span>${LOOPS[k]}<small>${k==='full'?'рівна форма бега':'на 2/3 висоти бега'}</small><small>${p==null?'індивідуально':'від '+money(p)}</small></span></button>`}).join('');}
 $('#fabric').innerHTML=[140,150].map(f=>{const p=base&&fromP({...base,top:st.top,bottom:st.bottom,loops:st.loops,fabric:f});return `<button class="chip${st.fabric===f?' on':''}" data-fab="${f}">Тканина ${f} г/м²<small>${p==null?'індивідуально':money(p)+' грн'}</small></button>`}).join('');
 $('#qpre').innerHTML=[10,50,100,200,300,500].map(q=>`<button class="chip${st.qty===q?' on':''}" data-qp="${q}">${q}</button>`).join('');
 $('#qty').value=st.qty;
 $('#logobox').classList.toggle('show',st.logo);$('#logo').checked=st.logo;
 drawBag();renderSpec();
}
const shortCfg=()=>`${sizeTxt()}${isOther()?'':' см'} · ${TOPS[st.top].n.toLowerCase()} · ${BOTS[st.bottom].n.toLowerCase()} · ${loopTxt(st.loops)}`;
function renderSpec(){
 const q=quote(), extra=[st.liner&&'вкладиш від вологи',st.logo&&('логотип'+(st.ltext?' «'+st.ltext+'»':'')+(st.limg?' (файл завантажено)':''))].filter(Boolean);
 const rws=[['Розмір',sizeTxt()+(isOther()?'':' см')],['Верх',TOPS[st.top].n],['Низ',BOTS[st.bottom].n],['Стропи',loopTxt(st.loops)],['Тканина',st.fabric+' г/м²']];
 if(extra.length)rws.push(['Додатково',extra.join(', ')]);
 if(st.prod)rws.push(['Під продукт',st.prod]);
 rws.push(['Кількість',st.qty+' шт']);
 $('#spec').innerHTML=rws.map(([k,v])=>`<li><span>${k}</span><b>${esc(v)}</b></li>`).join('');
 const sp=$('#sprice');
 if(q.ready){
  sp.className='sprice ready';sp.innerHTML=`<small>Ваш варіант · ціна за прайсом</small><b class="pp big">${money(q.price)} грн</b><span>за 1 шт з ПДВ · ${esc(shortCfg())}</span>`;
  $('#qline').innerHTML=`<span class="qtag ok">Ціна за прайсом</span><div class="qbig"><b class="pp">${money(q.price)} грн</b><span>за 1 шт з ПДВ</span></div><p class="tot">Орієнтовно за ${st.qty} шт: <b>${money(q.price*st.qty)} грн</b> без доставки. Доставку порахуємо під ваше місто.</p>`;
  $('#mprice').textContent=money(q.price)+' грн';$('#mcfg').textContent='за 1 шт · '+sizeTxt();
 }else{
  sp.className='sprice ind';sp.innerHTML=`<small>Ваш варіант · індивідуальний пошив</small><b>Індивідуальний прорахунок</b><span>${esc(q.why)}${q.base?' · база за прайсом '+money(q.base)+' грн':''}</span>`;
  $('#qline').innerHTML=`<span class="qtag ind">Індивідуальний пошив</span><div class="qbig"><b>Індивідуальний прорахунок</b></div><p class="tot">Причина: ${esc(q.why)}${q.base?`. Базова ціна такого бега за прайсом — ${money(q.base)} грн`:''}. Надішліть заявку: менеджер прорахує й відповість дзвінком, у Viber чи Telegram.</p>`;
  $('#mprice').textContent='Індивідуально';$('#mcfg').textContent=sizeTxt()+' · ціну порахуємо';
 }
 const vf=+((VOL.bigbag||{}).from)||200;
 if(st.qty>=vf)$('#qline').insertAdjacentHTML('afterbegin',bigOrd(`${money(st.qty)} біг-бегів`));
 $('#ordbtn').textContent=q.ready?'Замовити':'Отримати розрахунок';$('#mordbtn').textContent=q.ready?'Замовити':'Розрахунок';
}
function cfgText(){return `Біг-бег ${sizeTxt()} · верх: ${TOPS[st.top].n.toLowerCase()} · низ: ${BOTS[st.bottom].n.toLowerCase()} · ${LOOPS[st.loops].toLowerCase()} · тканина ${st.fabric} г/м²`+(st.liner?' · з вкладишем':'')+(st.logo?' · з логотипом'+(st.ltext?' «'+st.ltext+'»':'')+(st.limg?' (клієнт завантажив файл логотипу на сайті — попросіть надіслати)':''):'')}
/* v7: фото товарів (p2, список у photos.js); немає фото — запасний малюнок */
const PHOTO=s=>{const f=(window.PHOTOS||{})[s];return f?''+f+'.jpg':''};
const phImg=(s,alt)=>{const u=PHOTO(s);return u?`<img class="pho" src="${u}" alt="${esc(alt||'')}" loading="lazy" decoding="async" width="640" height="640">`:''};
const firstPh=l=>l.find(x=>PHOTO(x));
function bagSlot(w,h){const S=[[30,45],[40,50],[50,75],[55,90],[55,105],[100,200]];let b='',bd=1e9;for(const [a,c] of S){const d=Math.abs(Math.log((h/w)/(c/a)))*2+Math.abs(Math.log(w*h/(a*c)))*.5;if(d<bd){bd=d;b=`bag-${a}x${c}`}}return b}
/* центр передньої стінки на кожному фото біг-бега, у % від кадру */
const LPOS={'bb-2loop':[41,57],'bb-2loop-skirt-spout':[50,55],'bb-2loop-front':[50,56],'bb-open-flat':[50,51],'bb-open-spout':[50,45],'bb-skirt-flat':[48.5,51],'bb-skirt-spout':[49.5,46],'bb-spout-flat':[48.5,49],'bb-spout-spout':[48.5,43]};
const lpos=k=>{const p=LPOS[k]||[50,48];return ` style="left:${p[0]}%;top:${p[1]}%"`};
const logoOv=(k)=>st.logo&&(st.ltext||st.limg)?`<span class="lgo"${lpos(k)}>${st.limg?`<img src="${esc(st.limg)}" alt="Ваш логотип">`:`<b>${esc(st.ltext)}</b>`}</span>`:'';
let lastKey='',logoVer=0;
/* Схема строп: на 2/3, до дна чи 2 петлі — змінюється разом з вибором */
function strapSVG(k,cls){const x0=24,x1=96,T=40,B=136,H=B-T,G='#1f8f4e',two=k==='2loop',L=k==='full'?H:H*2/3;
 const bodyD=`M${x0} ${T}Q${x0-4} ${(T+B)/2} ${x0} ${B}L${x1} ${B}Q${x1+4} ${(T+B)/2} ${x1} ${T}Z`;
 let s=`<path d="${bodyD}" fill="#fff" stroke="#9fb3c8" stroke-width="2"/><path d="M${x0} ${T}L${x1} ${T}" stroke="#c7d3df" stroke-width="2"/>`;
 if(two)s+=`<path d="M${x0+2} ${T}C${x0} ${T-34} ${x0+30} ${T-34} ${x0+30} ${T}" fill="none" stroke="#dfe7ef" stroke-width="9"/><path d="M${x1-30} ${T}C${x1-30} ${T-34} ${x1} ${T-34} ${x1-2} ${T}" fill="none" stroke="#dfe7ef" stroke-width="9"/><path class="sg" d="M${x0+2} ${T}C${x0} ${T-34} ${x0+30} ${T-34} ${x0+30} ${T}M${x1-30} ${T}C${x1-30} ${T-34} ${x1} ${T-34} ${x1-2} ${T}" fill="none" stroke="#9fb3c8" stroke-width="2"/>`;
 else{[x0+9,x1-9].forEach(x=>{s+=`<path d="M${x-7} ${T+2}C${x-9} ${T-26} ${x+9} ${T-26} ${x+7} ${T+2}" fill="none" stroke="${G}" stroke-width="6" stroke-linecap="round"/><path class="sg" d="M${x} ${T}V${T+L}${k==='full'?`q0 6 6 6`:''}" fill="none" stroke="${G}" stroke-width="7" stroke-linecap="round" pathLength="1"/>`});
  s+=`<path d="M${x1+12} ${T}V${T+L}" stroke="#0f2a5c" stroke-width="1.6" stroke-dasharray="3 3"/><path d="M${x1+8} ${T}h8M${x1+8} ${T+L}h8" stroke="#0f2a5c" stroke-width="1.6"/><text x="${x1+16}" y="${T+L/2+4}" font-size="13" font-weight="800" fill="#0f2a5c" font-family="Manrope,sans-serif">${k==='full'?'100%':'2/3'}</text>`}
 return `<svg class="${cls}" viewBox="0 0 130 150" aria-hidden="true">${s}</svg>`}
function strapTag(o){const k=o.loops;return `<span class="stag" aria-hidden="true">${strapSVG(k,'stsvg')}<b>${k==='2loop'?'2 петлі':k==='full'?'Стропи до дна':'Стропи на 2/3'}</b></span>`}
function drawBag(){
 const o={size:isOther()?(st.own||'90×90×170'):st.size,top:st.top,bottom:st.bottom,loops:st.loops};
 const k=JSON.stringify(o)+st.ltext+logoVer+st.logo;if(k===lastKey)return;lastKey=k;
 {const k2=o.loops==='2loop'?(firstPh(['bb-2loop-'+o.top+'-'+o.bottom,'bb-2loop-front'])||'bb-2loop'):'bb-'+o.top+'-'+o.bottom,ph=o.loops==='2loop'?phImg(k2,'Біг-бег з двома петлями'):phImg(k2,'Біг-бег: '+TOPS[o.top].n.toLowerCase()+', '+BOTS[o.bottom].n.toLowerCase());$('#bagmain').classList.toggle('isph',!!ph);$('#bagmain').innerHTML=ph?`<div class="bph">${ph}${logoOv(k2)||`<button type="button" class="lslot" data-logo-slot${lpos(k2)}><b>+</b>Ваш логотип<small>текст або картинка</small></button>`}${strapTag(o)}</div>`:bag({...o,logo:{text:st.logo?st.ltext:'',img:st.logo?st.limg:''}});}{const zs='bb-'+o.top+'-'+o.bottom,zp=o.loops==='2loop'?'':PHOTO(zs);$('#ztop').innerHTML=zp?`<div class="zph pt">${phImg(zs,'Верх: '+TOPS[o.top].n)}</div>`:bag(o,'top');$('#zbot').innerHTML=zp?`<div class="zph pb">${phImg(zs,'Низ: '+BOTS[o.bottom].n)}</div>`:bag(o,'bot');}
 $('#ztopn').textContent='Верх: '+TOPS[st.top].n.toLowerCase();$('#zbotn').textContent='Низ: '+BOTS[st.bottom].n.toLowerCase();
 $('#dim').innerHTML='<small>Ваш варіант</small>'+esc(isOther()?(st.own||'свій розмір'):st.size+' см');
 syncLogoCards();
}
/* логотип із конфігуратора одразу видно на картках біг-бегів у прайсі й каталозі */
let logoK='';
function syncLogoCards(){const k=st.logo+'|'+st.ltext+'|'+logoVer;if(k===logoK)return;logoK=k;
 try{const c=document.querySelector('[data-cat="bigbag"] .ph');if(c){c.querySelector('.art').outerHTML=cardPh(CAT.find(x=>x.k==='bigbag'))}
  if(tab==='bigbag'&&!document.querySelector('#pane .pc.flipped')){$('#pane').innerHTML=priceBody();watch()}}catch(_){}}
function setFromRow(r){Object.assign(st,{size:r.size,top:r.top,bottom:r.bottom,loops:r.loops,fabric:r.fabric,prod:'',liner:false,logo:false});$('#liner').checked=false;renderCfg();document.getElementById('config').scrollIntoView({behavior:'smooth'})}
function pickProd(p){
 if(st.prod===p){st.prod='';renderCfg();return}
 st.prod=p;const r=recOf(p);if(r){st.size=r.size;st.top=r.top;st.bottom=r.bottom;autoFabric()}
 renderCfg();const b=$('#bagmain');b.classList.toggle('flash',false);void b.offsetWidth;b.classList.toggle('flash',true);
}
function logoOn(){if(!st.logo){st.logo=true;renderCfg()}else{drawBag();renderSpec()}}
$('#ownsize').addEventListener('input',e=>{st.own=e.target.value.trim();drawBag();renderSpec()});
$('#qty').addEventListener('input',e=>{st.qty=Math.max(1,parseInt(e.target.value)||1);$$('#qpre .chip').forEach(c=>c.classList.toggle('on',+c.dataset.qp===st.qty));renderSpec()});
$('#liner').addEventListener('change',e=>{st.liner=e.target.checked;renderSpec()});
$('#logo').addEventListener('change',e=>{st.logo=e.target.checked;renderCfg();if(st.logo)setTimeout(()=>$('#ltext').focus(),60)});
$('#ltext').addEventListener('input',e=>{st.ltext=e.target.value.slice(0,28);logoOn()});
$('#lfile').addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];if(!f)return;
 if(!/^image\//.test(f.type)){toast('Оберіть картинку: PNG, JPG або SVG');return}
 if(f.size>5e6){toast('Файл завеликий, до 5 МБ');return}
 const r=new FileReader();r.onload=()=>{st.limg=r.result;st.lname=f.name;logoVer++;$('#lname').textContent=f.name;logoOn();toast('Логотип на бегу ✓')};r.readAsDataURL(f)});
document.getElementById('config').addEventListener('click',e=>{
 if(e.target.closest&&e.target.closest('[data-logo-slot]')){st.logo=true;renderCfg();setTimeout(()=>$('#ltext').focus(),60);return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.prod)return pickProd(d.prod);
 if(d.lclear!==undefined){st.ltext='';st.limg='';st.lname='';logoVer++;$('#ltext').value='';$('#lfile').value='';$('#lname').textContent='';drawBag();renderSpec();return}
 if(d.size){st.size=d.size;if(d.size==='other')setTimeout(()=>$('#ownsize').focus(),50);else autoFabric()}
 else if(d.top){st.top=d.top;autoFabric()}
 else if(d.bot){st.bottom=d.bot;autoFabric()}
 else if(d.ltype){st.loops=d.ltype==='2'?'2loop':(st.l4||'2/3');autoFabric()}
 else if(d.loops){st.loops=d.loops;if(d.loops!=='2loop')st.l4=d.loops;autoFabric()}
 else if(d.fab){st.fabric=+d.fab}
 else if(d.qp){st.qty=+d.qp}
 else if(d.q){st.qty=Math.max(1,st.qty+(d.q==='+'?10:-10))}
 else return;
 renderCfg();
});

/* ================= Заявка ================= */
let cart=[];try{cart=JSON.parse(localStorage.getItem('op_cart_v1')||'[]')||[]}catch(_){cart=[]}
let form={phone:'',name:'',city:'',note:''},sent=false,joined=false;
const save=()=>{try{localStorage.setItem('op_cart_v1',JSON.stringify(cart))}catch(_){}};
/* Клуб постійних клієнтів: код зберігається в браузері клієнта */
/* Клуб зі знижкою після 3 замовлень прибрано (17-й круг правок). Стару картку з браузера клієнта стираємо. */
const club=null;try{localStorage.removeItem('op_club_v1')}catch(_){}
const saveClub=()=>{};
const LOY=window.LOYALTY||{}, NEED=+LOY.orders||3, DISC=String(LOY.discount||'').trim();
const DISC_TXT=DISC?`знижка ${DISC}`:'знижка';
const zam=n=>{const a=n%10,b=n%100;return a===1&&b!==11?'замовлення':a>=2&&a<=4&&(b<12||b>14)?'замовлення':'замовлень'};
const hasDisc=()=>club&&(club.orders||0)>=NEED;
const leftTo=()=>Math.max(0,NEED-((club&&club.orders)||0));
function newCode(){const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789';let c='OP-';for(let i=0;i<4;i++)c+=a[Math.floor(Math.random()*a.length)];return c}
function clubCard(big){if(!club)return '';
 return `<div class="clubcard${big?' big':''}"><div class="cc-top"><img src="brand.png" alt=""><span>Омега Пласт<small>Клуб постійних клієнтів</small></span></div>
 <div class="cc-code">${esc(club.code)}</div>${dots()}<div class="cc-ft"><span>з ${esc(club.since)}</span><span>${hasDisc()?'знижка активна ✓':'замовлень через сайт: '+Math.min(club.orders||0,NEED)+' з '+NEED}</span></div></div>`}
function dots(){const n=Math.min((club&&club.orders)||0,NEED);let h='<div class="cc-dots">';for(let i=0;i<NEED;i++)h+=`<i class="${i<n?'on':''}"></i>`;return h+`<em class="${n>=NEED?'on':''}">%</em></div>`}

function addItem(it,open,src){cart.push({...it,id:Date.now()+Math.random()});save();sent=false;renderReq();celebrate(src);if(open)setTimeout(openReq,calm?0:520);else toast('Додано в заявку ✓')}
function bbItem(){const q=quote();return {ph:'bb-'+st.top+'-'+st.bottom,img:'bigbag.jpg',ico:'bigbag',t:'Біг-бег '+sizeTxt(),d:cfgText().replace(/^Біг-бег [^·]+· /,'')+(st.prod?' · під: '+st.prod.toLowerCase():'')+(q.ready?'':' · індивідуальний пошив'),unit:q.ready?q.price:null,ind:!q.ready,qty:st.qty,u:'шт',vol:'bigbag'}}
function totals(){let s=0,n=0,from=false;cart.forEach(c=>{if(c.unit&&c.qty){s+=c.unit*c.qty;n++;if(c.from)from=true}});return {s,n,from}}
/* Велике замовлення: рахуємо штуки по групах (біг-беги / мішки) */
function volGroups(){const g={bigbag:0,bags:0,net:0};cart.forEach(c=>{const k=c.vol||(c.ico==='bigbag'?'bigbag':'');if(k&&+c.qty)g[k]+=+c.qty});
 return Object.entries(g).filter(([k,n])=>VOL[k]&&n>=(+VOL[k].from||Infinity)).map(([k,n])=>({k,n,from:+VOL[k].from,name:k==='bigbag'?'біг-бегів':k==='net'?'сіток':'мішків'}))}
const volLines=()=>{const v=volGroups();return v.length?bigOrd(v.map(x=>`${money(x.n)} ${x.name}`).join(' і ')):''};
function msg(){
 return 'Добрий день, Олександре! Заявка з сайту:\n'+cart.map((c,i)=>`${i+1}) ${c.t}${c.d?', '+c.d:''} — ${c.qty?c.qty+' '+c.u:'кількість уточнимо'}${c.unit?` (за прайсом ${c.from?'від ':''}${money(c.unit)} грн/шт)`:''}`).join('\n')+
 (volGroups().length?`\nВЕЛИКЕ ЗАМОВЛЕННЯ: ${volGroups().map(v=>v.n+' '+v.name).join(' і ')} — потрібна індивідуальна ціна`:'')+
 (form.name?`\nІм'я: ${form.name}`:'')+(form.city?`\nМісто доставки: ${form.city}`:'')+(form.phone?`\nТелефон: ${form.phone}`:'')+(form.note?`\nКоментар: ${form.note}`:'')+'\nПрошу порахувати з доставкою.';
}
const msLinks=()=>{const e=encodeURIComponent(msg());return {vb:`viber://chat?number=%2B${PHONE}&draft=${e}`,tg:`https://t.me/${TG}?text=${e}`}};
const VB='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3c5 0 8 2.5 8 7.5S17 18 12 18l-4 3v-3.6C5.4 16.4 4 14 4 10.5 4 5.5 7 3 12 3z"/></svg>';
const TGI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 4L3 11l6 2 2 6 3-4 5 4z"/></svg>';
function renderReq(){
 const n=cart.length;$('#cnt').textContent=n;$('#cnt2').textContent=n;$('#fab').classList.toggle('show',n>0&&!$('#req').classList.contains('show'));
 const b=$('#reqbody');
 if(sent){b.innerHTML=`<div class="done"><div class="ok"><svg viewBox="0 0 24 24" fill="none" stroke="#1f8f4e" stroke-width="3"><path d="M5 12l5 5 9-10"/></svg></div><h3>Дякуємо, передзвонимо!</h3><p class="lead" style="margin:10px auto 0">Менеджер порахує ціну під ваш обсяг і зв’яжеться з вами за номером ${esc(form.phone)}.</p>
  ${club?`<div class="clubwrap"><p class="cl-h">${joined?'Вітаю! Ви тепер у клубі постійних клієнтів':'Ваша картка постійного клієнта'}</p>${clubCard(true)}<p class="cl-t">${hasDisc()?`Ви зробили ${club.orders} ${zam(club.orders)} через сайт — на наступне замовлення на вас чекає ${esc(DISC_TXT)}. Код сам додасться до заявки.`:`Ще ${leftTo()} ${zam(leftTo())} через сайт — і на наступне буде ${esc(DISC_TXT)}. Код уже збережено на цьому пристрої.`}</p></div>`:''}
  <p class="or">Терміново? Телефонуйте: <b>068 858 50 73</b></p><button class="btn b3" data-close>Повернутися на сайт</button></div>`;return}
 const clubLine=club?`<div class="clubline${hasDisc()?' gold':''}">★ ${hasDisc()?'Вам діє знижка постійного клієнта':'Ви постійний клієнт'} · <b>${esc(club.code)}</b> — код додано до заявки</div>`:'';
 if(!n){b.innerHTML=clubLine+`<div class="empty">${ICONS.bigbag?`<div class="eico">${ICONS.bigbag()}</div>`:''}<p>Заявка поки порожня. Зберіть біг-бег або додайте товар з прайсу.</p><div class="ebt"><a class="btn b1" href="#config" data-close>Зібрати біг-бег</a><a class="btn b2" href="#price" data-close>Зібрати кошик</a></div><p class="or">Або просто залиште номер — ми передзвонимо.</p></div>`+formHtml();return}
 const t=totals();
 b.innerHTML=clubLine+cart.map((c,i)=>`<div class="it" data-i="${i}"><div class="ic">${icoFor(c)}</div><div><b>${esc(c.t)}</b><span>${esc(c.d||'')}</span>
  <div class="q"><input type="text" inputmode="numeric" value="${esc(c.qty||'')}" data-qi="${i}" placeholder="к-сть" aria-label="Кількість"><i>${esc(c.u)}${c.unit?` × <b class="pp sm">${c.from?'від ':''}${money(c.unit)} грн</b>`:c.ind?' · індивідуальний прорахунок':' · ціну порахуємо'}</i></div></div>
  <div class="rt"><div class="lp">${c.unit&&c.qty?money(c.unit*c.qty)+' грн':''}</div><button type="button" class="rm" data-rm="${i}" aria-label="Видалити ${esc(c.t)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>Видалити</button></div></div>`).join('')+
 xsell()+`<div id="vollines">`+volLines()+`</div>`+
 (t.n?`<div class="total"><small>Орієнтовно за прайсом${t.n<n?' (без позицій з індивідуальним прорахунком)':''}</small><b>${t.from?'від ':''}${money(t.s)} грн</b><small>Без доставки. Точну суму підтвердить менеджер.</small></div>`:'<div class="total"><small>Ціну й доставку порахуємо під вашу кількість.</small></div>')+formHtml();
}
const ICOPH={bigbag:'bb-skirt-spout',sack:'bag-55x105',box:'box-25',net:'net-red-45',tent:'tent-blue-cover',liner:'cat-liner',sleeve:'cat-sleeve',raw:'cat-raw',print:'print-logo',bag:'bag-55x105',color:'color-koyot'};
function icoFor(c){const k=c.ico;const p=(c.ph&&PHOTO(c.ph))?c.ph:(k==='sack'&&c.hex&&c.hex!=='#ffffff'?(/^#2/.test(c.hex)?'color-black':'color-koyot'):ICOPH[k]);if(p&&PHOTO(p))return phImg(p,c.t);if(k&&ICONS[k])return ICONS[k](c.hex);return `<img src="${esc(c.img||'bag.jpg')}" alt="">`}
function removeAt(i){
 const row=$(`#reqbody .it[data-i="${i}"]`);
 const go=()=>{cart.splice(i,1);save();renderReq();toast('Позицію видалено')};
 if(row&&!calm&&row.animate){row.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX(40px)'}],{duration:220,easing:'ease-in'}).onfinish=go}else go();
}
function formHtml(){const l=msLinks();
 return `<div class="form"><label for="fname">Ім’я / компанія</label><input id="fname" type="text" autocomplete="organization" value="${esc(form.name)}" placeholder="Ваше ім’я або назва компанії">
 <label for="fphone">Телефон${CRM_URL?' *':''}</label><input id="fphone" type="tel" inputmode="tel" autocomplete="tel" value="${esc(form.phone)}" placeholder="Наприклад: 067 123 45 67">
 <label for="fcity">Місто доставки</label><input id="fcity" type="text" autocomplete="address-level2" value="${esc(form.city)}" placeholder="Наприклад: ваше місто або самовивіз">
 <label for="fnote">Коментар</label><textarea id="fnote" rows="2" placeholder="Що ще важливо: терміни, колір, друк">${esc(form.note)}</textarea>
 <a class="btn b1 tgbtn" href="${l.tg}" target="_blank" rel="noopener" data-m>${TGI}Написати в Telegram</a>
 <p class="tgnote">Відкриється чат з менеджером, текст заявки вже буде готовий. Просто натисніть «Надіслати».</p>
 ${CRM_URL?`<p class="or">або залиште заявку, і ми передзвонимо</p><button class="btn b2" data-go="submit" id="sbtn">Надіслати заявку ${ARW}</button>`:''}</div>`}
function openReq(){$('#req').classList.add('show');$('#veil').classList.add('show');$('#fab').classList.remove('show');renderReq()}
function closeReq(){$('#req').classList.remove('show');$('#veil').classList.remove('show');if(sent){sent=false;joined=false;cart=[];save()}renderReq()}
function submit(){
 if(!CRM_URL)return;
 const dig=form.phone.replace(/\D/g,'');if(dig.length<9){toast('Введіть номер телефону');$('#fphone').focus();return}
 const btn=$('#sbtn');btn.disabled=true;btn.textContent='Надсилаємо…';
 const t=totals();
 const data={name:form.name,phone:form.phone,
  items:cart.map((c,i)=>`${i+1}) ${c.t}${c.d?', '+c.d:''}`).join('; '),
  qty:cart.map(c=>c.qty?c.qty+' '+c.u:'уточнити').join('; '),
  total:t.n?(t.from?'від ':'')+money(t.s)+' грн':'',
  comment:[form.city?'Місто: '+form.city:'',form.note,club&&club.code?'Код клієнта: '+club.code:''].filter(Boolean).join('. ')};
 fetch(CRM_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data)}).then(()=>{saveClub();sent=true;renderReq();renderClub();burst(innerWidth/2,innerHeight*.35,46)})
 .catch(()=>{btn.disabled=false;btn.innerHTML='Надіслати заявку '+ARW;toast('Не вдалося надіслати. Напишіть нам у Telegram вище')});
}
(function(){const st=document.createElement('style');st.textContent='.form .tgbtn{display:flex;align-items:center;justify-content:center;gap:10px;background:#229ED9;border-color:#229ED9;color:#fff;text-decoration:none;margin-top:10px}.form .tgbtn svg{width:22px;height:22px}.form .tgbtn:hover{background:#1a8bc2}.tgnote{margin:2px 0 0;color:var(--mut);font-size:13px;text-align:center}';document.head.appendChild(st)})();
function copyText(t,done){const ok=()=>toast(done);const fb=()=>{const x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();try{document.execCommand('copy');ok()}catch(_){}x.remove()};try{navigator.clipboard.writeText(t).then(ok,fb)}catch(_){fb()}}
$('#reqbody').addEventListener('click',e=>{const r=e.target.closest('[data-rm]');if(r){e.preventDefault();removeAt(+r.dataset.rm)}});
$('#reqbody').addEventListener('input',e=>{const t=e.target;
 if(t.dataset.qi!==undefined){const c=cart[+t.dataset.qi];if(!c)return;c.qty=t.value.replace(/[^\d]/g,'')?+t.value.replace(/[^\d]/g,''):t.value;save();
  const lp=t.closest('.it').querySelector('.lp');lp.textContent=c.unit&&+c.qty?money(c.unit*c.qty)+' грн':'';const tt=totals(),tb=$('#reqbody .total b');if(tb)tb.textContent=(tt.from?'від ':'')+money(tt.s)+' грн';const vl=$('#vollines');if(vl)vl.innerHTML=volLines();}
 const m={fphone:'phone',fname:'name',fcity:'city',fnote:'note'}[t.id];if(m){form[m]=t.value.trim();const l=msLinks();$$('#reqbody [data-m]').forEach(a=>a.href=l.tg)}});
$('#reqbody').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='fphone')submit()});

/* ---------- Вау-ефект: товар летить у заявку + конфеті ---------- */
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function cartTarget(){const f=$('#fab');if(f&&f.classList.contains('show')&&f.getBoundingClientRect().width)return f.querySelector('b')||f;return $('#cnt')}
function celebrate(src){
 const t=cartTarget();pulse(t);
 if(calm||!document.body.animate)return;
 const from=src&&src.getBoundingClientRect?src.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0,height:0};
 const to=t.getBoundingClientRect(),x0=from.left+from.width/2,y0=from.top+from.height/2,x1=to.left+to.width/2,y1=to.top+to.height/2;
 const d=document.createElement('div');d.className='flyer';d.innerHTML=ICONS.sack('#ffffff');document.body.appendChild(d);
 const mx=(x0+x1)/2,my=Math.min(y0,y1)-160;
 d.animate([{transform:`translate(${x0-28}px,${y0-28}px) scale(.6) rotate(0)`,opacity:0},{transform:`translate(${x0-28}px,${y0-48}px) scale(1.1) rotate(-8deg)`,opacity:1,offset:.15},{transform:`translate(${mx-28}px,${my}px) scale(1) rotate(10deg)`,opacity:1,offset:.55},{transform:`translate(${x1-28}px,${y1-28}px) scale(.35) rotate(25deg)`,opacity:.9}],{duration:720,easing:'cubic-bezier(.5,0,.3,1)'}).onfinish=()=>{d.remove();burst(x1,y1,22);pulse(t)};
 if(src&&src.classList){src.classList.add('added');setTimeout(()=>src.classList.remove('added'),1300)}
}
function pulse(el){if(!el)return;el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');const f=$('#fab');f.classList.remove('bump');void f.offsetWidth;f.classList.add('bump')}
const CONF=['#4fe08f','#1f8f4e','#ffffff','#0f2a5c','#ffd166','#7b3fb0'];
function burst(x,y,n){if(calm||!document.body.animate)return;
 for(let i=0;i<n;i++){const p=document.createElement('i');p.className='conf';p.style.background=CONF[i%CONF.length];if(i%3===0)p.style.borderRadius='50%';document.body.appendChild(p);
  const a=Math.random()*Math.PI*2,v=60+Math.random()*(n>30?260:120),dx=Math.cos(a)*v,dy=Math.sin(a)*v-(n>30?120:40);
  p.animate([{transform:`translate(${x}px,${y}px) rotate(0) scale(1)`,opacity:1},{transform:`translate(${x+dx}px,${y+dy+180}px) rotate(${Math.random()*720-360}deg) scale(.6)`,opacity:0}],{duration:900+Math.random()*700,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>p.remove()}}

/* ---------- Клуб: бейдж у шапці та блок на сторінці ---------- */
function renderClub(){
 const h=$('#clubbadge');if(h){h.hidden=!club;if(club)h.innerHTML=`★ <b>${esc(club.code)}</b>`}
 const v=$('#clubvis');if(v)v.innerHTML=club?clubCard():`<div class="clubcard ghost"><div class="cc-top"><img src="brand.png" alt=""><span>Омега Пласт<small>Клуб постійних клієнтів</small></span></div><div class="cc-code">OP-????</div><div class="cc-ft"><span>ваш код з’явиться</span><span>після першої заявки</span></div></div>`;
 const s=$('#clubstate');if(s)s.innerHTML=club?(hasDisc()?`Ваш код <b>${esc(club.code)}</b>. Ви зробили ${club.orders} ${zam(club.orders)} через сайт — на наступне діє ${esc(DISC_TXT)}.`:`Ваш код <b>${esc(club.code)}</b> сам додається до заявок з цього пристрою. До знижки залишилось замовлень: <b>${leftTo()}</b>.`):`Залиште першу заявку на сайті — картка з кодом з’явиться одразу. Після ${NEED} замовлень через сайт — ${esc(DISC_TXT)} на наступне.`;
 const bt=$('#clubbonus');if(bt)bt.textContent=`${DISC_TXT} після ${NEED} замовлень через сайт`;
}

/* ================= Ілюстрації товарів (SVG) ================= */
const HEX=window.COLOR_HEX||{};
const hexOf=n=>HEX[String(n).toLowerCase()]||'#ffffff';
const dark=h=>{const m=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(h||'');if(!m)return false;return (parseInt(m[1],16)*.3+parseInt(m[2],16)*.59+parseInt(m[3],16)*.11)<120};
const SV=(inner,vb='0 0 120 120')=>`<svg class="ill" viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
const shadow=(cx=60,cy=111,rx=34)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="4.5" fill="#0f2a5c" opacity=".13"/>`;
function sackPath(x0,y0,x1,y1){const w=x1-x0;return `M${x0+3} ${y0} Q${x0+w*.25} ${y0+4} ${x0+w/2} ${y0+1} Q${x0+w*.75} ${y0-2} ${x1-3} ${y0} Q${x1+3} ${(y0+y1)/2} ${x1-2} ${y1} Q${x0+w/2} ${y1+5} ${x0+2} ${y1} Q${x0-3} ${(y0+y1)/2} ${x0+3} ${y0}Z`}
const ICONS={
 sack(hex='#ffffff',w=50,h=80,logo=false){
  const H=Math.max(58,Math.min(98,58+40*(h-45)/155)),W=Math.max(30,Math.min(70,H*w/h));
  const x0=60-W/2,x1=60+W/2,y1=108,y0=y1-H,dk=dark(hex),st=dk?'#55606e':'#9fb0c2',ln=dk?'rgba(255,255,255,.18)':'#c6d2de';
  return SV(`${shadow(60,111,W/2+6)}<path d="${sackPath(x0,y0,x1,y1)}" fill="${hex}" stroke="${st}" stroke-width="1.4"/>
  <path d="${sackPath(x0,y0,x1,y1)}" fill="url(#pw)"/>
  <path d="M${x0+3} ${y0+6} Q60 ${y0+9} ${x1-3} ${y0+6}" stroke="${ln}" stroke-width="1.2" stroke-dasharray="2.5 2" fill="none"/>
  <path d="M${x0+3} ${y1-5} Q60 ${y1-1} ${x1-3} ${y1-5}" stroke="${ln}" stroke-width="1.2" stroke-dasharray="2.5 2" fill="none"/>
  <path d="M${x0+6} ${y0+H*.35} q${W*.3} -4 ${W*.55} 2" stroke="${dk?'rgba(255,255,255,.12)':'#e3eaf1'}" stroke-width="3" fill="none" stroke-linecap="round"/>
  ${logo?`<g transform="translate(60 ${y0+H*.55})"><circle r="${Math.min(W,H)*.24}" fill="none" stroke="#1f8f4e" stroke-width="2.4"/><path d="M-7 1l5 5 9-10" stroke="#1f8f4e" stroke-width="3" fill="none" stroke-linecap="round"/><text y="${Math.min(W,H)*.24+11}" text-anchor="middle" font-size="8" font-weight="800" fill="#0f2a5c" font-family="Manrope,sans-serif">ВАШ ЛОГО</text></g>`:''}`)},
 box(hex='#ffffff',w=40,h=60,handle=false){
  const H=Math.max(60,Math.min(92,50+h*.5)),W=Math.max(36,Math.min(60,H*w/h)),G=14,x0=56-W/2,x1=x0+W,y1=106,y0=y1-H;
  return SV(`${shadow(62,110,W/2+12)}
  <path d="M${x1} ${y0+2} L${x1+G} ${y0-6} L${x1+G} ${y1-8} L${x1} ${y1}Z" fill="#dbe4ec" stroke="#9fb0c2" stroke-width="1.3"/>
  <path d="M${x0} ${y0+2} L${x0+G} ${y0-6} L${x1+G} ${y0-6} L${x1} ${y0+2}Z" fill="#c9d5e0" stroke="#9fb0c2" stroke-width="1.3"/>
  <rect x="${x0}" y="${y0+2}" width="${W}" height="${H-2}" rx="2" fill="${hex}" stroke="#9fb0c2" stroke-width="1.4"/>
  <rect x="${x0}" y="${y0+2}" width="${W}" height="${H-2}" fill="url(#pw)"/>
  <path d="M${x0+W*.18} ${y0+6} l${W*.22} ${H-10}" stroke="#fff" stroke-width="6" opacity=".55"/>
  <path d="M${x0+3} ${y1-6} h${W-6}" stroke="#c6d2de" stroke-width="1.2" stroke-dasharray="2.5 2"/>
  ${handle?`<rect x="${x0+W/2-8}" y="${y0+9}" width="16" height="6" rx="3" fill="#cfd9e3" stroke="#9fb0c2"/>`:''}`)},
 net(hex='#7b3fb0',w=40,h=60){
  const H=Math.max(64,Math.min(94,40+h*.75)),W=Math.max(38,Math.min(62,H*w/h)),x0=60-W/2,x1=60+W/2,y1=106,y0=y1-H,id='mesh'+String(hex).replace('#','');
  const veg=[[-.22,.72,.2],[.18,.74,.21],[-.02,.52,.2],[.24,.48,.17],[-.24,.4,.17],[0,.28,.16]].map(([dx,dy,r],i)=>`<ellipse cx="${60+dx*W}" cy="${y0+dy*H}" rx="${r*W}" ry="${r*W*.88}" fill="${i%2?'#d8b77e':'#c99c5e'}"/>`).join('');
  return SV(`<defs><pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0h7M0 0v7" stroke="${hex}" stroke-width="1.6"/></pattern></defs>
  ${shadow(60,111,W/2+6)}<path d="${sackPath(x0,y0+6,x1,y1)}" fill="#f6efe2"/>${veg}
  <path d="${sackPath(x0,y0+6,x1,y1)}" fill="url(#${id})" stroke="${hex}" stroke-width="2"/>
  <path d="M${x0+4} ${y0+9} Q60 ${y0+14} ${x1-4} ${y0+9}" stroke="#f1f1f1" stroke-width="2.6" fill="none"/>
  <path d="M60 ${y0+12} c-6 -8 -14 -6 -12 -14 M60 ${y0+12} c6 -8 15 -5 13 -13" stroke="#f1f1f1" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <circle cx="60" cy="${y0+12}" r="3" fill="#fff" stroke="${hex}" stroke-width="1.4"/>`)},
 tent(hex='#4f6b35',striped=false){
  const st=striped?`<defs><pattern id="tstr" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><rect width="12" height="12" fill="#2f6fb5"/><rect width="6" height="12" fill="#f3f6f9"/></pattern></defs>`:'';
  const f=striped?'url(#tstr)':hex;
  return SV(`${st}${shadow(60,108,46)}
  <path d="M16 70 L42 34 L98 40 L106 78 Q84 92 60 88 Q36 92 16 70Z" fill="${f}" stroke="#2c3e24" stroke-opacity=".35" stroke-width="1.4"/>
  <path d="M16 70 Q36 92 60 88 Q84 92 106 78 L104 98 Q82 104 60 100 Q38 104 18 94Z" fill="${f}" opacity=".85" stroke="#2c3e24" stroke-opacity=".35" stroke-width="1.4"/>
  <path d="M16 70 Q36 92 60 88 Q84 92 106 78 L104 98 Q82 104 60 100 Q38 104 18 94Z" fill="#000" opacity=".12"/>
  <path d="M42 34 L60 88 M98 40 L82 89" stroke="#000" stroke-opacity=".15" stroke-width="1.5"/>
  ${[24,40,56,72,88,100].map((x,i)=>`<circle cx="${x}" cy="${[94,99,100,100,99,96][i]}" r="2.6" fill="#e8edf2" stroke="#6b7785" stroke-width="1"/>`).join('')}`)},
 liner(){return SV(`${shadow()}<path d="M30 30 Q34 22 60 24 Q86 22 90 30 L94 100 Q60 110 26 100Z" fill="#bfe3f7" fill-opacity=".55" stroke="#7fb5d6" stroke-width="1.5"/>
  <path d="M38 34 L34 96 M60 30 v70 M82 34 L86 96" stroke="#fff" stroke-width="2" opacity=".7"/>
  <path d="M30 30 Q44 40 60 32 Q76 40 90 30" stroke="#7fb5d6" stroke-width="1.5" fill="none"/>
  <path d="M44 46 q6 -4 10 2" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".9"/>`)},
 sleeve(){return SV(`${shadow(60,100,52)}<path d="M14 66 Q14 46 30 46 H96 Q110 46 110 66 Q110 88 96 88 H30 Q14 88 14 66Z" fill="#fff" stroke="#9fb0c2" stroke-width="1.5"/>
  <path d="M14 66 Q14 46 30 46 H96 Q110 46 110 66 Q110 88 96 88 H30 Q14 88 14 66Z" fill="url(#pw)"/>
  ${[34,50,66,82].map(x=>`<path d="M${x} 47 q3 19 0 40" stroke="#dde5ee" stroke-width="2" fill="none"/>`).join('')}
  <ellipse cx="18" cy="66" rx="7" ry="16" fill="#f1e1b0" stroke="#c9a74e"/>${[[16,60],[20,66],[15,71],[19,74],[21,59]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#c9a74e"/>`).join('')}
  <path d="M24 52 H100" stroke="#1f8f4e" stroke-width="3" opacity=".65"/>`)},
 raw(){return SV(`${shadow(62,104,48)}<path d="M48 72 L104 84 L104 100 L48 88Z" fill="#fff" stroke="#9fb0c2" stroke-width="1.3"/><path d="M48 72 L104 84 L104 100 L48 88Z" fill="url(#pw)"/>
  <rect x="22" y="34" width="44" height="54" rx="4" fill="#eef2f6" stroke="#9fb0c2" stroke-width="1.4"/><rect x="22" y="34" width="44" height="54" fill="url(#pw)"/>
  <ellipse cx="44" cy="34" rx="22" ry="8" fill="#fff" stroke="#9fb0c2" stroke-width="1.4"/>
  <ellipse cx="44" cy="34" rx="15" ry="5.4" fill="none" stroke="#c6d2de"/><ellipse cx="44" cy="34" rx="8" ry="2.8" fill="#9fb0c2"/>
  <path d="M28 48 v30" stroke="#fff" stroke-width="5" opacity=".7"/>`)},
 bigbag(){return bag({size:'90×90×160',top:'skirt',bottom:'spout',loops:'2/3'})},
 print(){return ICONS.sack('#ffffff',55,90,true)}
};

/* ================= Каталог ================= */
const STOCK_NET=(window.NETS||[]).some(r=>(r[4]||'є')!=='немає');
const CAT=[
 {k:'bigbag',n:'Біг-беги',d:'4 стропи, верх і дно на вибір, шиємо під ваш розмір',p:minOf(BB.map(r=>r.price)),go:'config',art:()=>ICONS.bigbag()},
 {k:'sacks',n:'Мішки ПП',d:'Білі, кольорові й коробчаті. Наносимо ваш логотип флексодруком',p:minOf([...(window.BAGS||[]).map(r=>r[2]),...(window.COLOR_BAGS||[]).map(r=>r[4]),...(window.BOX_BAGS||[]).map(r=>r[3])]),go:'tab',art:()=>ICONS.sack('#ffffff',55,90)},
 {k:'net',n:'Сітка для овочів',d:'Зі шнурівкою, до 20–30 кг, відвантаження 1–2 дні',p:minOf((window.NETS||[]).map(r=>r[3])),go:'tab',stock:STOCK_NET,art:()=>`<div class="duo">${[...new Set((window.NETS||[]).map(r=>r[1]))].slice(0,2).map(c=>ICONS.net(hexOf(c))).join('')}</div>`},
 {k:'tent',n:'Тенти',d:'Тарпаулін 90 і 180 г/м², від 6×8 до 14×20 м',p:minOf((window.TENTS||[]).map(r=>r[4])),go:'tab',stock:true,art:()=>ICONS.tent()},
 {k:'print',n:'Пошив з логотипом',d:'Мішки й біг-беги з вашим логотипом, вигідно від 4 000 шт',go:'req',art:()=>ICONS.print()},
 {k:'liner',n:'Вкладиші й кришки',d:'Вкладиші в напіввагон, вагонні кришки, лайнер-беги',go:'req',art:()=>ICONS.liner()},
 {k:'sleeve',n:'Зернові рукави',d:'Для зберігання зерна просто в полі',go:'req',art:()=>ICONS.sleeve()},
 {k:'raw',n:'Сировина',d:'ПП-тканина в рулонах, стропа, тасьма, нитка',go:'req',art:()=>ICONS.raw()}];
const BADGE={bigbag:'Конфігуратор',sacks:'З вашим логотипом'};
const cardLogo=()=>({text:st.logo?st.ltext:'',img:st.logo?st.limg:''});
const CATART={bigbag:()=>bag({size:'90×90×160',top:'skirt',bottom:'spout',loops:'2/3',logo:cardLogo()}),bag:()=>ART.sack(55,105,'#ffffff',{label:'Мішок поліпропіленовий'}),
 color:()=>ART.sack(55,105,hexOf((window.COLOR_BAGS||[[0,'койот']])[0][1]),{label:'Кольоровий мішок'}),box:()=>ART.box(40,60,9,true,{label:'Коробчатий мішок'}),
 net:()=>ART.net(45,75,hexOf('червона'),{label:'Сітка овочева'}),tent:()=>ART.tent(10,15,hexOf('синій'),false,{label:'Захисний тент тарпаулін'}),print:()=>ART.sack(55,90,'#ffffff',{logo:true,label:'Мішок з логотипом'})};
const CATPH={bigbag:['bb-skirt-spout','bb-open-flat'],sacks:['bag-55x105','bag-55x90'],net:['net-red-45','net-violet-42'],tent:['tent-blue-cover','tent-green-cover'],print:['print-logo'],liner:['cat-liner'],sleeve:['cat-sleeve'],raw:['cat-raw']};
function cardPh(c){
 const ps=firstPh(CATPH[c.k]||[]);
 if(ps)return `<div class="art phx">${phImg(ps,c.n)}${c.k==='bigbag'?logoOv(ps):''}</div>`+(c.k==='color'?`<div class="sw">${(window.COLOR_BAGS||[]).map(r=>`<i style="background:${hexOf(r[1])}" title="${esc(r[1])}"></i>`).join('')}</div>`:'');
 const sw=c.k==='color'?`<div class="sw">${(window.COLOR_BAGS||[]).map(r=>`<i style="background:${hexOf(r[1])}" title="${esc(r[1])}"></i>`).join('')}</div>`:'';
 return `<div class="art stg${CATART[c.k]?'':' sm'}">${CATART[c.k]?CATART[c.k]():c.art()}</div>`+sw}
$('#cards').innerHTML=CAT.map((c,i)=>`<button class="card" data-r data-tilt style="--d:${i%4}" data-cat="${c.k}">${c.stock?'<span class="badge">В наявності</span>':BADGE[c.k]?`<span class="badge lt">${BADGE[c.k]}</span>`:''}<div class="ph">${cardPh(c)}<i class="glare"></i></div><div class="tx"><b>${esc(c.n)}</b><span>${esc(c.d)}</span></div><div class="ft">${c.p!=null?`<span class="from"><small>від</small><b class="pp">${money(c.p)} грн</b></span>`:'<span class="from q">ціна під запит</span>'}<span class="go">${ARW}</span></div></button>`).join('');
$('#cards').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return;const c=CAT.find(x=>x.k===b.dataset.cat);
 if(c.go==='config')return document.getElementById('config').scrollIntoView({behavior:'smooth'});
 if(c.go==='tab'){tab=c.k;renderPrice();return document.getElementById('price').scrollIntoView({behavior:'smooth'})}
 addItem({ph:firstPh(CATPH[c.k]||[]),ico:c.k,t:c.n,d:'опишіть у коментарі, що потрібно',unit:null,qty:'',u:'шт'},true,b);setTimeout(()=>{const n=$('#fnote');if(n)n.focus()},900)});


/* ================= Міні-конфігуратор мішків: вид, розмір, логотип, кількість ================= */
const sk={t:'bag',i:11,logo:false,text:'',qty:1000};
const SKT={bag:'Білий',color:'Кольоровий',box:'Коробчатий'};
function skRows(t){return t==='bag'?(window.BAGS||[]).map((r,i)=>({i,s:r[0],sub:r[1]+' г',p:r[2]})):t==='color'?(window.COLOR_BAGS||[]).map((r,i)=>({i,s:r[0],sub:r[1],p:r[4]})):(window.BOX_BAGS||[]).map((r,i)=>({i,s:r[1],sub:r[0],p:r[3]}))}
function skCur(){const rs=skRows(sk.t);if(!rs[sk.i])sk.i=sk.t==='bag'?Math.min(11,rs.length-1):0;return rs[sk.i]}
function skPh(){const r=skCur(),it=ADD[sk.t](r.i);return it.ph}
function skPrev(){const r=skCur(),ph=skPh();return `${phImg(ph,'Мішок '+r.s+' см')||''}<span class="${sk.logo&&sk.text?'lgo sk':'lplace sk'}">${sk.logo&&sk.text?`<b>${esc(sk.text)}</b>`:'Місце для вашого логотипу'}</span>`}
function skSum(){const r=skCur(),big=sk.qty>=(+((VOL.bags||{}).from)||4000);
 return (big?bigOrd(`${money(sk.qty)} мішків`):'')+`<p class="skv"><small>Ваш варіант</small><b>${SKT[sk.t]} мішок ${esc(r.s)} см · ${esc(r.sub)}</b>${sk.logo?`<span>з логотипом${sk.text?' «'+esc(sk.text)+'»':''} · флексодрук</span>`:''}</p>`+
 `<p class="skp">${sk.logo?`<b>Індивідуальний прорахунок</b><span>мішок за прайсом ${money(r.p)} грн; кліше й нанесення логотипу рахуємо окремо</span>`:`<b class="pp">${money(r.p)} грн</b><span>за 1 шт з ПДВ · орієнтовно за ${money(sk.qty)} шт: ${money(r.p*sk.qty)} грн</span>`}</p>`}
function sackCfg(){const rs=skRows(sk.t);skCur();
 return `<div class="skc" id="skc"><div class="skc-pv" id="skpv">${skPrev()}</div><div class="skc-ctl">
 <p class="skc-h">Зберіть свій мішок</p>
 <div class="skc-g"><span>1. Вид</span><div class="chips">${Object.entries(SKT).map(([k,v])=>`<button type="button" class="chip${sk.t===k?' on':''}" data-skt="${k}">${v}</button>`).join('')}</div></div>
 <div class="skc-g"><span>2. Розмір, см</span><div class="chips skz">${rs.map(r=>`<button type="button" class="chip${sk.i===r.i?' on':''}" data-ski="${r.i}">${esc(r.s)}<small>${esc(r.sub)} · ${money(r.p)} грн</small></button>`).join('')}</div></div>
 <div class="skc-g"><span>3. Логотип</span><label class="ck"><input type="checkbox" id="sklogo"${sk.logo?' checked':''}><span>Можемо нанести ваш логотип<small>флексодрук · індивідуальний прорахунок</small></span></label>
 <input class="own show" id="sktext" maxlength="24" placeholder="Напр.: АГРО-ПОЛЕ" value="${esc(sk.text)}"${sk.logo?'':' hidden'}></div>
 <div class="skc-g"><span>4. Кількість, шт</span><div class="qty"><div class="step"><button type="button" data-sks="-" aria-label="−100">−</button><input id="skqty" type="number" min="100" step="100" inputmode="numeric" value="${sk.qty}"><button type="button" data-sks="+" aria-label="+100">+</button></div></div></div>
 <div id="sksum">${skSum()}</div>
 <button type="button" class="btn b1" data-skadd>+ У заявку</button></div></div>`}
function skUpd(){const p=$('#skpv'),s=$('#sksum');if(p)p.innerHTML=skPrev();if(s)s.innerHTML=skSum()}
function skRe(){const c=$('#skc');if(c){c.outerHTML=sackCfg()}}
function skClick(b){const d=b.dataset;
 if(d.skt){sk.t=d.skt;sk.i=sk.t==='bag'?11:0;skRe();return true}
 if(d.ski!==undefined){sk.i=+d.ski;skRe();return true}
 if(d.skq){sk.qty=+d.skq;skRe();return true}
 if(d.sks){sk.qty=Math.max(100,(Math.round(sk.qty/100)+(d.sks==='+'?1:-1))*100);skRe();return true}
 if(d.skadd!==undefined){const r=skCur(),it=ADD[sk.t](r.i);it.qty=sk.qty;
  if(sk.logo){it.d+=` · з логотипом${sk.text?' «'+sk.text+'»':''} (флексодрук) · мішок за прайсом ${money(r.p)} грн`;it.unit=null;it.ind=true}
  addItem(it,false,b);return true}
 return false}
function skInput(t){if(t.id==='sklogo'){sk.logo=t.checked;const x=$('#sktext');if(x){x.hidden=!sk.logo;if(sk.logo)x.focus()}}
 else if(t.id==='sktext')sk.text=t.value.trim();
 else if(t.id==='skqty'){sk.qty=Math.max(1,parseInt(t.value)||0);$$('#skc [data-skq]').forEach(c=>c.classList.toggle('on',+c.dataset.skq===sk.qty))}
 skUpd()}

/* ================= Прайс: картка на кожен товар (фото, ціна, по кліку — креслення з лінійкою) ================= */
const TABS={bigbag:'Біг-беги',sacks:'Мішки ПП',net:'Сітка',tent:'Тенти'};
const TABMAP={bag:'sacks',color:'sacks',box:'sacks'};
const SKN={all:'Усі',bag:'Білі',color:'Кольорові',box:'Коробчаті'};
let skf='all';
let tab='bigbag';
const NETST={'є':['ok','є в наявності'],'мало':['low','закінчується'],'немає':['out','закінчилась']};
const netSt=r=>NETST[r[4]||'є']||NETST['є'];
const num=v=>String(v).replace('.',',');
const dims=s=>String(s).split('×').map(Number);
/* Логотип клієнта з конфігуратора показуємо й на картках біг-бегів; без нього — місце під логотип */
/* (фото більше не потрібні: товари малюються в art.js) */
const slugOf=s=>String(s).toLowerCase().replace(/×/g,'x').replace(/[^a-z0-9x]+/g,'-').replace(/^-|-$/g,'');

/* Креслення з лінійками: ширина знизу, висота справа, поділки кожні 10 см (або 1 м) */
function ruler(o){
 const [w,h]=[o.w,o.h],unit=o.unit||'см',VW=240,VH=190,maxW=124,maxH=128,k=Math.min(maxW/w,maxH/h),W=w*k,H=h*k,x0=(VW-72-W)/2+4,y0=(VH-38-H)/2+6,x1=x0+W,y1=y0+H;
 const lw=t=>String(t).length*6.6+16,tw=`${num(w)} ${unit}`,th=`${num(h)} ${unit}`,LW=lw(tw),LH=lw(th);
 const hex=o.hex||'#ffffff',st=dark(hex)?'#55606e':'#8fa1b5';
 let shape='';
 if(o.kind==='tent')shape=`<rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="3" fill="${o.striped?'url(#rstr)':hex}" stroke="#2c3e24" stroke-opacity=".4"/>`+[[x0+4,y0+4],[x1-4,y0+4],[x0+4,y1-4],[x1-4,y1-4],[(x0+x1)/2,y0+4],[(x0+x1)/2,y1-4]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#e8edf2" stroke="#6b7785"/>`).join('');
 else if(o.kind==='bigbag')shape=`<rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="3" fill="#fff" stroke="${st}" stroke-width="1.4"/><rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="url(#rpw)"/>`+[x0+W*.12,x1-W*.12].map(x=>`<path d="M${x-5} ${y0+H*(o.full?.95:.66)} V${y0} q5 -16 10 0 V${y0+H*(o.full?.95:.66)}" fill="none" stroke="#1f8f4e" stroke-width="3.5" stroke-linecap="round"/>`).join('');
 else if(o.kind==='box')shape=`<rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="2" fill="#fff" stroke="${st}" stroke-width="1.4"/><rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="url(#rpw)"/><path d="M${x0} ${y1-(o.g||8)*k} h${W}" stroke="#1f8f4e" stroke-width="1.4" stroke-dasharray="3 2"/><text x="${(x0+x1)/2}" y="${y1-(o.g||8)*k/2+3}" text-anchor="middle" class="rt">дно ${o.g} см</text>`;
 else if(o.kind==='net'){const id='rm'+String(hex).replace('#','');shape=`<defs><pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0h7M0 0v7" stroke="${hex}" stroke-width="1.5"/></pattern></defs><path d="${sackPath(x0,y0,x1,y1)}" fill="#f6efe2"/><path d="${sackPath(x0,y0,x1,y1)}" fill="url(#${id})" stroke="${hex}" stroke-width="1.8"/>`}
 else shape=`<path d="${sackPath(x0,y0,x1,y1)}" fill="${hex}" stroke="${st}" stroke-width="1.4"/><path d="${sackPath(x0,y0,x1,y1)}" fill="url(#rpw)"/>`;
 const step=unit==='м'?1:10,n=Math.floor(w/step),m=Math.floor(h/step),ry=y1+14,rx=x1+16;
 let tk='';for(let i=0;i<=n;i++){const x=x0+i*step*k;tk+=`<path d="M${x} ${ry-4} v${i%5===0?8:5}" />`}
 let tv='';for(let i=0;i<=m;i++){const y=y1-i*step*k;tv+=`<path d="M${rx-4} ${y} h${i%5===0?8:5}" />`}
 return `<svg class="rul" viewBox="0 0 ${VW} ${VH}" aria-hidden="true"><defs><pattern id="rpw" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 2.5h5M2.5 0v5" stroke="#0f2a5c" stroke-width=".5" opacity=".09"/></pattern><pattern id="rstr" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><rect width="12" height="12" fill="#2f6fb5"/><rect width="6" height="12" fill="#f3f6f9"/></pattern></defs>
  <g class="shp">${shape}</g>
  <g class="rl"><path class="ln" d="M${x0} ${ry} H${x1}"/>${tk}<path class="ln" d="M${rx} ${y1} V${y0}"/>${tv}</g>
  <path class="gd" d="M${x0} ${y1+2} V${ry+6} M${x1} ${y1+2} V${ry+6} M${x1+2} ${y0} H${rx+6} M${x1+2} ${y1} H${rx+6}"/>
  <g class="lb"><rect x="${(x0+x1)/2-LW/2}" y="${ry+8}" width="${LW}" height="17" rx="8.5"/><text x="${(x0+x1)/2}" y="${ry+20.5}" text-anchor="middle">${tw}</text>
  <rect x="${rx+10}" y="${(y0+y1)/2-8.5}" width="${LH}" height="17" rx="8.5"/><text x="${rx+10+LH/2}" y="${(y0+y1)/2+4}" text-anchor="middle">${th}</text></g></svg>`;
}

/* Тент у масштабі: вид згори, усі розміри в одному масштабі; поруч легковик 4,5 м і людина для порівняння */
function tentScene(w,h,hex,photo){
 const L=Math.max(w,h),S=Math.min(w,h),k=12.5,VW=300,VH=230,x0=Math.max(8,(VW-74-L*k)/2),y0=28+Math.max(0,(VH-72-S*k)/2),iw=Math.max(0,L-2),ih=Math.max(0,S-2);
 const pal=Math.floor(iw/1.2)*Math.floor(ih/0.8),gr=[];for(let x=0;x<=VW;x+=k)gr.push(`M${x.toFixed(1)} 0V${VH}`);for(let y=0;y<=VH;y+=k)gr.push(`M0 ${y.toFixed(1)}H${VW}`);
 const cx=x0+k*1.4,cy=y0+S*k/2-0.9*k;
 return `<svg class="tsc" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Тент ${w}×${h} м у масштабі поруч з легковиком"><rect width="${VW}" height="${VH}" fill="#eef3ef"/><path d="${gr.join('')}" stroke="#d5e0d9" stroke-width=".6"/>
 <rect x="${x0}" y="${y0}" width="${L*k}" height="${S*k}" rx="3" fill="${hex}" fill-opacity=".88" stroke="#0b2447" stroke-opacity=".35"/>
 <rect x="${x0+k}" y="${y0+k}" width="${iw*k}" height="${ih*k}" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="5 4"/>
 <g transform="translate(${cx} ${cy})"><rect width="${4.5*k}" height="${1.8*k}" rx="${0.5*k}" fill="#fff" stroke="#0b2447" stroke-width="1.2"/><rect x="${1.4*k}" y="${0.25*k}" width="${1.6*k}" height="${1.3*k}" rx="3" fill="#9fb3c8"/></g>
 <circle cx="${x0+L*k-1.2*k}" cy="${y0+S*k/2}" r="${0.3*k}" fill="#f59e0b" stroke="#0b2447" stroke-width="1"/>
 <text x="10" y="19" class="tsl">Накриє ≈ ${num(iw)}×${num(ih)} м · ≈ ${pal} палет</text></svg>${photo?`<span class="tth">${phImg(photo,'Тент')}</span>`:''}`}
/* Картка товару: лицьова сторона — фото і ціна; зворотна — креслення, вага, грамовка */
const SACKC={bag:1,color:1,box:1};
const FLEXO={bigbag:1,bag:1,color:1,box:1};
const BONUS={bigbag:'Від 500 шт',bag:'Від 4 000 шт',color:'Від 4 000 шт',box:'Від 4 000 шт',net:'Від 5 000 шт'};
function pcard(o){
 if(o.tentArt)o.art=o.tentArt;
 const ph=o.photo?phImg(o.photo,o.alt||(o.cat+' '+o.title).replace(/<[^>]+>/g,'')):'';if(ph)o.art=ph+(o.cat==='bigbag'?logoOv(o.photo):SACKC[o.cat]?'<span class="lplace" aria-hidden="true">Місце для вашого логотипу</span>':'');
 if(FLEXO[o.cat])o.extra=(o.extra||'')+'<span class="flx">Маємо можливість флексодруку</span>';
 if(BONUS[o.cat])o.extra=(o.extra||'')+`<span class="bonplate">${BONUS[o.cat]} — індивідуальний прорахунок</span>`;
 const out=!!o.out,price=`<b class="pp">${o.price}</b>`;
 const btns=`${o.row!=null?`<button class="add ghost" data-row="${o.row}">Зібрати</button>`:o.cfg?`<button class="add ghost" data-cfg="${o.cfg}">Зібрати</button>`:''}<button class="add" data-add="${o.key}"${out?' disabled':''}>${out?'Немає':'+ У заявку'}</button>`;
 const lit=o.col&&colSel[o.cat]?(colSel[o.cat]===o.col?' lit':' dim'):'';
 return `<div class="pc${out?' out':''}${o.col?' tinted':''}${ph?' hasph':''}${o.cat==='tent'?' tentc':''}${o.isNew?' newc':''}${lit}"${o.col?` data-col="${esc(o.col)}" style="--gl:${hexOf(o.col)}"`:''} data-tilt data-pc tabindex="0" role="button" aria-pressed="false" aria-label="${esc(o.title)}: оберніть, щоб побачити характеристики">
 <div class="pc-in">
  <div class="pc-f"><div class="pc-ph">${o.art}<i class="glare"></i>${o.badge||''}<span class="pc-hint"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.6-4.5"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.6 4.5"/><path d="M20 20v-4h-4"/></svg>Оберніть: характеристики</span></div>
   <div class="pc-tx"><b class="tsz">${o.title}</b><span class="tsub">${o.sub}</span>${o.extra||''}</div>
   <div class="tbt"><span class="tp">${price}<small>за 1 шт</small></span><div class="bt">${btns}</div></div></div>
  <div class="pc-b"><div class="pc-dr">${o.draw}</div>
   <dl>${o.spec.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
   <div class="tbt"><span class="tp">${price}</span><div class="bt">${btns}</div></div>
   <span class="pc-back">↺ назад</span></div>
 </div></div>`;
}
/* Нова модель: 2 петлі, верх — фартух, низ — клапан (ціна індивідуально) */
const BB2PH=()=>PHOTO('bb-2loop-skirt-spout')?'bb-2loop-skirt-spout':'bb-2loop';
function bb2Card(){return pcard({photo:BB2PH(),cat:'bigbag',isNew:1,alt:'Біг-бег з двома петлями, фартухом і нижнім клапаном',title:'2 петлі · фартух · клапан',sub:'верх: фартух · низ: нижній клапан',extra:'<span class="tsub">2 петлі зверху · розмір під ваш продукт</span>',badge:'<em class="st new">Нова модель</em>',price:'Індивідуально',key:'bb2:0',cfg:'skirt-spout',
 draw:ruler({kind:'bigbag',w:90,h:160}),spec:[['Петлі','2, зверху'],['Верх','Фартух (юбка)'],['Низ','Нижній клапан'],['Розмір','під ваш продукт'],['Ціна','індивідуально']]})}
function cardsOf(k){
 if(k==='sacks')return (skf==='all'?['bag','color','box']:[skf]).flatMap(x=>cardsOf(x));
 if(k==='bigbag')return BB.map((r,i)=>{const [a,b,c]=dims(r.size);return pcard({photo:'bb-'+r.top+'-'+r.bottom,cat:'bigbag',slug:`bb-${slugOf(r.size)}-${r.top}-${r.bottom}-${r.loops==='full'?'full':'23'}-${r.fabric}`,title:r.size+' см',sub:`${TOPS[r.top].n} · ${BOTS[r.bottom].n.toLowerCase()}`,extra:`<span class="tsub">стропи ${r.loops==='full'?'до дна':'на 2/3'} · тканина ${r.fabric} г/м²</span>`,price:money(r.price)+' грн',key:'bb:'+i,row:i,art:bag({size:r.size,top:r.top,bottom:r.bottom,loops:r.loops,logo:cardLogo()}),
  draw:ruler({kind:'bigbag',w:b,h:c,full:r.loops==='full'}),spec:[['Розмір',`${r.size} см`],['Верх',TOPS[r.top].n],['Низ',BOTS[r.bottom].n],['Стропи',r.loops==='full'?'4, до дна':'4, на 2/3 висоти'],['Тканина',`${r.fabric} г/м²`]]})}).concat([bb2Card()]);
 if(k==='bag')return (window.BAGS||[]).map((r,i)=>{const [w,h]=dims(r[0]);return pcard({photo:bagSlot(w,h),alt:`Мішок поліпропіленовий білий ${r[0]} см`,cat:'bag',slug:`bag-${slugOf(r[0])}-${r[1]}g`,title:r[0]+' см',sub:`білий · ${r[1]} г`,price:money(r[2])+' грн',key:'bag:'+i,art:ART.sack(w,h,'#ffffff',{label:`Мішок поліпропіленовий ${r[0]} см`}),
  draw:ruler({kind:'sack',w,h}),spec:[['Розмір',`${r[0]} см`],['Вага мішка',`${r[1]} г`],['Колір','білий'],['Матеріал','поліпропілен']]})});
 if(k==='color')return (window.COLOR_BAGS||[]).map((r,i)=>{const [w,h]=dims(r[0]);return pcard({photo:'color-'+(/чорн/.test(r[1])?'black':'koyot'),alt:`Мішок ${r[1]} ${r[0]} см`,cat:'color',slug:`color-${slugOf(r[0])}-${/чорн/.test(r[1])?'black':'coyote'}`,col:r[1],title:r[0]+' см',sub:`<i class="sw" style="background:${hexOf(r[1])}"></i>${r[1]} · ${r[2]} г`,price:money(r[4])+' грн',key:'color:'+i,art:ART.sack(w,h,hexOf(r[1]),{label:`Мішок ${r[1]} ${r[0]} см`}),
  draw:ruler({kind:'sack',w,h,hex:hexOf(r[1])}),spec:[['Розмір',`${r[0]} см`],['Вага мішка',`${r[2]} г`],['Щільність',`${r[3]} г/м²`],['Колір',r[1]],...(r[5]?[['Розрахований на',`${r[5]} кг`]]:[])]})});
 if(k==='box')return (window.BOX_BAGS||[]).map((r,i)=>{const [w,h]=dims(r[1]);return pcard({photo:'box-'+parseInt(r[0])+(/з ручкою/.test(r[0])?'h':''),alt:`Коробчатий мішок ${r[0]} ${r[1]} см`,cat:'box',slug:`box-${parseInt(r[0])}kg${/з ручкою/.test(r[0])?'-handle':/без ручки/.test(r[0])?'-nohandle':''}-${slugOf(r[1])}`,title:r[1]+' см',sub:`${r[0]} · дно ${r[2]} см`,price:money(r[3])+' грн',key:'box:'+i,art:ART.box(w,h,r[2],/з ручкою/.test(r[0]),{label:`Коробчатий мішок ${r[1]} см`}),
  draw:ruler({kind:'box',w,h,g:r[2]}),spec:[['Розмір',`${r[1]} см`],['Розрахований на',r[0].replace(/ (з|без).*/,'')],...(/ручк/.test(r[0])?[['Ручка',/з ручкою/.test(r[0])?'є':'немає']]:[]),['Дно (підошва)',`${r[2]} см`],['Покриття','ламінований, білий']]})});
 if(k==='net')return (window.NETS||[]).map((r,i)=>{const [w,h]=dims(r[0]),s=netSt(r);return pcard({photo:/черв/.test(r[1])?'net-red-45':(w<41?'net-violet-40':'net-violet-42'),alt:`Сітка для овочів ${r[1]} ${r[0]} см`,cat:'net',slug:`net-${slugOf(r[0])}-${/черв/.test(r[1])?'red':'violet'}`,col:r[1],title:r[0]+' см',sub:`<i class="sw" style="background:${hexOf(r[1])}"></i>${r[1]}${r[5]?` · до ${r[5]} кг`:''}`,price:money(r[3])+' грн',key:'net:'+i,art:ART.net(w,h,hexOf(r[1]),{label:`Сітка ${r[1]} ${r[0]} см`}),out:s[0]==='out',badge:`<em class="st ${s[0]}">${s[1]}</em>`,
  draw:ruler({kind:'net',w,h,hex:hexOf(r[1])}),spec:[['Розмір',`${r[0]} см`],['Колір',r[1]],...(r[5]?[['Вміщує',`до ${r[5]} кг`]]:[]),['Вага сітки',`${r[2]} г`]]})});
 return (window.TENTS||[]).map((r,i)=>{const [w,h]=dims(r[0]),strip=/смуг/.test(r[3]);return pcard({photo:'tent-'+slugOf(r[0]),tentArt:tentScene(w,h,hexOf(r[3]),'tent-'+(/зел/.test(r[3])?'green':'blue')+'-cover'),alt:`Захисний тент ${r[0]} м, ${r[3]}`,cat:'tent',slug:`tent-${slugOf(r[0])}-${/зел/.test(r[3])?'green':'blue'}`,col:r[3],title:r[0]+' м',sub:`${r[3]} · ${r[1]} г/м²`,extra:(r[0]==='12×18'?'<span class="tnote">Фото для масштабу: на фурі 13,6 м торці не закриє до низу. Повністю — тент 14×20.</span>':'')+(PHOTO('tent-grommet')?`<span class="lvr">${phImg('tent-grommet','Металевий люверс тенту')}<span>Металеві люверси — для кріплення мотузкою</span></span>`:''),price:money(r[4])+' грн',key:'tent:'+i,art:ART.tent(w,h,hexOf(r[3]),strip,{label:`Захисний тент ${r[0]} м, ${r[3]}`}),
  draw:ruler({kind:'tent',w,h,unit:'м',hex:hexOf(r[3]),striped:strip}),spec:[['Розмір',`${r[0]} м`],['Щільність',`${r[1]} г/м²`],['Вага тенту',`${num(r[2])} кг`],['Колір',r[3]]]})});
}
const NOTE={
 bigbag:'4 стропи. Ціни на картках — готові, за прайсом. Оберніть картку — побачите креслення з розмірами. «Зібрати» відкриє цей біг-бег у конфігураторі. Інший розмір чи комплектацію шиємо індивідуально, ціну рахуємо індивідуально.',
 sacks:'Білі, кольорові й коробчаті мішки — ціни за прайсом. Оберніть картку, щоб побачити розмір і вагу. Шиємо під ваш розмір і вшиваємо вкладиш. Маємо можливість флексодруку: нанесемо ваш логотип.',
 bag:'',
 color:'Кольорові поліпропіленові мішки, щільніша тканина, на 50 кг. Логотип і вкладиш — на замовлення.',
 box:'Білі ламіновані, з рівним дном — стоять рівно, не пропускають пил. Друк логотипу — на замовлення.',
 net:'Зі шнурівкою. Є на складі, відвантаження 1–2 дні. Одна ціна за прайсом. Від 5 000 шт — індивідуальний прорахунок.',
 tent:'Тарпаулін з ламінуванням світлостабілізованою плівкою. Є в наявності. На кожному фото видно, що накриє тент цього розміру, а людина поруч показує масштаб. Тент має звисати з боків хоча б на 1 м.'};
const colSel={};
function colorChips(k){
 const rows=k==='net'?(window.NETS||[]):k==='tent'?(window.TENTS||[]):k==='color'?(window.COLOR_BAGS||[]):null;if(!rows)return '';
 const ci=k==='tent'?3:1,cols={};rows.forEach(r=>{const c=r[ci];if(k==='net'){const st=r[4]||'є';cols[c]=cols[c]&&cols[c]!=='немає'?cols[c]:st}else cols[c]='є'});
 const sel=colSel[k]||'';
 return `<div class="legend cpick"><span>${k==='net'?'Оберіть колір сітки:':k==='tent'?'Оберіть колір тенту:':'Оберіть колір:'}</span><button class="lg all${sel?'':' on'}" data-col="">Усі</button>${Object.entries(cols).map(([c,st])=>{const n=NETST[st]||NETST['є'];return `<button class="lg ${k==='net'?n[0]:'ok'}${sel===c?' on':''}" data-col="${esc(c)}" style="--gl:${hexOf(c)}"><i class="sw" style="background:${k==='tent'&&/смуг/.test(c)?'repeating-linear-gradient(-45deg,#2f6fb5 0 4px,#f3f6f9 4px 8px)':hexOf(c)}"></i>${esc(c)}${k==='net'?` — ${n[1]}`:''}</button>`}).join('')}</div>`;
}
function priceBody(){
 const sel=colSel[tab],gl=sel?`style="--gl:${hexOf(sel)}"`:'';
 if(tab==='sacks')return `<p class="note">${NOTE.sacks}</p>${sackCfg()}<div class="legend skf"><span>Показати:</span>${Object.entries(SKN).map(([k,v])=>`<button class="lg ok${skf===k?' on':''}" data-skf="${k}">${v}</button>`).join('')}</div><div class="pcs">${cardsOf('sacks').join('')}</div>`;
 return `<p class="note">${NOTE[tab]}</p>${colorChips(tab)}<div class="pcs${tab==='tent'?' wide':''}${sel?' picked':''}" ${gl}>${cardsOf(tab).join('')}</div>`;
}
function renderPrice(){
 if(TABMAP[tab]){skf=tab;tab='sacks'}
 $('#tabs').innerHTML=Object.entries(TABS).map(([k,v])=>`<button role="tab" aria-selected="${tab===k}" class="${tab===k?'on':''}" data-tab="${k}">${v}<small>${({bigbag:BB.length+1,sacks:(window.BAGS||[]).length+(window.COLOR_BAGS||[]).length+(window.BOX_BAGS||[]).length,net:(window.NETS||[]).length,tent:(window.TENTS||[]).length})[k]}</small></button>`).join('');
 $('#pane').innerHTML=priceBody();watch();
}
const ADD={
 bb:i=>{const r=BB[i];return {ph:'bb-'+r.top+'-'+r.bottom,ico:'bigbag',t:'Біг-бег '+r.size,d:`верх: ${TOPS[r.top].n.toLowerCase()} · низ: ${BOTS[r.bottom].n.toLowerCase()} · стропи ${r.loops==='full'?'до дна':'на 2/3'} · тканина ${r.fabric} г/м²`,unit:r.price,qty:50,u:'шт',vol:'bigbag'}},
 bag:i=>{const r=BAGS[i];const [w,h]=dims(r[0]);return {ph:bagSlot(w,h),ico:'sack',hex:'#ffffff',t:'Мішок ПП '+r[0]+' см',d:'білий, '+r[1]+' г',unit:r[2],qty:100,u:'шт',vol:'bags'}},
 color:i=>{const r=COLOR_BAGS[i];return {ph:'color-'+(/чорн/.test(r[1])?'black':'koyot'),ico:'sack',hex:hexOf(r[1]),t:'Мішок ПП '+r[0]+' см',d:r[1]+', '+r[2]+' г',unit:r[4],qty:100,u:'шт',vol:'bags'}},
 box:i=>{const r=BOX_BAGS[i];return {ph:'box-'+parseInt(r[0])+(/з ручкою/.test(r[0])?'h':''),ico:'box',hex:'#ffffff',t:'Коробчатий мішок '+r[1]+' см',d:r[0]+', дно '+r[2]+' см',unit:r[3],qty:100,u:'шт',vol:'bags'}},
 net:i=>{const r=NETS[i];const [w]=dims(r[0]);return {ph:/черв/.test(r[1])?'net-red-45':(w<41?'net-violet-40':'net-violet-42'),ico:'net',hex:hexOf(r[1]),t:'Сітка овочева '+r[0]+' см',d:r[1]+', зі шнурівкою'+(r[5]?', до '+r[5]+' кг':''),unit:r[3],qty:1000,u:'шт',net:i,vol:'net'}},
 bb2:()=>({ph:BB2PH(),ico:'bigbag',t:'Біг-бег з 2 петлями',d:'верх: фартух · низ: нижній клапан · індивідуальний пошив',unit:null,qty:50,u:'шт',vol:'bigbag'}),
 tent:i=>{const r=TENTS[i];return {ph:PHOTO('tent-'+slugOf(r[0]))?'tent-'+slugOf(r[0]):'tent-'+(/зел/.test(r[3])?'green':'blue')+'-cover',ico:'tent',t:'Тент '+r[0]+' м',d:r[1]+' г/м², '+r[3],unit:r[4],qty:1,u:'шт'}}};
function flip(c){const on=!c.classList.contains('flipped');$$('#pane .pc.flipped').forEach(x=>{if(x!==c){x.classList.remove('flipped');x.setAttribute('aria-pressed','false')}});c.classList.toggle('flipped',on);c.setAttribute('aria-pressed',String(on))}
const priceEl=document.getElementById('price');
priceEl.addEventListener('click',e=>{const b=e.target.closest('button');
 if(!b){const c=e.target.closest('[data-pc]');if(c)flip(c);return}
 if(b.dataset.skf){skf=b.dataset.skf;$('#pane').innerHTML=priceBody();watch();return}
 if(b.closest('#skc')&&skClick(b))return;
 if(b.dataset.tab){tab=b.dataset.tab;renderPrice();return}
 if(b.dataset.col!==undefined){colSel[tab]=b.dataset.col;$('#pane').innerHTML=priceBody();watch();const f=$('#pane .pc.lit');if(f&&f.animate&&!calm)f.animate([{transform:'scale(.96)'},{transform:'scale(1.03)'},{transform:'none'}],{duration:500,easing:'cubic-bezier(.3,1.5,.5,1)'});return}
 if(b.dataset.row!==undefined)return setFromRow(BB[+b.dataset.row]);
 if(b.dataset.cfg){const [t,bt]=b.dataset.cfg.split('-');Object.assign(st,{top:t,bottom:bt,loops:'2loop',prod:''});renderCfg();document.getElementById('config').scrollIntoView({behavior:'smooth'});return}
 if(b.dataset.add&&!b.disabled){const [k,i]=b.dataset.add.split(':');addItem(ADD[k](+i),false,b)}});
priceEl.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('#skc'))skInput(e.target)});
priceEl.addEventListener('change',e=>{if(e.target.closest&&e.target.closest('#skc'))skInput(e.target)});
priceEl.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('[data-pc]')){e.preventDefault();flip(e.target)}});


/* ================= FAQ, QR, загальні кнопки ================= */
const FAQ=[['Яка мінімальна партія?','Біг-беги — від 10 шт, мішки — від 100 шт, пошив з логотипом вигідний від 4 000 шт. Сітка й тенти є в наявності, можна менше — уточніть у менеджера.'],
 ['Ціни з ПДВ?','Так, усі ціни на сайті з ПДВ, за 1 шт. Велике замовлення — індивідуальний прорахунок.'],
 ['Як доставляєте?','По всій Україні: нашим транспортом або Новою поштою. Можливий самовивіз. Вартість доставки порахуємо під ваше місто. Доставляємо також у країни Європи.'],
 ['Чим готова ціна відрізняється від індивідуальної?','Готова ціна — це біг-бег точно з прайсу, вона світиться зеленим. Інший розмір, вкладиш чи логотип — це індивідуальний пошив: ціну порахуємо й відповімо.'],
 ['Чи є особлива ціна на великий обсяг?','Так. Від 500 біг-бегів, 4 000 мішків або 5 000 сіток — індивідуальний прорахунок під ваш обсяг і доставку. Напишіть нам або додайте товар у заявку — позначка «Велике замовлення» з’явиться сама.'],
 ['Що таке «Велике замовлення»?','Коли ви збираєте великий обсяг, у конфігураторі та в заявці загоряється картка «Велике замовлення». Ціну на таку партію рахуємо індивідуально, менеджер повідомить ціну.'],
 ['Скільки коштує логотип на бегу?','Кліше й нанесення логотипу — індивідуальний прорахунок. Маємо можливість флексодруку. Впишіть текст або завантажте логотип у конфігураторі — порахуємо під ваш макет і тираж.'],
 ['Шиєте під мій розмір?','Так. Шиємо мішки й біг-беги під ваш розмір, наносимо логотип, вшиваємо вкладиш від вологи.'],
 ['Як оплатити?','Працюємо з ПДВ. Умови оплати узгоджуємо під ваше замовлення.']];
$('#faqs').innerHTML=FAQ.map(([q,a],i)=>`<details data-r style="--d:${i}"><summary>${q}</summary><p>${a}</p></details>`).join('');
/* ---------- Розмітка для Google (schema.org): товари з цінами й питання. Будується з prices.js, тому завжди актуальна ---------- */
(function seo(){try{
 const SITE='https://omegaplast-ua.github.io/',org={'@id':SITE+'#org'};
 const prod=(name,desc,img,price,sku)=>({'@type':'Product',name,description:desc,sku,image:SITE+''+img+'.jpg',brand:{'@type':'Brand',name:'Омега Пласт'},
  offers:{'@type':'Offer',price:String(price),priceCurrency:'UAH',availability:'https://schema.org/InStock',seller:org,url:SITE+'#price'}});
 const items=[...BB.map((r,i)=>prod(`Біг-бег ${r.size} см, ${TOPS[r.top].n.toLowerCase()}, ${BOTS[r.bottom].n.toLowerCase()}`,`Біг-бег (МКР) 4 стропи ${r.loops==='full'?'до дна':'на 2/3'}, тканина ${r.fabric} г/м². Ціна з ПДВ за 1 шт.`,'bigbag',r.price,'bb-'+i)),
  ...(window.BAGS||[]).map((r,i)=>prod(`Мішок поліпропіленовий ${r[0]} см, ${r[1]} г`,'Мішок ПП білий від виробника. Ціна з ПДВ за 1 шт.','bags',r[2],'bag-'+i)),
  ...(window.COLOR_BAGS||[]).map((r,i)=>prod(`Мішок ПП ${r[1]} ${r[0]} см`,`Кольоровий поліпропіленовий мішок на ${r[5]||50} кг, ${r[2]} г.`,'color',r[4],'color-'+i)),
  ...(window.BOX_BAGS||[]).map((r,i)=>prod(`Коробчатий ламінований мішок ${r[1]} см, ${r[0]}`,'Білий ламінований мішок з рівним дном. Ціна з ПДВ за 1 шт.','box',r[3],'box-'+i)),
  ...(window.NETS||[]).map((r,i)=>prod(`Сітка овочева ${r[0]} см, ${r[1]}`,`Сітка-мішок зі шнурівкою${r[5]?', до '+r[5]+' кг':''}.`,'nets',r[3],'net-'+i)),
  ...(window.TENTS||[]).map((r,i)=>prod(`Тент ${r[0]} м, ${r[1]} г/м²`,`Тарпаулін ${r[3]}, вага ${r[2]} кг.`,'tents',r[4],'tent-'+i))];
 const ld={'@context':'https://schema.org','@graph':[{'@type':'ItemList',name:'Прайс Омега Пласт',itemListElement:items.map((it,i)=>({'@type':'ListItem',position:i+1,item:it}))},
  {'@type':'FAQPage',mainEntity:FAQ.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}]};
 const sc=document.createElement('script');sc.type='application/ld+json';sc.textContent=JSON.stringify(ld);document.head.appendChild(sc);
}catch(_){}})();
const SITE=/^https?:$/.test(location.protocol)&&/(github\.io|netlify\.app)$/.test(location.hostname)?location.origin+location.pathname.replace(/index\.html$/,''):((document.querySelector('meta[property="og:url"]')||{}).content||location.href);
try{if(typeof qrcode==='function'){const q=qrcode(0,'M');q.addData(SITE);q.make();$('#qr').innerHTML=`<img src="${q.createDataURL(6,0)}" alt="QR-код сайту">`}}catch(_){}
function toast(t){const x=$('#toast');x.textContent=t;x.classList.add('show');clearTimeout(x._t);x._t=setTimeout(()=>x.classList.remove('show'),3200)}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-open],[data-close],[data-go],[data-m]');
 if(!b){if(e.target.id==='veil')closeReq();return}
 if(b.dataset.open!==undefined){e.preventDefault();return openReq()}
 if(b.dataset.close!==undefined){if(b.tagName!=='A')e.preventDefault();return closeReq()}
 if(b.dataset.m!==undefined){copyText(msg(),'Текст заявки скопійовано — вставте в чат');return}
 switch(b.dataset.go){
  case 'order':return addItem(bbItem(),true,b);
  case 'addbb':return addItem(bbItem(),false,b);
  case 'submit':return submit();
  case 'copy':return copyText(SITE,'Посилання скопійовано');
  case 'share':{const d={title:'Омега Пласт — тара від виробника',text:'Біг-беги, мішки, сітка, тенти. Ціни з ПДВ.',url:SITE};
   if(navigator.share)navigator.share(d).catch(()=>copyText(SITE,'Посилання скопійовано'));else copyText(SITE,'Посилання скопійовано');return}
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeReq()});

/* ================= Рух і ефекти ================= */
const fine=matchMedia('(pointer:fine)').matches;
{const hp=phImg('bb-skirt-spout','Біг-бег з фартухом і нижнім клапаном');$('#herobag').innerHTML=hp?`<div class="hph">${hp.replace('loading="lazy"','fetchpriority="high"')}</div>`:bag({size:'90×90×170',top:'skirt',bottom:'spout',loops:'2/3'});}
const words=['Власне виробництво','Пошив під ваш розмір','Логотип на мішках','Вкладиш від вологи','Доставка по Україні','Працюємо з ПДВ','Пакування майбутнього'];
$('#run').innerHTML=[...words,...words].map(w=>`<span>${w}</span>`).join('');
// заголовок по словах
$$('[data-split]').forEach(h=>{let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}const o=document.createElement('span');o.className='w';const s=document.createElement('span');s.textContent=w;s.style.setProperty('--i',i++);o.append(s);f.append(o)});c.replaceWith(f)}else walk(c)})};walk(h)});
// поява при скролі
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
const watch=()=>$$('[data-r]:not(.in)').forEach(el=>io.observe(el));watch();
// лічильники
const co=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;co.unobserve(en.target);const el=en.target,to=+el.dataset.count;if(calm){el.textContent=to;return}
 const t0=performance.now();const tick=t=>{const k=Math.min(1,(t-t0)/1200);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.5});
$$('[data-count]').forEach(el=>co.observe(el));
// шапка, прогрес, мобільна панель
const top=$('#top'),prog=$('#prog'),mbar=$('#mbar'),cfgSec=document.getElementById('config');
let ticking=false;
const onScroll=()=>{ticking=false;const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;top.classList.toggle('solid',y>40);prog.style.transform=`scaleX(${h>0?y/h:0})`;
 const r=cfgSec.getBoundingClientRect();mbar.classList.toggle('show',r.top<innerHeight*.5&&r.bottom>innerHeight*.6)};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
// світіння за курсором і нахил бега в hero
const hero=$('#home'),tilt=$('#tilt');
if(fine&&!calm){
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  hero.style.setProperty('--mx',x*100+'%');hero.style.setProperty('--my',y*100+'%');tilt.style.transform=`perspective(1400px) rotateY(${(x-.5)*8}deg) rotateX(${(.5-y)*5}deg)`});
 hero.addEventListener('pointerleave',()=>{tilt.style.transform=''});
 const glow=sel=>document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest(sel);if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')});
 glow('.stage');
 // преміальний 3D-нахил і відблиск на кожній картці
 let tc=null;
 document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('[data-tilt]');
  if(tc&&tc!==c){tc.style.transform='';tc.classList.remove('tilting');tc=null}
  if(!c)return;tc=c;c.classList.add('tilting');const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  c.style.setProperty('--x',x*100+'%');c.style.setProperty('--y',y*100+'%');
  c.style.transform=`perspective(900px) rotateX(${(.5-y)*4}deg) rotateY(${(x-.5)*5}deg) translateY(-4px)`},{passive:true});
 document.addEventListener('pointerleave',()=>{if(tc){tc.style.transform='';tc.classList.remove('tilting');tc=null}});
 const cs=$('#club'),ct=$('#ctilt');if(cs&&ct){cs.addEventListener('pointermove',e=>{const r=cs.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;ct.style.transform=`rotateY(${(x-.5)*24}deg) rotateX(${(.5-y)*14}deg)`});cs.addEventListener('pointerleave',()=>{ct.style.transform=''})}
 $$('.mag').forEach(m=>{m.addEventListener('pointermove',e=>{const r=m.getBoundingClientRect();m.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.3}px)`});m.addEventListener('pointerleave',()=>m.style.transform='')});
}
// меню на телефоні
$('#menu').addEventListener('click',()=>$('#nav').classList.toggle('open'));
$$('#nav a').forEach(a=>a.addEventListener('click',()=>$('#nav').classList.remove('open')));

renderCfg();renderPrice();renderReq();renderClub();watch();
if(false){try{if(!sessionStorage.getItem('op_hi')){sessionStorage.setItem('op_hi','1');setTimeout(()=>toast('З поверненням! Ваш код постійного клієнта '+club.code+' додається до заявки'),1800)}}catch(_){}}
/* ===== v7: подарунок «Велике замовлення»: відкривається по кліку і сам — коли блок з’являється на екрані ===== */
(function gift(){const g=document.getElementById('gbox');if(!g)return;
 const COLS=['#ffd166','#4fe08f','#ffffff','#7fb2ff','#ffb347'];
 const sparks=()=>{if(calm)return;for(let i=0;i<26;i++){const e=document.createElement('span');e.className='gsp'+(i%3?'':' star');const a=Math.PI*2*i/26+Math.random()*.4,d=120+Math.random()*110;
   e.style.setProperty('--dx',Math.cos(a)*d+'px');e.style.setProperty('--dy',(Math.sin(a)*d-60)+'px');e.style.setProperty('--c',COLS[i%COLS.length]);e.style.animationDelay=(.25+Math.random()*.25)+'s';
   g.appendChild(e);setTimeout(()=>e.remove(),1700)}};
 const set=o=>{if(o&&!g.classList.contains('open')){g.classList.add('pop');setTimeout(()=>g.classList.remove('pop'),520);sparks();
   if(!calm){const r=g.getBoundingClientRect();setTimeout(()=>burst(r.left+r.width/2,r.top+r.height*.3,34),300)}}
  g.classList.toggle('open',o);g.setAttribute('aria-expanded',String(o))};
 g.addEventListener('click',()=>set(!g.classList.contains('open')));
 const ob=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){ob.disconnect();setTimeout(()=>set(true),calm?0:700)}}),{threshold:.6});ob.observe(g);
})();

/* ===== v6: відгуки. Нові приходять у таблицю заявок з позначкою «ВІДГУК»; на сайті показуються ті, що додані в REVIEWS (prices.js) ===== */
(function reviews(){
 const list=$('#rvlist'),f=$('#rvform');if(!list||!f)return;
 const RV=(window.REVIEWS||[]).filter(r=>r&&r.text&&r.name);
 const st=n=>'★'.repeat(Math.max(1,Math.min(5,n||5)))+'☆'.repeat(5-Math.max(1,Math.min(5,n||5)));
 list.innerHTML=RV.length?RV.map((r,i)=>`<article class="rv" data-r style="--d:${i%3}"><span class="rs" aria-label="Оцінка ${r.stars||5} із 5">${st(r.stars)}</span><p>${esc(r.text)}</p><div class="who"><i class="av">${esc((r.name||'?').trim()[0]||'?')}</i><div><b>${esc(r.name)}</b><small>${esc([r.company,r.date].filter(Boolean).join(' · '))}</small></div></div></article>`).join('')
  :`<div class="rvempty" data-r><svg viewBox="0 0 64 64" fill="none"><rect x="6" y="10" width="52" height="36" rx="10" fill="#1f8f4e"/><path d="M18 46l-4 10 14-10" fill="#1f8f4e"/><path d="M32 18l3.5 7 7.5 1-5.5 5.3 1.3 7.7-6.8-3.6-6.8 3.6 1.3-7.7L21 26l7.5-1z" fill="#ffd166"/></svg><b>Будьте першим</b><span>Тут з’являться відгуки наших клієнтів. Перші відгуки ми публікуємо разом з назвою вашої компанії — це ще й безкоштовна реклама для вас.</span></div>`;
 const msg=$('#rvmsg');
 f.addEventListener('submit',e=>{e.preventDefault();
  const name=$('#rvname').value.trim(),co=$('#rvco').value.trim(),ph=$('#rvphone').value.trim(),tx=$('#rvtext').value.trim(),pub=$('#rvpub').checked,
   stars=+((f.querySelector('input[name=rvs]:checked')||{}).value||5);
  const bad=[[ '#rvname',!name],['#rvphone',ph.replace(/\D/g,'').length<9],['#rvtext',tx.length<5]];
  bad.forEach(([id,b])=>$(id).classList.toggle('bad',b));
  const first=bad.find(x=>x[1]);if(first){msg.style.color='#d63a32';msg.textContent='Заповніть, будь ласка, поля з зірочкою.';$(first[0]).focus();return}
  const body=new URLSearchParams();
  body.append(FORM.text,`ВІДГУК ${'★'.repeat(stars)}${'☆'.repeat(5-stars)} (${stars}/5)\nІм’я: ${name}\nКомпанія / місто: ${co||'—'}\nВідгук: ${tx}\nМожна публікувати: ${pub?'так':'ні'}`);
  body.append(FORM.phone,ph);
  const btn=f.querySelector('.rvbtn');btn.disabled=true;
  fetch(FORM.url,{method:'POST',mode:'no-cors',body}).then(()=>{f.reset();msg.style.color='';msg.textContent='Дякуємо! Відгук надійшов, ми його обов’язково прочитаємо.';if(!calm){const r=btn.getBoundingClientRect();burst(r.left+r.width/2,r.top,28)}})
   .catch(()=>{msg.style.color='#d63a32';msg.textContent='Не вдалося надіслати. Напишіть нам у Viber або Telegram.'}).finally(()=>{btn.disabled=false});
 });
})();

/* ===== v17: доставка — машинки їдуть зі складу в Кам’янському (Україна і всі країни ЄС) ===== */
const SVGNS='http://www.w3.org/2000/svg';
const mkS=(t,a,p)=>{const e=document.createElementNS(SVGNS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const VEH='<g class="tb"><rect class="tbox" x="-13" y="-7" width="16.5" height="10" rx="1.8"/><path class="tstr" d="M-11 -2.4h12.5"/><path class="tcab" d="M3.6 -4.6h4.8l3.6 3.7v4.1H3.6z"/><path class="twin" d="M5.1 -3.4h2.8l2.2 2.3H5.1z"/><circle class="twh" cx="-8.2" cy="3.7" r="2.3"/><circle class="twh" cx="7.4" cy="3.7" r="2.3"/></g><g class="sb"><path class="shl" d="M-13 -.5h26l-5 6.5h-16z"/><rect class="sbx" x="-8" y="-6.5" width="5.5" height="6"/><rect class="sbx2" x="-1.8" y="-6.5" width="5.5" height="6"/><path class="scab" d="M5.5 -9h4.2v8.5H5.5z"/></g>';
/* Catmull-Rom → гладка «дорога» через точки */
const roadD=pts=>{if(pts.length<2)return '';let d=`M${pts[0][0]} ${pts[0][1]}`;for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
 d+=`C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0]} ${p2[1]}`}return d};
const seaD=(a,b)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1];return `M${a[0]} ${a[1]}Q${(mx-dy*.18).toFixed(1)} ${(my+dx*.18).toFixed(1)} ${b[0]} ${b[1]}`};
const easeIO=s=>.5-.5*Math.cos(Math.PI*s);
function Fleet(trails,vehs,opt){
 const list=[],rts=[];let raf=0,lt=0,live=true;
 function route(legs,o){const g=mkS('g',{class:'rt'},trails);
  const ps=legs.map(l=>{const base=mkS('path',{d:l.d,class:l.sea?'trs':'trl'},g),mid=l.sea?null:mkS('path',{d:l.d,class:'trm'},g),L=base.getTotalLength();base.style.strokeDasharray=L+' '+(L+2);base.style.strokeDashoffset=L;return {p:base,mid,L,rv:0,sea:!!l.sea}});
  const r={ps,g,o:o||{},total:ps.reduce((a,b)=>a+b.L,0)};rts.push(r);return r}
 function reveal(r,k){let acc=k*r.total;r.ps.forEach(x=>{const v=Math.max(0,Math.min(x.L,acc));acc-=x.L;if(v>x.rv){x.rv=v;x.p.style.strokeDashoffset=(x.L-v).toFixed(1)}})}
 function done(r){reveal(r,1);r.g.classList.add('ok')}
 function reset(){list.splice(0).forEach(it=>it.v.remove());rts.forEach(r=>{r.g.classList.remove('ok');r.ps.forEach(x=>{x.rv=0;x.p.style.strokeDashoffset=x.L})})}
 function run(r,delay){const v=mkS('g',{class:'veh'},vehs);v.innerHTML=VEH;v.style.opacity='0';list.push({r,v,t:-(delay||0),dur:(opt.base||1.1)+r.total/(opt.speed||170)});wake()}
 function place(it){const r=it.r,s=easeIO(Math.max(0,Math.min(1,it.t/it.dur)));let d=s*r.total,i=0;while(i<r.ps.length-1&&d>r.ps[i].L){d-=r.ps[i].L;i++}
  const lg=r.ps[i],p=lg.p,P=p.getPointAtLength(Math.min(d,lg.L)),A=p.getPointAtLength(Math.max(0,d-2.5)),B=p.getPointAtLength(Math.min(lg.L,d+2.5)),sc=opt.sc();
  let a=Math.atan2(B.y-A.y,B.x-A.x)*180/Math.PI;const fl=Math.abs(a)>90;if(fl)a+=180;
  it.v.setAttribute('transform',`translate(${P.x.toFixed(1)} ${P.y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${fl?-sc:sc} ${sc})`);
  if(it.sea!==lg.sea){it.sea=lg.sea;it.v.classList.toggle('sea',lg.sea)}
  reveal(r,s)}
 function tick(now){const dt=Math.min(.05,(now-lt)/1000);lt=now;
  for(let i=list.length-1;i>=0;i--){const it=list[i];it.t+=dt;if(it.t<0)continue;
   it.v.style.opacity=String(it.t<.25?it.t/.25:it.t>it.dur?Math.max(0,1-(it.t-it.dur)/.5):1);place(it);
   if(it.t>=it.dur&&!it.fin){it.fin=1;done(it.r);it.r.o.arrive&&it.r.o.arrive()}
   if(it.t>it.dur+.5){it.v.remove();list.splice(i,1)}}
  raf=(list.length&&live)?requestAnimationFrame(tick):0}
 function wake(){if(!raf&&live&&list.length){lt=performance.now();raf=requestAnimationFrame(tick)}}
 function pause(p){live=!p;if(p){cancelAnimationFrame(raf);raf=0}else wake()}
 return {route,run,reset,done,pause,busy:()=>list.length,rts};
}
const smallScr=()=>matchMedia('(max-width:600px)').matches;
const calmM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* машинки їздять, лише коли карту видно */
function watchVis(el,f){let vis=false;const io=new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;f.pause(!vis||document.hidden)}),{threshold:.05});io.observe(el);document.addEventListener('visibilitychange',()=>f.pause(!vis||document.hidden))}

/* ---------- Україна: глобус наближається, потім машинки роз’їжджаються по містах ---------- */
(function geoMap(){
 const svg=document.getElementById('geosvg'),box=document.getElementById('geo');
 if(!svg||!box||!window.UAMAP)return;
 const M=UAMAP.map,G=UAMAP.globe;
 const LBL=new Set(['Київ','Львів','Одеса','Харків','Запоріжжя','Херсон','Чернігів','Суми','Вінниця','Луцьк','Ужгород','Чернівці','Полтава','Житомир','Черкаси','Миколаїв','Краматорськ','Кропивницький']);
 const T=M.cities.filter(c=>c.n!=='Дніпро');
 const [ox,oy]=M.o;
 const curve=c=>{const dx=c.x-ox,dy=c.y-oy,k=c.x>ox+20?-.16:.16,mx=(ox+c.x)/2-dy*k,my=(oy+c.y)/2+dx*k;return `M${ox} ${oy}Q${mx.toFixed(1)} ${my.toFixed(1)} ${c.x} ${c.y}`};
 const R=G.r,[ux0,uy0,ux1,uy1]=G.ubox,cx=(ux0+ux1)/2,cy=(uy0+uy1)/2;
 const s0=440/(2*R),t0=[(M.w-2*R*s0)/2,(M.h-2*R*s0)/2];
 const s1=(M.w-20)/(ux1-ux0),t1=[10-ux0*s1,10-uy0*s1];
 const home=M.obl.find(o=>/Дніпропетров/.test(o.n));
 svg.innerHTML=`<defs><radialGradient id="gOcean" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#2a63b8"/><stop offset=".7" stop-color="#14408a"/><stop offset="1" stop-color="#0b2a63"/></radialGradient>
 <radialGradient id="gShade" cx="35%" cy="30%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient></defs>
 <g id="gGlobe"><circle class="oc" cx="${R}" cy="${R}" r="${R}"/><path class="gr" d="${G.grat}" vector-effect="non-scaling-stroke"/><path class="ld" d="${G.land}" vector-effect="non-scaling-stroke"/><path class="ua" d="${G.ua}"/><circle cx="${R}" cy="${R}" r="${R}" fill="url(#gShade)"/><circle class="rim" cx="${R}" cy="${R}" r="${R}" vector-effect="non-scaling-stroke"/></g>
 <g id="gMap" opacity="0"><g class="obl">${M.obl.map(o=>`<path d="${o.d}"${o===home?' class="home"':''}><title>${esc(o.n)}</title></path>`).join('')}</g>
 <g class="trails"></g>
 <g class="cts">${T.map(c=>`<g class="ct" opacity="0"><circle class="rg" cx="${c.x}" cy="${c.y}" r="6"/><circle class="cd" cx="${c.x}" cy="${c.y}" r="3.4"/>${LBL.has(c.n)?`<text x="${c.x}" y="${c.n==='Запоріжжя'?c.y+19:c.y-10}" text-anchor="middle">${esc(c.n)}</text>`:`<title>${esc(c.n)}</title>`}</g>`).join('')}</g>
 <g class="vehs"></g>
 <g class="pin" opacity="0"><circle class="pw" cx="${ox}" cy="${oy}" r="7"/><circle class="pw pw2" cx="${ox}" cy="${oy}" r="7"/><circle class="pc" cx="${ox}" cy="${oy}" r="7"/><g class="hl"><rect x="${ox+24}" y="${oy-2}" width="150" height="54" rx="12"/><text class="home-t" x="${ox+36}" y="${oy+15}">Кам’янське</text><text class="home-s" x="${ox+36}" y="${oy+30}">вул. Цементна, 2</text><text class="home-s" x="${ox+36}" y="${oy+44}">вул. Тритузна, 25</text></g></g></g>`;
 const gG=svg.querySelector('#gGlobe'),gM=svg.querySelector('#gMap'),pin=svg.querySelector('.pin'),cts=[...svg.querySelectorAll('.ct')];
 const F=Fleet(svg.querySelector('.trails'),svg.querySelector('.vehs'),{sc:()=>smallScr()?1.55:1.05,speed:150,base:1.2});
 const rts=T.map((c,i)=>F.route([{d:curve(c)}],{arrive:()=>{cts[i].setAttribute('opacity','1');cts[i].classList.remove('pop');void cts[i].getBBox();cts[i].classList.add('pop')}}));
 watchVis(box,F);
 const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
 const setG=e=>{const s=s0*Math.pow(s1/s0,e),px=t0[0]+cx*s0+(t1[0]+cx*s1-t0[0]-cx*s0)*e,py=t0[1]+cy*s0+(t1[1]+cy*s1-t0[1]-cy*s0)*e;
  gG.setAttribute('transform',`translate(${(px-cx*s).toFixed(2)} ${(py-cy*s).toFixed(2)}) scale(${s.toFixed(4)})`)};
 let raf=0,timers=[];
 const clear=()=>{cancelAnimationFrame(raf);timers.forEach(clearTimeout);timers=[]};
 /* після першого рейсу машинки й далі їздять по містах */
 function traffic(){timers.push(setTimeout(function nx(){if(F.busy()<4){F.run(rts[Math.floor(Math.random()*rts.length)])}timers.push(setTimeout(nx,1100+Math.random()*900))},1500))}
 const final=()=>{setG(1);gG.setAttribute('opacity','0');gM.setAttribute('opacity','1');pin.setAttribute('opacity','1');cts.forEach(c=>c.setAttribute('opacity','1'));rts.forEach(F.done)};
 function play(){clear();F.reset();box.classList.add('go');
  if(calmM){final();return}
  setG(0);gG.setAttribute('opacity','1');gM.setAttribute('opacity','0');pin.setAttribute('opacity','0');cts.forEach(c=>c.setAttribute('opacity','0'));
  const ts=performance.now(),HOLD=700,ZOOM=2100;
  const step=()=>{const t=performance.now()-ts;
   if(t<HOLD){raf=requestAnimationFrame(step);return}
   const p=Math.min(1,(t-HOLD)/ZOOM),e=ease(p);setG(e);
   const f=Math.max(0,Math.min(1,(p-.62)/.3));gG.setAttribute('opacity',(1-f).toFixed(3));gM.setAttribute('opacity',f.toFixed(3));
   if(p<1){raf=requestAnimationFrame(step);return}
   pin.setAttribute('opacity','1');
   const ord=rts.map((r,i)=>i).sort((a,b)=>rts[a].total-rts[b].total);
   ord.forEach((i,k)=>F.run(rts[i],.2+k*.16));
   timers.push(setTimeout(traffic,(ord.length*.16+3)*1000))};
  raf=requestAnimationFrame(step)}
 setG(0);
 const ob=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){ob.disconnect();play()}}),{threshold:.35});ob.observe(box);
 document.getElementById('georeplay').addEventListener('click',play);
})();

/* ---------- ЄС: машинки (і пором) у всі 27 країн ---------- */
(function euMap(){
 const st=document.querySelector('.eumap .eu-st'),ov=st&&st.querySelector('.euov');if(!ov)return;
 const N={"KAM":[640,239],"VIN":[562,240],"TER":[526,239],"LVIV":[507,235],"LUB":[487,210],"WAR":[468,193],"BIA":[492,174],"VIL":[513,142],"RIG":[496,101],"TAL":[499,54],"HEL":[499,40],"KRA":[457,234],"WRO":[423,215],"DRE":[384,216],"BER":[381,188],"HAN":[339,188],"AMS":[283,181],"FRA":[322,229],"COL":[303,211],"BRU":[272,208],"LUX":[290,235],"MET":[289,244],"PAR":[241,241],"CHB":[195,216],"DUB":[160,132],"BOR":[187,309],"MAD":[123,382],"LIS":[33,393],"HAM":[344,166],"CPH":[375,129],"MAL":[380,130],"STO":[434,61],"OST":[438,239],"PRA":[391,234],"UZH":[488,260],"KOS":[475,259],"BRA":[423,271],"VIE":[414,270],"BUD":[448,283],"GRZ":[402,291],"LJU":[390,310],"ZAG":[409,315],"VIL2":[381,299],"VEN":[360,320],"BOL":[346,337],"ROM":[359,387],"NAP":[384,408],"POZ":[391,486],"VAL":[385,502],"CHE":[533,262],"SUC":[539,273],"BUC":[544,334],"SOF":[510,371],"THE":[508,410],"ATH":[525,459],"NIC":[682,496]};
 const W='KAM VIN TER LVIV ',WN=W+'LUB WAR ',WD=W+'KRA WRO DRE ',WS=W+'UZH ',WR='KAM VIN CHE SUC BUC ';
 /* [країна, маршрут (~ — пором), підпис: 1 — завжди, 2 — і на телефоні, позиція підпису] */
 const C=[['Польща',WN,2,'t'],['Литва',WN+'BIA VIL',1,'r'],['Латвія',WN+'BIA VIL RIG',1,'r'],['Естонія',WN+'BIA VIL RIG TAL',0,'r'],['Фінляндія',WN+'BIA VIL RIG TAL ~HEL',2,'r'],
  ['Чехія',W+'KRA OST PRA',1,'b'],['Німеччина',WD+'BER',2,'t'],['Данія',WD+'BER HAM CPH',1,'l'],['Швеція',WD+'BER HAM CPH MAL STO',2,'l'],['Нідерланди',WD+'BER HAN AMS',1,'t'],
  ['Бельгія',WD+'FRA COL BRU',0,'l'],['Люксембург',WD+'FRA LUX',0,'r'],['Франція',WD+'FRA MET PAR',2,'b'],['Ірландія',WD+'FRA MET PAR CHB ~DUB',1,'t'],['Іспанія',WD+'FRA MET PAR BOR MAD',2,'b'],['Португалія',WD+'FRA MET PAR BOR MAD LIS',1,'t'],
  ['Словаччина',WS+'KOS BRA',0,'t'],['Австрія',WS+'KOS BRA VIE',1,'l'],['Угорщина',WS+'BUD',1,'b'],['Словенія',WS+'KOS BRA VIE GRZ LJU',0,'l'],['Хорватія',WS+'BUD ZAG',0,'b'],
  ['Італія',WS+'KOS BRA VIE VIL2 VEN BOL ROM',2,'b'],['Мальта',WS+'KOS BRA VIE VIL2 VEN BOL ROM NAP POZ ~VAL',0,'r'],
  ['Румунія',WR,2,'r'],['Болгарія',WR+'SOF',1,'b'],['Греція',WR+'SOF THE ATH',2,'b'],['Кіпр',WR+'SOF THE ATH ~NIC',1,'t']];
 const legsOf=s=>{const tk=s.trim().split(/\s+/),legs=[];let cur=[];tk.forEach((t,i)=>{if(t[0]==='~'){const a=cur[cur.length-1];if(cur.length>1)legs.push({d:roadD(cur)});const b=N[t.slice(1)];legs.push({d:seaD(a,b),sea:1});cur=[b]}else cur.push(N[t])});if(cur.length>1)legs.push({d:roadD(cur)});return legs};
 const end=s=>{const t=s.trim().split(/\s+/).pop();return N[t.replace('~','')]};
 const lp=(p,w)=>w==='t'?[p[0],p[1]-11,'middle']:w==='b'?[p[0],p[1]+21,'middle']:w==='l'?[p[0]-10,p[1]+5,'end']:[p[0]+10,p[1]+5,'start'];
 ov.innerHTML=`<g class="trails"></g><g class="dots">${C.map(([n,r,l,w])=>{const p=end(r),q=lp(p,w);return `<g class="ed lv${l}"><circle class="ec2" cx="${p[0]}" cy="${p[1]}" r="11"/><circle class="ec" cx="${p[0]}" cy="${p[1]}" r="5.5"/><text class="el" x="${q[0]}" y="${q[1]}" text-anchor="${q[2]}">${n}</text><title>${n}</title></g>`}).join('')}</g>
 <text class="el eua" x="590" y="208" text-anchor="middle">Україна</text><g class="vehs"></g><circle class="es2" cx="640" cy="239" r="16"/><circle class="es" cx="640" cy="239" r="8"/><text class="el es3" x="640" y="269" text-anchor="middle">Кам’янське</text>`;
 const ch=st.parentNode.querySelector('.eu-ch');
 if(ch)ch.innerHTML=C.map(([n],i)=>`<button type="button" data-eu="${i}">${n}</button>`).join('')+'<span class="more">усі 27 країн ЄС</span>';
 const hd=st.parentNode.querySelector('.eu-hd span');if(hd)hd.textContent='Відвантажуємо з Кам’янського в усі країни Євросоюзу. Натисніть на країну — побачите маршрут. Умови й вартість порахуємо під ваше замовлення.';
 const cnt=document.createElement('div');cnt.className='eu-cnt';cnt.innerHTML='<b>0</b><span>/27</span><small>країн ЄС</small>';st.appendChild(cnt);
 const rb=document.createElement('button');rb.type='button';rb.className='eu-re';rb.textContent='↻ Ще раз';st.appendChild(rb);
 const dots=[...ov.querySelectorAll('.ed')],chips=ch?[...ch.querySelectorAll('[data-eu]')]:[];let got=new Set();
 const F=Fleet(ov.querySelector('.trails'),ov.querySelector('.vehs'),{sc:()=>smallScr()?1.7:1.05,speed:175,base:1.3});
 const hit=i=>{got.add(i);cnt.querySelector('b').textContent=got.size;dots[i].classList.add('on');dots[i].classList.remove('pop');void dots[i].getBBox();dots[i].classList.add('pop');if(chips[i])chips[i].classList.add('on')};
 const rts=C.map(([n,r],i)=>F.route(legsOf(r),{arrive:()=>hit(i)}));
 watchVis(st,F);
 let timers=[];
 function traffic(){timers.push(setTimeout(function nx(){if(F.busy()<4)F.run(rts[Math.floor(Math.random()*rts.length)]);timers.push(setTimeout(nx,1300+Math.random()*1000))},1500))}
 function play(){timers.forEach(clearTimeout);timers=[];F.reset();got=new Set();cnt.querySelector('b').textContent='0';dots.forEach(d=>d.classList.remove('on','pop'));chips.forEach(c=>c.classList.remove('on'));
  if(calmM){rts.forEach((r,i)=>{F.done(r);hit(i)});return}
  const ord=rts.map((r,i)=>i).sort((a,b)=>rts[a].total-rts[b].total);ord.forEach((i,k)=>F.run(rts[i],k*.28));
  timers.push(setTimeout(traffic,(ord.length*.28+5)*1000))}
 rb.addEventListener('click',play);
 if(ch)ch.addEventListener('click',e=>{const b=e.target.closest('[data-eu]');if(!b)return;const i=+b.dataset.eu;F.run(rts[i]);dots[i].classList.add('sel');setTimeout(()=>dots[i].classList.remove('sel'),2600)});
 const ob=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){ob.disconnect();play()}}),{threshold:.3});ob.observe(st);
})();

/* ===== v8: квіз «Підбір за 30 секунд» — 3–4 питання → товар з прайсу + «У заявку» ===== */
(function quiz(){
 const box=document.getElementById('qz');if(!box)return;
 const idx=(arr,f)=>(arr||[]).findIndex(f);
 const BAGI=sz=>idx(window.BAGS,r=>r[0]===sz), TI=sz=>idx(window.TENTS,r=>r[0]===sz), NI=sz=>idx(window.NETS,r=>r[0]===sz), XI=w=>idx(window.BOX_BAGS,r=>r[0]===w), CI=c=>idx(window.COLOR_BAGS,r=>r[1]===c);
 const R={
  b55:{k:'bag',i:()=>BAGI('55×105'),why:'Класика для 50 кг зерна, цукру, борошна й кормів. Щільний, з запасом під зшивання.'},
  b90:{k:'bag',i:()=>BAGI('55×90'),why:'Для цементу, сумішей і піску по 25–40 кг. Не розлізеться на палеті.'},
  b75:{k:'bag',i:()=>BAGI('50×75'),why:'Для 25 кг: крупи, цукор, корм. Зручно нести одній людині.'},
  x10:{k:'box',i:()=>XI('10 кг з ручкою'),why:'Коробчатий мішок стоїть рівно на полиці, з ручкою зручно нести. Під борошно, цукор, крупи.'},
  x25:{k:'box',i:()=>XI('25 кг'),why:'Рівне дно, мішок стоїть як коробка й гарно виглядає на палеті.'},
  n20:{k:'net',i:()=>NI('40×60'),why:'Сітка на 20 кг картоплі чи цибулі, зі шнурівкою. Є в наявності.'},
  n25:{k:'net',i:()=>NI('42×63'),why:'Сітка на 25 кг, зі шнурівкою. Є в наявності.'},
  n30:{k:'net',i:()=>NI('45×75'),why:'Сітка на 30 кг, червона, зі шнурівкою. Є в наявності.'},
  t1:{k:'tent',i:()=>TI('6×8'),why:'Накрити причіп, дрова чи невеликий вантаж. Тент має звисати з боків хоча б на 1 м.'},
  t2:{k:'tent',i:()=>TI('8×12'),why:'Накрити техніку, тюки сіна або вантаж на фурі.'},
  t3:{k:'tent',i:()=>TI('10×15'),why:'Великий щільний синій тент 180 г/м² для бурта, ангару чи будмайданчика.'},
  ck:{k:'color',i:()=>CI('койот'),why:'Кольоровий мішок койот 55×105, щільний. Під зерно, корм і для військових потреб.'},
  cb:{k:'color',i:()=>CI('чорний'),why:'Чорний щільний мішок 60×105. Не просвічується, міцний.'},
  bbg:{bb:'Пшениця, зерно',why:'Для зерна: фартух зверху, щоб швидко засипати, і нижній клапан, щоб висипати без розрізання.'},
  bbs:{bb:'Пісок',why:'Для піску й щебеню: відкритий верх і глухе дно, міцна тканина.'},
  bbf:{bb:'Комбікорм',why:'Для комбікорму й пелет: фартух і нижній клапан, щоб відвантажувати порціями.'},
  bbv:{bb:'Дрова, овочі',why:'Для дров, овочів і об’ємних вантажів: відкритий верх, глухе дно.'},
  other:{other:true}
 };
 const Q={
  start:{q:'Що будете пакувати?',o:[['🌾','Зерно, борошно, крупи','g'],['🧱','Пісок, цемент, будсуміші','s'],['🥔','Овочі: картопля, цибуля','v'],['🐄','Комбікорм, пелети, добрива','f'],['🛡️','Накрити вантаж чи техніку','t'],['🎨','Потрібен кольоровий мішок','c'],['❓','Щось інше','R:other']]},
  g:{q:'Скільки в одній упаковці?',o:[['📦','До 10 кг','R:x10','фасування на полицю'],['🛍️','25 кг','R:b75'],['💪','50 кг','R:b55'],['🏗️','500–1 500 кг','R:bbg','біг-бег']]},
  s:{q:'Скільки в одній упаковці?',o:[['💪','25–40 кг','R:b90'],['🏗️','До 1 тонни','R:bbs','біг-бег']]},
  v:{q:'Скільки в одній сітці?',o:[['🥔','20 кг','R:n20'],['🥔','25 кг','R:n25'],['🧅','30 кг','R:n30'],['🏗️','Великий об’єм','R:bbv','біг-бег для овочів і дров']]},
  f:{q:'Скільки в одній упаковці?',o:[['🛍️','25 кг','R:x25','коробчатий'],['💪','40–50 кг','R:b55'],['🏗️','500–1 000 кг','R:bbf','біг-бег']]},
  t:{q:'Що накриваєте?',o:[['🚚','Причіп, дрова, невеликий вантаж','R:t1','до 6×8 м'],['🚜','Техніку, сіно, фуру','R:t2','8×12 м'],['🏭','Бурт, ангар, майданчик','R:t3','від 10×15 м']]},
  c:{q:'Який колір потрібен?',o:[['🟫','Койот (пісочний)','R:ck'],['⬛','Чорний','R:cb']]},
  vol:{q:'Який обсяг?',o:[['1️⃣','Разово','once'],['🔁','Постійно, щомісяця','regular'],['🎁','Велика партія','big','від 500 біг-бегів або 4 000 мішків']]},
  logo:{q:'Потрібен ваш логотип на упаковці?',o:[['✅','Так, з логотипом','yes'],['➖','Ні, без логотипа','no']]}
 };
 let path=[],ans={};
 const steps=r=>r.other?1:(r.k==='tent'||r.k==='net'?3:4);
 function prod(r){
  if(r.bb){const rc=recOf(r.bb);const i=rc?BB.findIndex(x=>x.size===rc.size&&x.top===rc.top&&x.bottom===rc.bottom):-1;
   if(i>=0)return {item:ADD.bb(i),ready:true};
   return {item:{ph:rc?'bb-'+rc.top+'-'+rc.bottom:'bb-skirt-spout',ico:'bigbag',t:'Біг-бег '+(rc?rc.size:''),d:rc?`верх: ${TOPS[rc.top].n.toLowerCase()} · низ: ${BOTS[rc.bottom].n.toLowerCase()} · під: ${r.bb.toLowerCase()} · індивідуальний пошив`:'',unit:null,ind:true,qty:50,u:'шт',vol:'bigbag'},ready:false}}
  const i=r.i();if(i<0)return null;return {item:ADD[r.k](i),ready:true}}
 function draw(){
  const cur=path[path.length-1]||'start';
  if(cur.startsWith('R:'))return result(cur.slice(2));
  const q=Q[cur],n=path.length+1,tot=ans.res?steps(R[ans.res]):4;
  box.innerHTML=`<div class="qz-top"><span>Питання ${Math.min(n,tot)} з ${tot}</span><span class="qz-bar" style="--p:${Math.round((n-1)/tot*100)}%"><i></i></span></div>
   <h3>${q.q}</h3><div class="qz-opts">${q.o.map(([i,t,go,sm],j)=>`<button type="button" data-go="${go}" style="animation-delay:${j*40}ms"><i aria-hidden="true">${i}</i><span>${t}${sm?`<small>${sm}</small>`:''}</span></button>`).join('')}</div>
   ${path.length?'<button type="button" class="qz-back" data-back>← Назад</button>':''}`;
 }
 function result(key){
  const r=R[key];
  if(r.other){box.innerHTML=`<div class="qz-res"><div class="ph">${phImg('bb-skirt-spout','Біг-бег')}</div><div><h3>Підберемо індивідуально</h3><p>Напишіть у заявці, що і скільки пакуєте. Менеджер передзвонить і запропонує варіант з ціною.</p>
    <div class="qz-btns"><a class="btn b1" href="#contact">Залишити заявку</a><button type="button" class="btn b2" data-restart>Пройти ще раз</button></div></div></div>`;return}
  const pr=prod(r);if(!pr){box.innerHTML='<p>Товар не знайдено в прайсі. Залиште заявку, і ми підберемо.</p>';return}
  const it=pr.item,notes=[];
  if(ans.vol==='big')notes.push('Для великої партії ціна окрема: дивіться картку <a href="#bigorder">«Велике замовлення»</a>.');
  if(ans.vol==='regular')notes.push('Для постійних поставок домовимося про графік і резерв на складі.');
  if(ans.logo==='yes'){notes.push('Логотип друкуємо окремо, вигідно від 4 000 шт. Кліше й друк — індивідуальний прорахунок.');it.d+=' · з логотипом'}
  box.innerHTML=`<div class="qz-top"><span>Готово</span><span class="qz-bar" style="--p:100%"><i></i></span></div>
   <div class="qz-res"><div class="ph">${phImg(it.ph,it.t)}</div><div>
   <small style="font-weight:800;color:var(--green);letter-spacing:.04em;text-transform:uppercase;font-size:12px">Вам підійде</small>
   <h3>${esc(it.t)}</h3><p>${esc(r.why)}</p>
   <div class="qz-pr">${pr.ready&&it.unit?`<b class="pp">${money(it.unit)} грн</b><small>за 1 шт, з ПДВ</small>`:'<b class="pp sm">Індивідуальний прорахунок</b>'}</div>
   ${notes.map(x=>`<p>${x}</p>`).join('')}
   <div class="qz-btns"><button type="button" class="btn b1" data-qadd>+ У заявку</button>${r.bb?'<button type="button" class="btn b2" data-qcfg>Налаштувати біг-бег</button>':`<button type="button" class="btn b2" data-qtab="${r.k}">Усі розміри</button>`}</div>
   </div></div>
   <div class="qz-alt">Не те? <button type="button" data-restart>Пройти ще раз</button></div>`;
  box._it=it;box._r=r;
  if(!calm&&box.animate)box.animate([{transform:'scale(.98)'},{transform:'none'}],{duration:350,easing:'ease-out'});
 }
 function applyBB(p){const rc=recOf(p);if(!rc)return;st.prod=p;st.size=rc.size;st.top=rc.top;st.bottom=rc.bottom;autoFabric();if(ans.logo==='yes')st.logo=true;renderCfg()}
 box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.back!==undefined){const last=path.pop();if(last==='vol')delete ans.vol;if(last==='logo')delete ans.logo;if(last&&last.startsWith('R:'))delete ans.res;draw();return}
  if(b.dataset.restart!==undefined){path=[];ans={};draw();box.scrollIntoView&&box.scrollIntoView({behavior:calm?'auto':'smooth',block:'center'});return}
  if(b.dataset.qadd!==undefined){const r=box._r;if(r.bb)applyBB(r.bb);addItem({...box._it},false,b);return}
  if(b.dataset.qcfg!==undefined){applyBB(box._r.bb);document.getElementById('config').scrollIntoView({behavior:calm?'auto':'smooth'});return}
  if(b.dataset.qtab){tab=b.dataset.qtab;renderPrice();document.getElementById('price').scrollIntoView({behavior:calm?'auto':'smooth'});return}
  const go=b.dataset.go;if(!go)return;const cur=path[path.length-1]||'start';
  if(go.startsWith('R:')){ans.res=go.slice(2);const r=R[ans.res];path.push(r.other?go:'vol');draw();return}
  if(cur==='vol'){ans.vol=go;const r=R[ans.res];path.push(r.k==='tent'||r.k==='net'?'R:'+ans.res:'logo');draw();return}
  if(cur==='logo'){ans.logo=go;path.push('R:'+ans.res);draw();return}
  path.push(go);draw()});
 draw();
})();
/* доступ до форми для помічника (helper.js) */
window.__opForm=()=>form;function xsell(){const K={};let bq=0;cart.forEach(c=>{K[c.ico]=1;if(c.ico==='bigbag')bq+=(+String(c.qty).replace(/\D/g,'')||0)});const T=window.TENTS||[],o=[];const row=(ph,h,t,k,pr,more)=>`<div class="xs"><div class="xs-ph">${phImg(ph,h)}</div><div class="xs-tx"><b>${h}</b><span>${t}</span>${pr?`<em>${pr}</em>`:''}</div><div class="xs-bt">${k.startsWith('#')?`<a class="xs-add" href="${k}" data-close>Зібрати</a>`:`<button type="button" class="xs-add" data-xadd="${k}">+ Додати</button>`}${more||''}</div></div>`; if((K.bigbag||K.sack||K.box)&&!K.tent&&T.length){const i=Math.min(T.length-1,K.bigbag?(bq>100?4:bq>50?3:2):1),r=T[i];o.push(row('tent-'+slugOf(r[0]),'Накрийте вантаж тентом','Захистить від дощу й сонця.','tent:'+i,'Тент '+r[0]+' м · '+money(r[4])+' грн','<a class="xs-more" href="#price" data-close data-xtab="tent">Інший розмір</a>'))} if(K.net&&!K.sack&&!K.box&&(window.BAGS||[]).length){const B=window.BAGS,i=Math.max(0,B.findIndex(r=>r[0]==='55×105')),r=B[i],[w,h]=dims(r[0]);o.push(row(bagSlot(w,h),'Мішки для зберігання','Поліпропіленові, білі. Під ваш розмір.','bag:'+i,'Мішок '+r[0]+' см · '+money(r[2])+' грн','<a class="xs-more" href="#price" data-close data-xtab="sacks">Інший розмір</a>'))} if(K.tent&&!K.bigbag)o.push(row('bb-skirt-spout','Біг-беги для сипучого','Зберіть свій у конфігураторі.','#config','')); return o.length?`<div class="xsell"><p class="xs-h">Часто беруть разом</p>${o.slice(0,2).join('')}</div>`:''} document.addEventListener('click',e=>{const a=e.target.closest('[data-xadd]');if(a){const [k,i]=a.dataset.xadd.split(':');if(ADD[k])addItem(ADD[k](+i),false,a);return}const t=e.target.closest('[data-xtab]');if(t){tab=t.dataset.xtab;try{renderPrice()}catch(_){}}}); document.head.insertAdjacentHTML('beforeend','<style>.empty .ebt{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:14px}.empty .ebt .btn{margin:0}.xsell{margin:14px 0 4px;padding:12px;border-radius:16px;background:linear-gradient(135deg,#eef6f0,#f6f9fc);border:1px solid #d7e6dc}.xs-h{margin:0 0 8px;font-weight:700;font-size:.92rem;color:#1f6b43}.xs{display:grid;grid-template-columns:56px 1fr auto;gap:10px;align-items:center;padding:8px 0;animation:xsin .45s ease both}.xs+.xs{border-top:1px dashed #cfe0d5}.xs-ph{width:56px;height:56px;border-radius:12px;overflow:hidden;background:#fff}.xs-ph img{width:100%;height:100%;object-fit:cover}.xs-tx b{display:block;font-size:.92rem}.xs-tx span{display:block;font-size:.8rem;color:var(--mut,#667)}.xs-tx em{display:block;font-style:normal;font-size:.8rem;font-weight:600;margin-top:2px}.xs-bt{display:flex;flex-direction:column;align-items:flex-end;gap:4px}.xs-add{border:0;border-radius:999px;padding:8px 12px;background:#1f8f4e;color:#fff;font-weight:700;font-size:.82rem;cursor:pointer;text-decoration:none;white-space:nowrap}.xs-more{font-size:.75rem;color:#1f6b43}@keyframes xsin{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.xs{animation:none}}</style>');
window.__opCfg=()=>({size:isOther()?(st.own||'90×90×170'):st.size,top:st.top,bottom:st.bottom,loops:st.loops});
}
