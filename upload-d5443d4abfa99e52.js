/* Біг-бег у 3D: обертання на 360° і анімація засипки.
   Порівнює стропи на 2/3 і стропи до дна. Без бібліотек, звичайний canvas.
   Вантажиться тільки після натискання кнопки «3D», тому не гальмує сторінку. */
(function(){
'use strict';
var PI=Math.PI,TAU=PI*2;
var TOPN={open:'Відкритий верх',spout:'Верхній клапан',skirt:'Юбка-фартух'},BOTN={flat:'Глухе дно',spout:'Нижній клапан'};
function sgn(x){return x<0?-1:1}
function sq(c,n){return sgn(c)*Math.pow(Math.abs(c),2/n)}
function cl(x,a,b){return x<a?a:x>b?b:x}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
function dims(s){var m=String(s||'').match(/\d+/g)||[90,90,160];return [+m[0]||90,+m[1]||90,+m[2]||160]}

/* ---------- геометрія ---------- */
var NU=28,NV=18;
function model(o,fill,mass){
 var d=dims(o.size),W=d[0]/200,D=d[1]/200,H=d[2]/100,full=o.loops==='full';
 var strapEnd=full?0:1/3, held=full?1:0;
 var sag=(full?0.015:0.11)*H*mass;           // наскільки низ провисає вниз
 function cov(v){return cl((fill-v)*5+.15,0,1)*cl(fill*3,0,1)} // чи є продукт на цій висоті
 function ring(v,inner){
  var c=cov(v),u=v<strapEnd?(strapEnd-v)/strapEnd:0;
  var n=6.5-1.6*c, s=0.9+0.13*c;
  if(!full&&u>0){var k=Math.sin(cl(u,0,1)*PI*0.8)*c*mass;n-=3.4*k;s+=0.16*k}
  if(n<2.1)n=2.1;
  var y=v*H; if(!full)y-=sag*Math.pow(u,1.4); else y-=sag*(1-v);
  var pts=[];
  for(var i=0;i<NU;i++){
   var a=i/NU*TAU+PI/4, wr=1+(1-c)*0.035*Math.sin(a*6+v*11);
   var r=(inner?0.965:1)*s*wr;
   pts.push([sq(Math.cos(a),n)*W*r,y,sq(Math.sin(a),n)*D*r]);
  }
  return pts;
 }
 var bag=[],cnt=[];
 for(var j=0;j<=NV;j++){var v=j/NV;bag.push(ring(v,false));}
 var fl=Math.max(fill,0.001),cn=Math.max(2,Math.ceil(NV*fl));
 for(j=0;j<=cn;j++)cnt.push(ring(j/cn*fl,true));
 var bottomY=bag[0][0][1]-(full?0.03:0.1)*H*mass-0.01;
 return {W:W,D:D,H:H,bag:bag,cnt:cnt,bottomY:bottomY,strapEnd:strapEnd,full:full};
}

/* ---------- сцена ---------- */
function Scene(cv,o){
 this.cv=cv;this.ctx=cv.getContext('2d');this.o=o;this.yaw=-0.6;this.pitch=0.32;this.fill=0;this.t=0;this.parts=[];
}
Scene.prototype.size=function(){
 var r=this.cv.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
 this.cv.width=Math.max(1,r.width*dpr|0);this.cv.height=Math.max(1,r.height*dpr|0);this.dpr=dpr;
};
Scene.prototype.draw=function(){
 var c=this.ctx,w=this.cv.width,h=this.cv.height,o=this.o,self=this;
 var fill=ease(cl(this.fill,0,1)),lift=this.pallet?ease(cl(this.lift,0,1)):1,mass=fill*lift;
 var m=model(o,fill,mass);
 var cy=Math.cos(this.yaw),sy=Math.sin(this.yaw),cp=Math.cos(this.pitch),sp=Math.sin(this.pitch);
 var lyo=this.pallet?lift*0.3*m.H:0,midY=m.H*(this.pallet?0.72:0.62),sc=h/(m.H*(this.pallet?2.45:2.05)),cx=w/2,cyy=h*0.5;
 function P(p,fixed){ // світ → екран
  var x=p[0]*cy-p[2]*sy, z=p[0]*sy+p[2]*cy, y=p[1]+(fixed?0:lyo)-midY;
  var y2=y*cp-z*sp, z2=y*sp+z*cp;
  var f=6/(6+z2);
  return [cx+x*sc*f, cyy-y2*sc*f, z2];
 }
 var L=[-0.45,0.75,-0.5],ll=Math.hypot(L[0],L[1],L[2]);L=[L[0]/ll,L[1]/ll,L[2]/ll];
 var polys=[],palOrd=0;
 function face(pts,col,alpha,kind){
  var fx=kind==='p',q=pts.map(function(p){return P(p,fx)}),z=0;for(var i=0;i<q.length;i++)z+=q[i][2];z/=q.length;
  // нормаль в екранних координатах
  var ax=q[1][0]-q[0][0],ay=q[1][1]-q[0][1],bx=q[q.length-1][0]-q[0][0],by=q[q.length-1][1]-q[0][1];
  var cr=ax*by-ay*bx;
  // нормаль у світі для світла
  var a=pts[0],b=pts[1],d=pts[pts.length-1];
  var ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2];
  var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,nl=Math.hypot(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;
  var rx=nx*cy-nz*sy,rz=nx*sy+nz*cy,ry=ny*cp-rz*sp,rz2=ny*sp+rz*cp;
  var dl=Math.abs(rx*L[0]+ry*L[1]+rz2*L[2]);
  polys.push({q:q,z:z,col:col,a:alpha,l:dl,back:cr>0,k:kind,o:palOrd});
 }
 // тканина бега
 var B=m.bag,FAB=[250,251,253],GR=[226,168,74];
 for(var j=0;j<NV;j++)for(var i=0;i<NU;i++){var i2=(i+1)%NU;face([B[j][i],B[j][i2],B[j+1][i2],B[j+1][i]],FAB,1,'f');}
 // дно
 var bc=[0,m.bottomY,0],b0=B[0];
 for(i=0;i<NU;i++)face([b0[(i+1)%NU],b0[i],bc],FAB,1,'f');
 // продукт усередині
 if(fill>0.01){
  var C=m.cnt;
  for(j=0;j<C.length-1;j++)for(i=0;i<NU;i++){var k2=(i+1)%NU;face([C[j][i],C[j][k2],C[j+1][k2],C[j+1][i]],GR,1,'c');}
  var ct=C[C.length-1],top=ct[0][1],heap=[0,top+(o.top==='open'?0.05:0.02)*m.H*fill,0];
  for(i=0;i<NU;i++)face([ct[i],ct[(i+1)%NU],heap],GR,1,'c');
 }
 // верх
 var T=B[NV],ty=T[0][1],r0=Math.min(m.W,m.D);
 function cyl(cy0,h,r,col,a,taper){var n=14,lo=[],hi=[];for(var i=0;i<n;i++){var an=i/n*TAU;lo.push([Math.cos(an)*r,cy0,Math.sin(an)*r]);hi.push([Math.cos(an)*r*(taper||1),cy0+h,Math.sin(an)*r*(taper||1)])}
  for(i=0;i<n;i++){var i2=(i+1)%n;face([lo[i],lo[i2],hi[i2],hi[i]],col,a,'f')}return {lo:lo,hi:hi}}
 if(o.top==='spout'||o.top==='skirt'){
  if(o.top==='spout'){
   var tc=[0,ty+0.04*m.H*fill,0];for(i=0;i<NU;i++)face([T[i],T[(i+1)%NU],tc],FAB,0.92,'f');
   var sp1=cyl(tc[1],0.2*m.H,r0*0.2,FAB,0.95,1);
   var tie=cyl(tc[1]+0.15*m.H,0.03*m.H,r0*0.205,[30,111,217],1,1);
  }else{ // юбка-фартух: тканина збирається догори
   var sk=[],n2=NU,levels=5;for(var lv=0;lv<=levels;lv++){var f2=lv/levels,row=[];for(i=0;i<n2;i++){var p=T[i],an=i/n2*TAU+PI/4,rr=1-0.78*f2,wob=1+0.06*Math.sin(an*9+lv)*f2;row.push([p[0]*rr*wob,ty+f2*0.42*m.H,p[2]*rr*wob])}sk.push(row)}
   for(lv=0;lv<levels;lv++)for(i=0;i<n2;i++){var i3=(i+1)%n2;face([sk[lv][i],sk[lv][i3],sk[lv+1][i3],sk[lv+1][i]],FAB,0.85,'f')}
   cyl(ty+0.3*m.H,0.035*m.H,r0*0.21,[30,111,217],1,1);
  }
 }
 // низ: клапан
 if(o.bottom==='spout'){var sl=this.pallet?0.04+0.13*lift:0.17;cyl(m.bottomY-sl*m.H,sl*m.H,r0*0.17,FAB,0.95,1);if(sl>0.08)cyl(m.bottomY-0.12*m.H,0.03*m.H,r0*0.175,[30,111,217],1,1);}
 // палета
 if(this.pallet){var WD=[196,150,96],px=Math.max(m.W,m.D)*1.3,pz=px*0.85,y1=-0.012,y0=y1-0.035;
  function box(x0,x1,ya,yb,z0,z1){var v=[[x0,ya,z0],[x1,ya,z0],[x1,ya,z1],[x0,ya,z1],[x0,yb,z0],[x1,yb,z0],[x1,yb,z1],[x0,yb,z1]];
   [[4,5,6,7],[0,3,2,1],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]].forEach(function(f){face(f.map(function(i){return v[i]}),WD,1,'p')})}
  for(var bi=-1;bi<=1;bi++)box(-px,px,y0-0.1,y0,bi*pz*0.85-0.05,bi*pz*0.85+0.05);
  palOrd=1;for(var pl=0;pl<5;pl++){var zc=-pz+pl*(2*pz/4);box(-px,px,y0,y1,zc-0.07,zc+0.07);}
 }
 // стропи по кутах
 var SC=[37,128,226],strapW=0.07;
 for(var q4=0;q4<4;q4++){
  var ci=Math.round(q4*NU/4)%NU,cL=(ci-1+NU)%NU,cR=(ci+1)%NU;
  var jEnd=Math.round(m.strapEnd*NV);
  for(j=jEnd;j<NV;j++){
   var a0=B[j][ci],a1=B[j+1][ci];
   function off(p,side){var s=1.02,b=B[j][side];return [p[0]*s+(b[0]-p[0])*strapW*2.2,p[1],p[2]*s+(b[2]-p[2])*strapW*2.2]}
   var A=[a0[0]*1.02,a0[1],a0[2]*1.02],Bq=[a1[0]*1.02,a1[1],a1[2]*1.02];
   var dl=[B[j][cL][0]-a0[0],0,B[j][cL][2]-a0[2]],dr=[B[j][cR][0]-a0[0],0,B[j][cR][2]-a0[2]];
   var k=0.42;
   face([[A[0]+dl[0]*k,A[1],A[2]+dl[2]*k],[A[0]+dr[0]*k,A[1],A[2]+dr[2]*k],[Bq[0]+dr[0]*k,Bq[1],Bq[2]+dr[2]*k],[Bq[0]+dl[0]*k,Bq[1],Bq[2]+dl[2]*k]],SC,1,'s');
  }
  // синя строчка по куту до самого дна, як на нашому бегу
  for(j=0;j<NV;j++){var s0=B[j][ci],s1=B[j+1][ci],e0=[s0[0]*1.025,s0[1],s0[2]*1.025],e1=[s1[0]*1.025,s1[1],s1[2]*1.025],pe0=P(e0),pe1=P(e1);polys.push({line:[pe0,pe1],z:(pe0[2]+pe1[2])/2-0.002,col:SC,thin:1})}
  // петля догори до гака
  var tp=B[NV][ci],hk=[tp[0]*0.55,ty+0.55*m.H,tp[2]*0.55],tp2=[tp[0]*1.02,tp[1],tp[2]*1.02];
  polys.push({line:[P(tp2),P(hk)],z:(P(tp2)[2]+P(hk)[2])/2,col:SC,loop:1});
 }
 // гранули, що сиплються
 if(this.fill>0&&this.fill<1){
  var srcY=ty+0.9*m.H,dstY=m.cnt.length?m.cnt[m.cnt.length-1][0][1]:B[0][0][1];
  for(i=0;i<26;i++){var ph=(this.t*1.6+i/26)%1,yy=srcY-(srcY-dstY)*ph,sx=Math.sin(i*12.9)*r0*0.12,sz=Math.cos(i*7.3)*r0*0.12;polys.push({dot:P([sx,yy,sz]),z:P([sx,yy,sz])[2]-0.001})}
 }
 // гак-траверса
 var hy=ty+0.55*m.H,bar1=P([-r0*0.9,hy,0]),bar2=P([r0*0.9,hy,0]);
 polys.sort(function(a,b){var pa=a.k==='p',pb=b.k==='p';if(pa!==pb)return pa?-1:1;if(pa&&a.o!==b.o)return a.o-b.o;return b.z-a.z});
 c.clearRect(0,0,w,h);
 // тінь на підлозі
 var fy=[cx,h*0.95-sc*0.25];
 var g=c.createRadialGradient(fy[0],fy[1]+sc*0.25,1,fy[0],fy[1]+sc*0.25,sc*m.W*1.6);g.addColorStop(0,'rgba(8,26,61,.22)');g.addColorStop(1,'rgba(8,26,61,0)');
 c.fillStyle=g;c.beginPath();c.ellipse(fy[0],fy[1]+sc*0.25,sc*m.W*1.6,sc*m.W*0.4,0,0,TAU);c.fill();
 c.lineWidth=Math.max(3,sc*0.035);c.lineCap='round';c.strokeStyle='#5b6b80';c.beginPath();c.moveTo(bar1[0],bar1[1]);c.lineTo(bar2[0],bar2[1]);c.stroke();
 var hook=P([0,hy,0]);c.beginPath();c.moveTo(hook[0],hook[1]);c.lineTo(hook[0],0);c.stroke();
 for(var pi=0;pi<polys.length;pi++){
  var pp=polys[pi];
  if(pp.line){c.strokeStyle='rgb('+pp.col+')';c.lineWidth=pp.thin?Math.max(1,sc*0.008):Math.max(3,sc*0.05);c.beginPath();c.moveTo(pp.line[0][0],pp.line[0][1]);c.lineTo(pp.line[1][0],pp.line[1][1]);c.stroke();continue}
  if(pp.dot){c.fillStyle='#c98a2b';c.beginPath();c.arc(pp.dot[0],pp.dot[1],Math.max(1.5,sc*0.012),0,TAU);c.fill();continue}
  var sh=pp.k==='p'?(0.55+0.5*pp.l):pp.k==='f'?(pp.back?0.62+0.25*pp.l:0.72+0.32*pp.l):(0.55+0.5*pp.l);
  var col=pp.col,r=Math.min(255,col[0]*sh|0),gg=Math.min(255,col[1]*sh|0),bb=Math.min(255,col[2]*sh|0);
  c.fillStyle='rgba('+r+','+gg+','+bb+','+pp.a+')';
  c.beginPath();c.moveTo(pp.q[0][0],pp.q[0][1]);for(var qi=1;qi<pp.q.length;qi++)c.lineTo(pp.q[qi][0],pp.q[qi][1]);c.closePath();c.fill();
  if(pp.k==='p'){c.strokeStyle='rgba(90,60,30,.35)';c.lineWidth=1;c.stroke()}
  else if(pp.k==='f'){c.strokeStyle='rgba(150,165,185,'+(pp.back?0.05:0.13)+')';c.lineWidth=1;c.stroke()}
  else if(pp.k==='c'){c.strokeStyle='rgba('+r+','+gg+','+bb+',1)';c.lineWidth=1;c.stroke()}
 }
};

/* ---------- вікно ---------- */
var css='.b3d{position:fixed;inset:0;z-index:90;display:none;align-items:center;justify-content:center;background:rgba(8,26,61,.62);backdrop-filter:blur(4px);padding:12px}'+
'.b3d.show{display:flex}.b3d-box{background:#fff;border-radius:24px;max-width:860px;width:100%;max-height:94vh;overflow:auto;padding:16px 18px;box-shadow:0 30px 80px -20px rgba(0,0,0,.5);font-family:inherit}'+
'.b3d-h{display:flex;justify-content:space-between;align-items:center;gap:10px}.b3d-h b{font-size:19px}.b3d-h small{display:block;color:var(--mut,#5b6b80);font-weight:600;font-size:13px}'+
'.b3d-x{width:40px;height:40px;border-radius:50%;border:0;background:var(--soft,#f1f5f3);font-size:22px;cursor:pointer;flex:none}'+
'.b3d-tabs{display:flex;gap:6px;margin-top:12px;background:var(--soft,#f1f5f3);padding:4px;border-radius:999px}.b3d-tabs button{flex:1;border:0;border-radius:999px;padding:10px 8px;font:inherit;font-weight:800;font-size:14px;background:transparent;color:var(--ink,#0b1b33);cursor:pointer}.b3d-tabs button.on{background:#fff;box-shadow:0 4px 12px -4px rgba(8,26,61,.25);color:var(--green,#1f8f4e)}'+
'.b3d-v{display:none}.b3d-v.on{display:block}'+
'.b3d-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}.b3d-one{margin-top:12px}'+
'.b3d figure{margin:0;border-radius:18px;background:radial-gradient(120% 90% at 50% 20%,#ffffff,#e8f3ee);border:2px solid transparent;overflow:hidden;position:relative;cursor:grab;touch-action:pan-y}'+
'.b3d-row figure.on{border-color:var(--green,#1f8f4e)}.b3d-row figure.on::after{content:"Ваш вибір";position:absolute;top:10px;left:10px;background:var(--green,#1f8f4e);color:#fff;font-size:12px;font-weight:800;padding:4px 9px;border-radius:999px}'+
'.b3d canvas{display:block;width:100%;height:340px}.b3d-one canvas{height:420px}'+
'.b3d figcaption{padding:8px 12px 12px;font-size:13.5px;line-height:1.35}.b3d figcaption b{display:block;font-size:15.5px}.b3d .bad{color:#c2410c}.b3d .good{color:var(--green,#1f8f4e)}'+
'.b3d-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}.b3d-ctl span{color:var(--mut,#5b6b80);font-size:13px;flex:1;min-width:160px}'+
'.b3d-seg{display:flex;border:2px solid var(--green,#1f8f4e);border-radius:999px;overflow:hidden}.b3d-seg button{border:0;background:#fff;color:var(--green,#1f8f4e);font:inherit;font-weight:800;font-size:14px;padding:11px 14px;cursor:pointer}.b3d-seg button.on{background:var(--green,#1f8f4e);color:#fff}'+
'.b3d-rot{width:48px;height:48px;border-radius:50%;border:2px solid var(--green,#1f8f4e);background:#fff;color:var(--green,#1f8f4e);font-size:24px;font-weight:800;cursor:pointer;line-height:1}.b3d-rot:active{background:var(--green,#1f8f4e);color:#fff}'+
'.b3d-why{margin:12px 0 0;padding:12px 14px;border-radius:14px;background:var(--soft,#f1f5f3);font-size:14px;line-height:1.45}'+
'.b3d-alt{background:#fff!important;color:var(--ink,#0b1b33)!important;border:2px solid var(--line,#dbe4e0)!important}.b3d-pick{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}'+
'.b3d-ph{display:block;width:100%;height:400px;object-fit:cover;object-position:center 40%;transition:transform .5s ease;animation:b3dIn .6s ease both}.b3d-row figure{cursor:default}.b3d-row figure:hover .b3d-ph{transform:scale(1.04)}.b3d-row figure+figure .b3d-ph{animation-delay:.15s}@keyframes b3dIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}'+
'@media(max-width:600px){.b3d{padding:0;align-items:flex-end}.b3d-box{border-radius:22px 22px 0 0;max-height:96vh;padding:14px 12px 16px}.b3d-row{gap:8px}.b3d canvas{height:230px}.b3d-ph{height:260px}.b3d-one canvas{height:330px}.b3d figcaption{font-size:12.5px;padding:6px 8px 10px}.b3d figcaption b{font-size:14px}.b3d-why{font-size:13px}.b3d-seg button{padding:10px 11px;font-size:13px}}';
var sty=document.createElement('style');sty.textContent=css;document.head.appendChild(sty);

var ROT='<button class="b3d-rot" data-rot="-1" aria-label="Повернути вліво">⟲</button><button class="b3d-rot" data-rot="1" aria-label="Повернути вправо">⟳</button>';
var box=document.createElement('div');box.className='b3d';box.id='b3d';box.setAttribute('role','dialog');box.setAttribute('aria-label','Біг-бег у 3D');
box.innerHTML='<div class="b3d-box"><div class="b3d-h"><div><b>Біг-бег у 3D</b><small id="b3dsub"></small></div><button class="b3d-x" data-x aria-label="Закрити">×</button></div>'+
'<div class="b3d-tabs"><button class="on" data-v="one">Ваш біг-бег</button><button data-v="cmp">Стропи: 2/3 чи до дна</button></div>'+
'<div class="b3d-v on" data-view="one"><div class="b3d-one"><figure><canvas></canvas></figure></div>'+
'<div class="b3d-ctl"><div class="b3d-seg"><button data-st="empty">Порожній</button><button class="on" data-st="full">Заповнений</button></div>'+ROT+'<button class="btn b1" data-lift>▲ Підняти з палети</button></div>'+
'<div class="b3d-ctl"><span>Тягніть пальцем або мишкою, щоб покрутити на 360°</span></div></div>'+
'<div class="b3d-v" data-view="cmp"><div class="b3d-row"><figure data-l="2/3"><img class="b3d-ph" src="upload-ca9d114efe0526f2.jpg" alt="Біг-бег зі стропами на 2/3: низ розпирає" loading="lazy"><figcaption><b>Стропи на 2/3</b><span class="bad">Низ під вагою розпирає, дно провисає</span></figcaption></figure>'+
'<figure data-l="full"><img class="b3d-ph" src="upload-5c972d5565bfac5f.jpg" alt="Біг-бег зі стропами до дна: рівна форма" loading="lazy"><figcaption><b>Стропи до дна</b><span class="good">Тримає рівну прямокутну форму</span></figcaption></figure></div>'+

'<p class="b3d-why"><b>Чому це важливо.</b> Коли стропи пришиті на 2/3 висоти, нижню третину бега під вагою нічого не тримає: тканину розпирає, і бег стає схожим на грушу. Стропи до дна розподіляють вагу по всій висоті, тому бег тримає форму й стоїть рівно.</p>'+
'<div class="b3d-pick"><button class="btn b3d-alt" data-pick="2/3">Обрати стропи на 2/3</button><button class="btn b1" data-pick="full">Обрати стропи до дна</button></div></div></div>';
document.body.appendChild(box);

var oneFig=box.querySelector('.b3d-one figure'),cmpFigs=[].slice.call(box.querySelectorAll('.b3d-row figure'));
var one=null,cmp=[],view='one',raf=0,open=false,last=0,drag=null,idle=0,playStart=0,liftT=0,liftDir=1,liftAt=0,state='full';
function cfg(){if(window.__opCfg){try{return window.__opCfg()}catch(_){}}var s={};var oth=(typeof isOther==='function')&&isOther();return {size:(oth&&s.own)?s.own:(oth?'90×90×170':(s.size||'90×90×160')),top:s.top||'skirt',bottom:s.bottom||'spout',loops:s.loops||'2/3'}}
function active(){return view==='one'?[one]:cmp}
function setView(v){view=v;[].forEach.call(box.querySelectorAll('[data-v]'),function(b){b.classList.toggle('on',b.dataset.v===v)});[].forEach.call(box.querySelectorAll('[data-view]'),function(d){d.classList.toggle('on',d.dataset.view===v)});
 active().forEach(function(s){s.size()});if(v==='cmp')play();else liftUp()}
function liftUp(){liftDir=1;liftAt=performance.now();liftT=0;box.querySelector('[data-lift]').textContent='▼ Поставити на палету'}
function show(v){
 var o=cfg(),LN={'2/3':'стропи на 2/3',full:'стропи до дна'};
 box.querySelector('#b3dsub').textContent=o.size+' см · '+(TOPN[o.top]||'').toLowerCase()+' · '+(BOTN[o.bottom]||'').toLowerCase()+' · '+LN[o.loops];
 if(!one){one=new Scene(oneFig.querySelector('canvas'),o);one.pallet=true}else one.o=o;
 one.fill=state==='full'?1:0;one.lift=0;
 cmpFigs.forEach(function(f,i){f.classList.toggle('on',f.dataset.l===o.loops);});
 box.classList.add('show');document.documentElement.style.overflow='hidden';open=true;
 setView(v||'one');
 if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}
}
function hide(){box.classList.remove('show');document.documentElement.style.overflow='';open=false}
function play(){playStart=performance.now()}
function loop(now){
 raf=0;if(!open)return;
 var dt=Math.min(0.05,(now-last)/1000);last=now;
 if(view==='one'){var k=cl((now-liftAt-300)/1600,0,1);one.lift=liftDir>0?k:1-k;one.t+=dt;if(!drag&&now>idle)one.yaw+=dt*0.45;one.draw()}
 else{var f=(now-playStart)/3200;cmp.forEach(function(s){s.t+=dt;s.fill=f;if(!drag&&now>idle)s.yaw+=dt*0.45;s.draw()})}
 raf=requestAnimationFrame(loop);
}
[oneFig].concat(cmpFigs).forEach(function(f){
 f.addEventListener('pointerdown',function(e){var a=active()[0];if(!a||view!=='one')return;drag={x:e.clientX,y:e.clientY,yaw:a.yaw,pitch:a.pitch,moved:false}});
});
window.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.moved&&Math.abs(dy)>Math.abs(dx)&&e.pointerType==='touch'){drag=null;return}
 drag.moved=true;active().forEach(function(s){s.yaw=drag.yaw+dx*0.012;s.pitch=cl(drag.pitch+dy*0.006,-0.1,0.9)})});
window.addEventListener('pointerup',function(){if(drag){drag=null;idle=performance.now()+2500}});
window.addEventListener('resize',function(){if(open)active().forEach(function(s){s.size()})});
box.addEventListener('click',function(e){
 if(e.target===box||e.target.closest('[data-x]'))return hide();
 var t=e.target.closest('[data-v]');if(t)return setView(t.dataset.v);
 if(e.target.closest('[data-play]'))return play();
 var sb=e.target.closest('[data-st]');if(sb){state=sb.dataset.st;[].forEach.call(box.querySelectorAll('[data-st]'),function(b){b.classList.toggle('on',b===sb)});one.fill=state==='full'?1:0;one.lift=0;liftUp();return}
 if(e.target.closest('[data-lift]')){var up=one.lift<0.5;liftDir=up?1:-1;liftAt=performance.now()-300;e.target.closest('[data-lift]').textContent=up?'▼ Поставити на палету':'▲ Підняти з палети';return}
 var rb=e.target.closest('[data-rot]');if(rb){var dir=+rb.dataset.rot;idle=performance.now()+2500;var t0=performance.now(),sc=active(),y0=sc.map(function(s){return s.yaw});(function anim(n){var k=Math.min(1,(n-t0)/450);sc.forEach(function(s,i){s.yaw=y0[i]+dir*PI/2*ease(k)});if(k<1)requestAnimationFrame(anim)})(t0);return}
 var p=e.target.closest('[data-pick]');
 if(p){var b=document.querySelector('[data-loops="'+p.dataset.pick+'"]');if(b)b.click();cmpFigs.forEach(function(f){f.classList.toggle('on',f.dataset.l===p.dataset.pick)});one.o=cfg();one.o.loops=p.dataset.pick;setView('one')}
});
document.addEventListener('keydown',function(e){if(open&&e.key==='Escape')hide()});

/* ---------- 3D прямо в конфігураторі ---------- */
var icss='.b3i{position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;border-radius:18px;background:radial-gradient(120% 90% at 50% 25%,#fff,#e6f3ec);touch-action:pan-y;cursor:grab;animation:b3in .45s ease-out}'+
'@keyframes b3in{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}'+
'.b3i canvas{display:block;width:100%;flex:1;min-height:0}'+
'.b3i-ctl{display:flex;flex-wrap:nowrap;gap:6px;justify-content:center;padding:6px 8px 10px;overflow-x:auto;scrollbar-width:none}'+
'.b3i-ctl button{border:0;border-radius:999px;padding:8px 12px;font:inherit;font-weight:800;font-size:13px;cursor:pointer;background:#fff;color:var(--ink,#0b1b33);box-shadow:0 6px 16px -6px rgba(8,26,61,.35)}'+
'.b3i-ctl button.pri{background:var(--green,#1f8f4e);color:#fff}'+
'.b3i-cap{position:absolute;left:12px;top:56px;max-width:60%;background:rgba(11,36,71,.86);color:#fff;font-size:12.5px;font-weight:700;line-height:1.3;padding:6px 10px;border-radius:12px;transition:opacity .3s}'+
'.b3i-hint{position:absolute;right:12px;top:50%;font-size:12px;font-weight:800;color:var(--mut,#5b6b80);background:#fff;border-radius:999px;padding:4px 9px;opacity:.9}'+
'.b3i-ctl button{flex:none;white-space:nowrap}@media(max-width:600px){.b3i-ctl button{padding:7px 10px;font-size:12px}.b3i-ctl [data-i=big]{display:none}.b3i-cap{font-size:11.5px;top:50px}.b3i-hint{top:auto;bottom:56px}}';
var ist=document.createElement('style');ist.textContent=icss;document.head.appendChild(ist);
var inl=null,iw=null,irun=false,iraf=0,ilast=0,iT0=0,ikey='',idrag=null,iidle=0,ivis=true;
var SEQ=[['Порожній біг-бег на палеті',0.7],['Засипаємо продукт…',2.6],['Піднімаємо з палети',1.8]];
function capFor(o,t){if(t<SEQ[0][1])return SEQ[0][0];if(t<SEQ[0][1]+SEQ[1][1])return SEQ[1][0];if(t<SEQ[0][1]+SEQ[1][1]+SEQ[2][1])return SEQ[2][0];
 return o.loops==='full'?'Стропи до дна: тримає прямокутну форму':'Стропи на 2/3: низ під вагою розпирає'}
function iloop(now){iraf=0;if(!irun)return;var dt=Math.min(.05,(now-ilast)/1000);ilast=now;
 var t=(now-iT0)/1000,a=SEQ[0][1],b=a+SEQ[1][1],c=b+SEQ[2][1];
 inl.fill=t<a?0:t<b?(t-a)/SEQ[1][1]:1;inl.lift=t<b?0:Math.min(1,(t-b)/SEQ[2][1]);inl.t+=dt;
 if(!idrag&&now>iidle)inl.yaw+=dt*(t>c?0.5:0.25);
 if(ivis)inl.draw();
 var cp=iw.querySelector('.b3i-cap'),tx=capFor(inl.o,t);if(cp.textContent!==tx)cp.textContent=tx;
 iraf=requestAnimationFrame(iloop)}
function irestart(){iT0=performance.now();if(!iraf&&irun){ilast=iT0;iraf=requestAnimationFrame(iloop)}}
function isync(){if(!inl)return;var o=cfg(),k=JSON.stringify(o);if(k!==ikey){ikey=k;inl.o=o;irestart()}}
function inline(on){
 var host=document.getElementById('bagmain'),stage=document.getElementById('stage');if(!host)return;
 if(on){
  if(!iw){iw=document.createElement('div');iw.className='b3i';
   iw.innerHTML='<canvas></canvas><span class="b3i-cap"></span><span class="b3i-hint">↔ 360°</span><div class="b3i-ctl"><button class="pri" data-i="replay">▶ Засипати ще раз</button><button data-i="cmp">2/3 чи до дна?</button><button data-i="big">⤢ Більше</button><button data-i="photo">Фото</button></div>';
   inl=new Scene(iw.querySelector('canvas'),cfg());inl.pallet=true;inl.yaw=-0.5;
   iw.addEventListener('click',function(e){var b=e.target.closest('[data-i]');if(!b)return;var a=b.dataset.i;
    if(a==='replay')irestart();else if(a==='photo')inline(false);else if(a==='big'){irun=false;show('one')}else if(a==='cmp'){irun=false;show('cmp')}});
   iw.addEventListener('pointerdown',function(e){idrag={x:e.clientX,y:e.clientY,yaw:inl.yaw,pitch:inl.pitch,m:false}});
   window.addEventListener('pointermove',function(e){if(!idrag)return;var dx=e.clientX-idrag.x,dy=e.clientY-idrag.y;
    if(!idrag.m&&Math.abs(dy)>Math.abs(dx)&&e.pointerType==='touch'){idrag=null;return}idrag.m=true;inl.yaw=idrag.yaw+dx*0.012;inl.pitch=cl(idrag.pitch+dy*0.006,-0.1,0.9)});
   window.addEventListener('pointerup',function(){if(idrag){idrag=null;iidle=performance.now()+2500}});
   window.addEventListener('resize',function(){if(irun)inl.size()});
   if('IntersectionObserver' in window)new IntersectionObserver(function(en){ivis=en[0].isIntersecting}).observe(iw);
   new MutationObserver(function(){if(irun&&iw.parentNode!==host)host.appendChild(iw)}).observe(host,{childList:true});
   var cfgEl=document.getElementById('config');if(cfgEl)cfgEl.addEventListener('click',function(){setTimeout(isync,30)});
   var own=document.getElementById('ownsize');if(own)own.addEventListener('change',function(){setTimeout(isync,30)});
  }
  host.appendChild(iw);stage.classList.add('is3d');irun=true;inl.size();ikey='';isync();irestart();
 }else{irun=false;if(iw&&iw.parentNode)iw.parentNode.removeChild(iw);stage.classList.remove('is3d')}
}
var _hide=hide;hide=function(){_hide();if(iw&&iw.parentNode){irun=true;inl.size();irestart()}};
window.Bag3D={open:show,close:hide,inline:inline};
})();
