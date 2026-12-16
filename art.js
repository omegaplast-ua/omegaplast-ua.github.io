/* Омега Пласт — малюнки товарів у коді (SVG). Без фото: кожна картка малює свій товар
   у своєму розмірі й кольорі. Розміри й кольори беруться з prices.js. */
(function(){
let N=0;
const uid=()=>'a'+(++N);
const lum=h=>{const m=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(h||'');if(!m)return 255;return parseInt(m[1],16)*.3+parseInt(m[2],16)*.59+parseInt(m[3],16)*.11};
const mix=(h,t,k)=>{const a=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(h),b=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(t);if(!a||!b)return h;
 return '#'+[1,2,3].map(i=>Math.round(parseInt(a[i],16)*(1-k)+parseInt(b[i],16)*k).toString(16).padStart(2,'0')).join('')};
const f=n=>Math.round(n*10)/10;
const VW=240,VH=200,FLOOR=184;
const wrap=(id,defs,body,label)=>`<svg class="pa" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${label}"><defs>${defs}</defs>
<ellipse cx="120" cy="${FLOOR+2}" rx="92" ry="9" fill="url(#${id}fl)"/>${body}</svg>`;
const floorDef=id=>`<radialGradient id="${id}fl"><stop offset="0" stop-color="#0f2a5c" stop-opacity=".22"/><stop offset="1" stop-color="#0f2a5c" stop-opacity="0"/></radialGradient>`;
const weave=(id,dk)=>`<pattern id="${id}wv" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 1h4M1 0v4" stroke="${dk?'#fff':'#0f2a5c'}" stroke-opacity="${dk?.07:.07}" stroke-width=".8"/></pattern>`;
const shade=(id,hex)=>{const dk=lum(hex)<120;return `<linearGradient id="${id}sh" x1="0" x2="1"><stop offset="0" stop-color="${mix(hex,'#ffffff',dk?.12:.0)}"/><stop offset=".45" stop-color="${hex}"/><stop offset="1" stop-color="${mix(hex,'#0f2a5c',dk?.25:.16)}"/></linearGradient>`};

/* Мішок: один, стоїть, трохи наповнений. w,h у см → пропорції справжні */
function sack(w,h,hex='#ffffff',o={}){
 const id=uid(),dk=lum(hex)<120;
 const H=Math.min(166,Math.max(62,62+(h-45)*.62)),W=Math.min(130,H*w/h);
 const cx=120,y1=FLOOR-2,y0=y1-H,x0=cx-W/2,x1=cx+W/2,b=Math.max(3,W*.07);
 const body=`M${f(x0+2)} ${f(y0+8)} C${f(x0-b*.4)} ${f(y0+H*.35)} ${f(x0-b)} ${f(y0+H*.7)} ${f(x0+1)} ${f(y1-3)} Q${cx} ${f(y1+5)} ${f(x1-1)} ${f(y1-3)} C${f(x1+b)} ${f(y0+H*.7)} ${f(x1+b*.4)} ${f(y0+H*.35)} ${f(x1-2)} ${f(y0+8)}Z`;
 const hem=`M${f(x0+1)} ${f(y0)} L${f(x1-1)} ${f(y0)} L${f(x1-2)} ${f(y0+9)} Q${cx} ${f(y0+12)} ${f(x0+2)} ${f(y0+9)}Z`;
 const sk=dk?'#0d0f12':mix(hex,'#0f2a5c',.35),st=dk?'rgba(255,255,255,.28)':'rgba(15,42,92,.3)';
 let s=`<path d="${body}" fill="url(#${id}sh)" stroke="${sk}" stroke-width="1.1"/><path d="${body}" fill="url(#${id}wv)"/>
 <path d="${hem}" fill="${mix(hex,'#ffffff',dk?.06:.0)}" stroke="${sk}" stroke-width="1.1"/><path d="${hem}" fill="url(#${id}wv)"/>
 <path d="M${f(x0+4)} ${f(y0+6)} Q${cx} ${f(y0+8.5)} ${f(x1-4)} ${f(y0+6)}" stroke="${st}" stroke-width="1" stroke-dasharray="2.4 1.8" fill="none"/>
 <path d="M${f(x0+5)} ${f(y1-7)} Q${cx} ${f(y1-1)} ${f(x1-5)} ${f(y1-7)}" stroke="${st}" stroke-width="1" stroke-dasharray="2.4 1.8" fill="none"/>
 <path d="M${f(x0+W*.22)} ${f(y0+16)} q${f(W*.06)} ${f(H*.35)} -${f(W*.02)} ${f(H*.7)}" stroke="${dk?'rgba(255,255,255,.1)':lum(hex)>235?'rgba(255,255,255,.95)':'rgba(255,255,255,.3)'}" stroke-width="${f(Math.max(3,W*.08))}" fill="none" stroke-linecap="round"/>
 <path d="M${f(x1-W*.2)} ${f(y0+22)} q-${f(W*.05)} ${f(H*.3)} ${f(W*.03)} ${f(H*.6)}" stroke="${dk?'rgba(0,0,0,.25)':'rgba(15,42,92,.08)'}" stroke-width="${f(Math.max(2,W*.05))}" fill="none" stroke-linecap="round"/>
 <path d="M${f(x0+W*.3)} ${f(y0+H*.45)} q${f(W*.2)} -6 ${f(W*.42)} 3" stroke="${dk?'rgba(255,255,255,.08)':'rgba(15,42,92,.07)'}" stroke-width="1.4" fill="none"/>`;
 s+=`<path d="M${f(x0+1)} ${f(y1-3)} l-4 4 l7 -1Z M${f(x1-1)} ${f(y1-3)} l4 4 l-7 -1Z" fill="${mix(hex,'#0f2a5c',dk?.1:.12)}" stroke="${sk}" stroke-width=".8"/><path d="M${f(x0+3)} ${f(y0+1.5)} H${f(x1-3)}" stroke="${dk?'#000':'rgba(15,42,92,.35)'}" stroke-width="2"/>`;
 if(o.logo){const lw=W*.62,lh=Math.min(34,H*.22),ly=y0+H*.42;
  s+=`<rect x="${f(cx-lw/2)}" y="${f(ly)}" width="${f(lw)}" height="${f(lh)}" rx="6" fill="rgba(79,224,143,.1)" stroke="#1f8f4e" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="${cx}" y="${f(ly+lh/2+3.5)}" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="${f(Math.min(10,lw/7))}" fill="#1f8f4e">ВАШ ЛОГО</text>`}
 return wrap(id,floorDef(id)+weave(id,dk)+shade(id,hex),s,o.label||`Мішок ${w}×${h} см`);
}

/* Коробчастий ламінований мішок: рівне дно (підошва), глянець, ручка за потреби */
function box(w,h,g=9,handle=false,o={}){
 const id=uid(),H=Math.min(150,Math.max(80,48+h*1.45)),W=H*w/h,D=Math.max(14,g*2.6),cx=112;
 const x0=cx-W/2,x1=cx+W/2,y1=FLOOR-2,y0=y1-H,dx=D*.8,dy=D*.45;
 let s=`<path d="M${f(x1)} ${f(y0)} L${f(x1+dx)} ${f(y0-dy)} L${f(x1+dx)} ${f(y1-dy)} L${f(x1)} ${f(y1)}Z" fill="url(#${id}sd)" stroke="#8ea1b6" stroke-width="1"/>
 <path d="M${f(x0)} ${f(y0)} L${f(x0+dx)} ${f(y0-dy)} L${f(x1+dx)} ${f(y0-dy)} L${f(x1)} ${f(y0)}Z" fill="#e4ebf1" stroke="#8ea1b6" stroke-width="1"/>
 <path d="M${f(x0+dx*.5)} ${f(y0-dy*.5)} L${f(x1+dx*.5)} ${f(y0-dy*.5)}" stroke="#b9c7d5" stroke-width="1.2"/>
 <rect x="${f(x0)}" y="${f(y0)}" width="${f(W)}" height="${f(H)}" fill="url(#${id}fr)" stroke="#8ea1b6" stroke-width="1"/>
 <rect x="${f(x0)}" y="${f(y0)}" width="${f(W)}" height="${f(H)}" fill="url(#${id}wv)"/>
 <path d="M${f(x0+W*.12)} ${f(y0+2)} L${f(x0+W*.42)} ${f(y0+2)} L${f(x0+W*.2)} ${f(y1-2)} L${f(x0+2)} ${f(y1-2)} L${f(x0+2)} ${f(y0+H*.5)}Z" fill="#fff" opacity=".55"/>
 <path d="M${f(x0+W*.58)} ${f(y0+2)} L${f(x0+W*.66)} ${f(y0+2)} L${f(x0+W*.44)} ${f(y1-2)} L${f(x0+W*.36)} ${f(y1-2)}Z" fill="#fff" opacity=".35"/>
 <path d="M${f(x0)} ${f(y1-g*1.3)} H${f(x1)}" stroke="#b9c7d5" stroke-width="1" stroke-dasharray="3 2"/>
 <path d="M${f(x0+3)} ${f(y0+6)} H${f(x1-3)}" stroke="rgba(15,42,92,.25)" stroke-width="1" stroke-dasharray="2.4 1.8"/>`;
 if(handle){const hw=Math.min(28,W*.36);s+=`<rect x="${f(cx-hw/2)}" y="${f(y0+12)}" width="${f(hw)}" height="9" rx="4.5" fill="#cfe3d8" stroke="#8ea1b6"/><path d="M${f(cx-hw/2+3)} ${f(y0+14)} h${f(hw-6)}" stroke="rgba(15,42,92,.25)" stroke-width="1.6" stroke-linecap="round"/>`}
 const defs=floorDef(id)+weave(id,false)+`<linearGradient id="${id}fr" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f3f7fa"/><stop offset="1" stop-color="#dfe7ee"/></linearGradient><linearGradient id="${id}sd" x1="0" x2="1"><stop offset="0" stop-color="#d5dee7"/><stop offset="1" stop-color="#bfccd8"/></linearGradient>`;
 return wrap(id,defs,s,o.label||`Коробчастий мішок ${w}×${h} см`);
}

/* Сітка: мішок-сітка з цибулею, шнурівка зверху, колір сітки — свій */
function net(w,h,hex='#d63a32',o={}){
 const id=uid(),H=Math.min(160,Math.max(96,40+h*1.6)),W=H*w/h*1.05,cx=120,y1=FLOOR-2,y0=y1-H,x0=cx-W/2,x1=cx+W/2;
 const neck=y0+H*.16,body=`M${f(cx-8)} ${f(y0+4)} C${f(cx-12)} ${f(neck)} ${f(x0-6)} ${f(neck+8)} ${f(x0)} ${f(y0+H*.55)} C${f(x0+2)} ${f(y1-8)} ${f(x0+10)} ${f(y1+2)} ${cx} ${f(y1+2)} C${f(x1-10)} ${f(y1+2)} ${f(x1-2)} ${f(y1-8)} ${f(x1)} ${f(y0+H*.55)} C${f(x1+6)} ${f(neck+8)} ${f(cx+12)} ${f(neck)} ${f(cx+8)} ${f(y0+4)}Z`;
 let on='';const r=Math.max(9,W*.16);let k=0;
 for(let yy=y1-r;yy>neck+r*.6;yy-=r*1.45){const half=(yy>y0+H*.4?W/2-r*.6:W/2*((yy-neck)/(H*.4))-r*.3);for(let xx=cx-half+(k%2?r*.7:0);xx<=cx+half+1;xx+=r*1.5){on+=`<g transform="translate(${f(xx)} ${f(yy)})"><ellipse rx="${f(r*.95)}" ry="${f(r*.82)}" fill="url(#${id}on)"/><path d="M${f(-r*.3)} ${f(-r*.6)} q${f(r*.25)} ${f(r*.6)} 0 ${f(r*1.3)}" stroke="#b9772a" stroke-opacity=".45" stroke-width="1" fill="none"/><ellipse cx="${f(-r*.35)}" cy="${f(-r*.3)}" rx="${f(r*.22)}" ry="${f(r*.14)}" fill="#fff" opacity=".55"/></g>`}k++}
 const s=`<clipPath id="${id}cp"><path d="${body}"/></clipPath>
 <path d="${body}" fill="#f3e6cf"/><g clip-path="url(#${id}cp)">${on}<rect x="0" y="0" width="${VW}" height="${VH}" fill="url(#${id}ms)"/></g>
 <path d="${body}" fill="none" stroke="${hex}" stroke-width="2.2"/>
 <path d="M${f(cx-12)} ${f(y0+10)} q12 6 24 0" stroke="#f4f6f8" stroke-width="3.2" fill="none" stroke-linecap="round"/>
 <path d="M${f(cx+11)} ${f(y0+10)} q10 -2 14 -12 M${f(cx+11)} ${f(y0+10)} q12 6 10 18" stroke="#f4f6f8" stroke-width="2.6" fill="none" stroke-linecap="round"/>
 <path d="M${f(cx+11)} ${f(y0+10)} q10 -2 14 -12 M${f(cx+11)} ${f(y0+10)} q12 6 10 18" stroke="rgba(15,42,92,.25)" stroke-width=".8" fill="none"/>`;
 const defs=floorDef(id)+`<radialGradient id="${id}on" cx=".35" cy=".35"><stop offset="0" stop-color="#f6cf7c"/><stop offset=".7" stop-color="#d99a3c"/><stop offset="1" stop-color="#a8651f"/></radialGradient>
 <pattern id="${id}ms" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0h9M0 0v9" stroke="${hex}" stroke-width="1.7"/></pattern>`;
 return wrap(id,defs,s,o.label||`Сітка ${w}×${h} см`);
}

/* Тент: складений стосом, люверси по краю, колір або смуги. Чим більший тент — тим товщий стос */
function tent(w,h,hex='#3f5f34',striped=false,o={}){
 const id=uid(),area=w*h,layers=Math.max(4,Math.min(9,Math.round(3+area/40))),lh=Math.max(6,Math.min(7.5,4+area/60));
 const W=Math.min(150,96+Math.sqrt(area)*3),D=W*.42,cx=112,yb=FLOOR-4,x0=cx-W/2,x1=cx+W/2,top=yb-layers*lh;
 const face=striped?`url(#${id}str)`:`url(#${id}tg)`,dk=striped?'#1d4f86':mix(hex,'#000000',.35);
 let s='';
 for(let i=0;i<layers;i++){const y=yb-i*lh,wv=(i%2?1.6:-1.2);
  s+=`<path d="M${f(x0)} ${f(y)} q${f(W/4)} ${wv} ${f(W/2)} 0 t${f(W/2)} 0 l${f(D*.55)} -${f(D*.5)} v-${f(lh)} l-${f(D*.55)} ${f(D*.5)} q-${f(W/4)} ${-wv} -${f(W/2)} 0 t-${f(W/2)} 0Z" fill="${dk}" stroke="rgba(0,0,0,.18)" stroke-width=".6"/>
  <path d="M${f(x0)} ${f(y-lh)} q${f(W/4)} ${wv} ${f(W/2)} 0 t${f(W/2)} 0 v${f(lh)} q-${f(W/4)} ${-wv} -${f(W/2)} 0 t-${f(W/2)} 0Z" fill="${face}" stroke="rgba(0,0,0,.2)" stroke-width=".6"/>`}
 s+=`<path d="M${f(x0)} ${f(top)} L${f(x0+D*.55)} ${f(top-D*.5)} L${f(x1+D*.55)} ${f(top-D*.5)} L${f(x1)} ${f(top)}Z" fill="${face}" stroke="rgba(0,0,0,.22)" stroke-width=".8"/>
 <path d="M${f(x0)} ${f(top)} L${f(x0+D*.55)} ${f(top-D*.5)} L${f(x1+D*.55)} ${f(top-D*.5)} L${f(x1)} ${f(top)}Z" fill="url(#${id}gl)"/>`;
 // відкинутий кут з люверсом
 const cxk=x1-W*.18,cy=top-D*.12;
 s+=`<path d="M${f(cxk-18)} ${f(top-1)} L${f(x1+4)} ${f(top-1)} L${f(x1+D*.3)} ${f(top-D*.32)} Q${f(cxk+4)} ${f(top-D*.55)} ${f(cxk-18)} ${f(top-1)}Z" fill="${striped?'#e9eef3':mix(hex,'#ffffff',.18)}" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>
 <circle cx="${f(cxk+8)}" cy="${f(cy)}" r="4.2" fill="#d9dee4" stroke="#6b7785" stroke-width="1.4"/><circle cx="${f(cxk+8)}" cy="${f(cy)}" r="1.9" fill="#2a2f36"/>`;
 for(let i=0;i<5;i++){const x=x0+W*(.1+i*.2);s+=`<circle cx="${f(x)}" cy="${f(yb-lh/2)}" r="2" fill="#d9dee4" stroke="#6b7785" stroke-width=".9"/>`}
 const defs=floorDef(id)+`<linearGradient id="${id}tg" x1="0" x2="1"><stop offset="0" stop-color="${mix(hex,'#ffffff',.12)}"/><stop offset="1" stop-color="${mix(hex,'#000000',.15)}"/></linearGradient>
 <pattern id="${id}str" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><rect width="14" height="14" fill="#2f6fb5"/><rect width="7" height="14" fill="#f3f6f9"/></pattern>
 <linearGradient id="${id}gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>`;
 return wrap(id,defs,s,o.label||`Тент ${w}×${h} м`);
}
window.ART={sack,box,net,tent,mix,lum};
})();
