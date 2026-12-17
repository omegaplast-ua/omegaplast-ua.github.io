/* Помічник на сайті: веде клієнта кнопками й розуміє прості запити словами.
   Працює без сервера й без ШІ. Нові відповіді додавайте в INTENTS і FLOWS. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function go(id){var e=document.getElementById(id);if(e)e.scrollIntoView({behavior:'smooth',block:'start'})}
function tap(sel){var e=$(sel);if(e)e.click();return !!e}
function small(){return matchMedia('(max-width:600px)').matches}
var PROD=window.BB_FOR_PRODUCT||{};

/* ---------- що вміє помічник ---------- */
var MAIN=[['Підібрати й замовити за 5 кроків','w1'],['Біг-беги','bigbag'],['Мішки ПП','sacks'],['Сітка для овочів','net'],['Тенти','tent'],['Як замовити?','how'],['Дізнатися ціну','price'],['Доставка','delivery'],['Часті питання','faq'],['Зв’язатися з менеджером','contact']];
/* ---------- покроковий підбір: товар → деталі → кількість → доставка → заявка ---------- */
var W={};
var WP={bigbag:'Біг-бег',sacks:'Мішки ПП',net:'Сітка для овочів',tent:'Тент'};
var QTY={bigbag:[['10–49 шт','10–49'],['50–199 шт','50–199'],['200–499 шт','200–499'],['500 і більше','500+']],sacks:[['100–999 шт','100–999'],['1 000–3 999 шт','1 000–3 999'],['4 000 і більше','4 000+']],net:[['до 1 000 шт','до 1 000'],['1 000–4 999 шт','1 000–4 999'],['5 000 і більше','5 000+']],tent:[['1–5 шт','1–5'],['6–20 шт','6–20'],['більше 20','20+']]};
function stepT(n,t){return 'Крок '+n+' з 5. '+t}
function sumW(){return [W.p?WP[W.p]+(W.what?' ('+W.what+')':''):'',W.q?'кількість: '+W.q+' шт':'',W.d?'доставка: '+W.d+(W.city?', '+W.city:''):''].filter(Boolean).join(' · ')}
function tgW(){var t='Добрий день, Олександре! Хочу замовити: '+sumW()+'. Порахуйте, будь ласка, ціну з доставкою.';return 'https://t.me/olexandr_omegaplast?text='+encodeURIComponent(t)}
var FLOWS={
 start:function(){say('Вітаю! Допоможу крок за кроком: оберемо товар, кількість і доставку, а потім передамо заявку менеджеру. З чого почнемо?');btns(MAIN)},
 w1:function(){W={};say(stepT(1,'Що потрібно?'));btns([['Біг-беги','wp:bigbag'],['Мішки ПП','wp:sacks'],['Сітка для овочів','wp:net'],['Тенти','wp:tent'],['Не знаю, підкажіть','wunsure']])},
 wunsure:function(){say('Коротко: біг-бег — великий мішок на 500–1 500 кг для крана й навантажувача. Мішок ПП — на 25–50 кг. Сітка — для овочів. Тент — накрити вантаж чи техніку.');btns([['Біг-беги','wp:bigbag'],['Мішки ПП','wp:sacks'],['Сітка','wp:net'],['Тенти','wp:tent'],['Запитати менеджера','contact']])},
 w2bb:function(){say(stepT(2,'Що засипаєте в біг-бег? Під продукт одразу виставимо розмір, верх і дно.'));var k=Object.keys(PROD).slice(0,9).map(function(p){return [p,'wbb:'+p]});k.push(['Інше','wbb:']);btns(k)},
 w2sk:function(){say(stepT(2,'Для чого мішки?'));btns([['Зерно, цукор, борошно (50 кг)','wsk:55×105'],['Цемент, суміші, пісок (25–40 кг)','wsk:55×90'],['Кольорові (койот, чорний)','wsk:color'],['Коробчаті з рівним дном','wsk:box'],['Свій розмір або логотип','wsk:own']])},
 w2net:function(){say(stepT(2,'Сітка зі шнурівкою. Наявність кольорів видно в прайсі.'));tab('net');W.what='';FLOWS.w3()},
 w2tent:function(){say(stepT(2,'Що накрити?'));btns([['Фуру 13,6 м','wtn:фура'],['Палети, вантаж','wtn:палети'],['Техніку, сіно, дах','wtn:інше']])},
 w3:function(){say(stepT(3,'Скільки потрібно?'));btns((QTY[W.p]||QTY.bigbag).map(function(x){return [x[0],'wq:'+x[1]]}))},
 w4:function(){say(stepT(4,'Як доставити?'));btns([['Нова пошта','wd:Нова пошта'],['Наш транспорт','wd:наш транспорт'],['Самовивіз з Кам’янського','wd:самовивіз'],['У країну ЄС','wd:в ЄС']])},
 w5:function(){say(stepT(5,'Готово! Ваш запит: '+sumW()+'.'));say('Надішліть його менеджеру в Telegram — текст уже готовий. Або залиште телефон, і вам передзвонять. На розрахунок — до 30 хвилин у робочий час.');
  linkbtns([['Надіслати в Telegram',tgW()]]);btns([['Залишити телефон','lead'],['Змінити відповіді','w1'],['Головне меню','start']])},
 how:function(){say('Як замовити: 1) оберіть товар у прайсі або зберіть біг-бег у конфігураторі й натисніть «+ У заявку»; 2) відкрийте заявку, вкажіть телефон і місто; 3) надішліть у Telegram чи Viber — менеджер порахує ціну з доставкою й відповість.');btns([['Підібрати разом зі мною','w1'],['Відкрити прайс','price'],['Зв’язатися з менеджером','contact']])},
 faq:function(){var q=[].slice.call(document.querySelectorAll('#faqs details summary')).map(function(x,i){return [x.textContent.trim(),'fq:'+i]});if(!q.length){go('faq');say('Відповіді — у розділі «Часті питання».');return btns([['Головне меню','start']])}say('Оберіть питання:');btns(q.concat([['Головне меню','start']]))},
 bigbag:function(){say('Що засипаєте?');
  var k=Object.keys(PROD).slice(0,9).map(function(p){return [p,'prod:'+p]});k.push(['Інше','prodother']);btns(k)},
 prodother:function(){say('Ось конфігуратор. Сумніваєтесь — залиште номер, менеджер підкаже.');go('config');btns([['Залишити номер','lead'],['Стропи: 2/3 чи до дна?','straps']])},
 straps:function(){say('Дивіться на фото: різницю видно одразу.');open3d('cmp');btns([['Залишити номер','lead'],['Головне меню','start']])},
 sacks:function(){say('Мішки ПП: білі, кольорові й коробчаті — ціни за прайсом. Зверху можна зібрати свій мішок.');tab('sacks');btns([['Мішки з логотипом','logo'],['Залишити номер','lead']])},
 net:function(){say('Сітка: кольори й наявність — у прайсі.');tab('net');btns([['Залишити номер','lead'],['Доставка','delivery']])},
 tent:function(){say('Тенти зелені й сині. На картках видно, що накриє кожен розмір.');tab('tent');btns([['Залишити номер','lead'],['Доставка','delivery']])},
 price:function(){say('Ціни з ПДВ. Який товар?');btns([['Біг-беги','tab:bigbag'],['Мішки ПП','tab:sacks'],['Сітка','tab:net'],['Тенти','tab:tent']]);go('price')},
 delivery:function(){say('По всій Україні — Новою поштою або нашим транспортом, також самовивіз зі складів у Кам’янському. Возимо й у країни ЄС. Вартість порахуємо під ваше місто. Яке місто?');go('delivery');wait='city';btns([['Підібрати й замовити','w1'],['Головне меню','start']])},
 contact:function(){say('Менеджер Олександр на зв’язку Пн–Пт 9–17.');
  linkbtns([['Telegram','https://t.me/olexandr_omegaplast'],['Viber','viber://chat?number=%2B380688585073'],['Подзвонити','tel:+380688585073']]);btns([['Залиште номер — передзвонимо','lead']])},
 big:function(){say('Від 500 біг-бегів, 4 000 мішків або 5 000 сіток — індивідуальний прорахунок. Залиште номер.');go('bigorder');btns([['Залишити номер','lead']])},
 logo:function(){say('Маємо можливість флексодруку: нанесемо ваш логотип. Кліше й нанесення — індивідуальний прорахунок.');btns([['Залишити номер','lead'],['Біг-бег з логотипом','bblogo']])},
 bblogo:function(){var c=$('#logo');if(c&&!c.checked)c.click();go('config');say('Логотип увімкнено. Впишіть назву — побачите на бегу.');btns([['Залишити номер','lead']])},
 liner:function(){say('Вкладиш — захист від вологи. Ціну рахуємо індивідуально.');var c=$('#liner');if(c&&!c.checked)c.click();go('config');btns([['Залишити номер','lead']])},
 lead:function(){say('Ваше ім’я або компанія?');wait='name';btns([['Пропустити','skipname']])},
 skipname:function(){wait='phone';say('Ваш телефон?')},
 menu:function(){FLOWS.start()}
};
/* ---------- розпізнавання слів (укр + рос) ---------- */
var INTENTS=[
 [/привіт|привет|добр|здрав|hello|hi\b/,'start'],
 [/строп|петл/,'straps'],
 [/3d|3д|покрут|360/,'straps'],
 [/логотип|друк|печат|бренд/,'logo'],
 [/вкладиш|вкладыш|влаг|волог/,'liner'],
 [/опт|велик|багато|много|тонн|\b[2-9]\d{2,}\b/,'big'],
 [/біг|биг|бег|бэг|мкр|big/,'bigbag'],
 [/мішк|мішок|мешк|мешок/,'sacks'],
 [/сітк|сетк/,'net'],
 [/тент|брезент/,'tent'],
 [/достав|пошт|почт|самовив|самовыв|відправ|отправ/,'delivery'],
 [/цін|цен|прайс|скільки|сколько|вартіст|стоимост|грн/,'price'],
 [/менеджер|телефон|зв.яз|связ|viber|вайбер|telegram|телеграм|подзвон|позвон|контакт/,'contact'],
 [/як замов|как закаж|как заказ|як купи/,'how'],
 [/підбер|подбер|підібр|допомож|помож|не знаю/,'w1'],
 [/питан|вопрос|faq|оплат|ПДВ|ндс|мінімал|минимал/i,'faq'],
 [/заявк|замов|заказ|купи|номер|передзвон|перезвон/,'lead']
];
var PRODW=[[/пшен|зерн/,'Пшениця, зерно'],[/кукуруд|кукуруз/,'Кукурудза'],[/соняш|подсолн|семечк/,'Соняшник'],[/ріпак|рапс/,'Ріпак'],[/соя|сою/,'Соя'],[/ячм/,'Ячмінь'],[/греч/,'Гречка'],[/пшон|просо/,'Просо'],[/рис\b/,'Рис'],[/квасол|фасол/,'Квасоля'],[/горіх|орех/,'Горіх'],[/гірчиц|горчиц/,'Гірчиця'],[/льон|лен\b/,'Льон'],[/комбікорм|комбикорм/,'Комбікорм'],[/макух|жмых/,'Макуха'],[/пелет|пеллет/,'Пелети'],[/пісок|песок|щебін|щебень/,'Пісок'],[/дров|овоч|картоп|картош|цибул|лук\b/,'Дрова, овочі']];
var WET=/цукор|цукру|сахар|борошн|мук|сіль|соль|добрив|удобр|цемент|селітр|селитр/;

/* ---------- інтерфейс ---------- */
var css='.hb-fab{position:fixed;left:18px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:61;display:flex;align-items:center;gap:10px;border:0;border-radius:999px;background:linear-gradient(135deg,#1f8f4e,#14b866);color:#fff;font:inherit;font-weight:800;font-size:15px;padding:6px 18px 6px 6px;box-shadow:0 16px 36px -10px rgba(31,143,78,.7);cursor:pointer}.hb-fab::after{content:"";position:absolute;inset:-6px;border-radius:999px;border:3px solid #14b866;opacity:0;animation:hbp 2.2s ease-out 3}@keyframes hbp{0%{opacity:.8;transform:scale(.92)}100%{opacity:0;transform:scale(1.15)}}.hb-fab img{border:2px solid #fff;background:#fff}.hb-fab span small{display:block;font-weight:600;font-size:12px;opacity:.85}.hb-fab img{border:2px solid #fff;background:#fff}'+
'.hb-fab img{width:46px;height:46px;border-radius:50%;object-fit:cover}.hb-fab i{position:absolute;left:36px;top:6px;width:11px;height:11px;border-radius:50%;background:#22c55e;border:2px solid #fff}'+
'.hb-tip{position:fixed;left:16px;top:118px;z-index:46;background:#fff;border-radius:4px 16px 16px 16px;border:2px solid #14b866;padding:10px 14px;font-size:14px;font-weight:700;box-shadow:0 14px 34px -10px rgba(8,26,61,.45);max-width:240px;cursor:pointer;animation:hbin .35s ease-out}'+
'@keyframes hbin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'+
'.hb{position:fixed;right:18px;top:88px;z-index:80;width:370px;max-width:calc(100vw - 24px);height:540px;max-height:calc(100vh - 110px);background:#fff;border-radius:22px;box-shadow:0 30px 70px -20px rgba(8,26,61,.55);display:none;flex-direction:column;overflow:hidden;font-family:inherit}'+
'.hb.show{display:flex}.hb-h{display:flex;align-items:center;gap:10px;padding:12px 12px 12px 14px;background:var(--deep,#0b2447);color:#fff}.hb-h img{width:38px;height:38px;border-radius:50%;object-fit:cover}.hb-h b{display:block;font-size:15px}.hb-h small{font-size:12px;opacity:.75}.hb-h button{margin-left:auto;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:20px;cursor:pointer;flex:none}.hb-h .hb-r{display:flex;align-items:center;justify-content:center;transition:background .2s,transform .4s}.hb-h .hb-r+button{margin-left:6px}.hb-h .hb-r:hover{background:rgba(255,255,255,.26)}.hb-h .hb-r.spin{transform:rotate(-360deg)}.hb-h .hb-r svg{width:18px;height:18px}'+
'.hb-m{flex:1;overflow:auto;padding:14px 12px;display:flex;flex-direction:column;gap:8px;background:var(--soft,#f3f6f4)}'+
'.hb-b{max-width:86%;padding:9px 12px;border-radius:16px;font-size:14.5px;line-height:1.4;animation:hbin .25s ease-out}.hb-b.bot{background:#fff;border-bottom-left-radius:4px;align-self:flex-start}.hb-b.me{background:var(--green,#1f8f4e);color:#fff;border-bottom-right-radius:4px;align-self:flex-end}'+
'.hb-q{display:flex;flex-wrap:wrap;gap:6px}.hb-q button,.hb-q a{border:1.5px solid var(--green,#1f8f4e);background:#fff;color:var(--green,#1f8f4e);border-radius:999px;padding:7px 12px;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;text-decoration:none}.hb-q button:hover,.hb-q a:hover{background:var(--green,#1f8f4e);color:#fff}'+
'.hb-f{display:flex;gap:6px;padding:10px;border-top:1px solid var(--line,#e3e9e6)}.hb-f input{flex:1;min-width:0;border:1.5px solid var(--line,#dbe4e0);border-radius:999px;padding:10px 14px;font:inherit;font-size:15px}.hb-f button{width:44px;height:44px;border-radius:50%;border:0;background:var(--green,#1f8f4e);color:#fff;font-size:18px;cursor:pointer}'+
'.hb-typing{align-self:flex-start;background:#fff;border-radius:16px;padding:10px 14px}.hb-typing span{display:inline-block;width:6px;height:6px;margin:0 2px;border-radius:50%;background:#9aa8b8;animation:hbd 1s infinite}.hb-typing span:nth-child(2){animation-delay:.15s}.hb-typing span:nth-child(3){animation-delay:.3s}@keyframes hbd{50%{transform:translateY(-4px)}}'+
'@media(max-width:900px){.hb-fab{bottom:calc(92px + env(safe-area-inset-bottom));left:12px}}'+
'@media(max-width:600px){.hb-fab{padding:5px 14px 5px 5px;font-size:14px}.hb-fab span small{display:none}.hb-fab img{width:40px;height:40px}.hb{left:0;right:0;top:auto;bottom:0;width:100%;max-width:none;height:82vh;max-height:none;border-radius:22px 22px 0 0}}';
var sty=document.createElement('style');sty.textContent=css;document.head.appendChild(sty);
var AV='avatar-s.png';
var fab=document.createElement('button');fab.className='hb-fab';fab.type='button';fab.setAttribute('aria-label','Помічник: допомогти з вибором');
fab.innerHTML='<img src="'+AV+'" alt=""><i></i><span>Помічник<small>підберу за 1 хвилину</small></span>';
var box=document.createElement('div');box.className='hb';box.setAttribute('role','dialog');box.setAttribute('aria-label','Помічник');
box.innerHTML='<div class="hb-h"><img src="'+AV+'" alt=""><div><b>Помічник Омега Пласт</b><small>відповідає одразу · менеджер Пн–Пт 9–17</small></div><button type="button" class="hb-r" data-rs title="Почати спочатку" aria-label="Почати спочатку"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg></button><button type="button" data-x aria-label="Закрити">×</button></div><div class="hb-m" id="hbm" aria-live="polite"></div><form class="hb-f" id="hbf"><input id="hbi" placeholder="Напишіть питання…" autocomplete="off"><button aria-label="Надіслати">➤</button></form>';
document.body.appendChild(fab);document.body.appendChild(box);
var M=$('#hbm',box),started=false,wait='',tip=null;

function scroll(){M.scrollTop=M.scrollHeight}
function clearQ(){[].forEach.call(M.querySelectorAll('.hb-q'),function(q){q.remove()})}
var queue=Promise.resolve(),gen=0;
function say(t){var g=gen;queue=queue.then(function(){if(g!==gen)return;return new Promise(function(r){var ty=document.createElement('div');ty.className='hb-typing';ty.innerHTML='<span></span><span></span><span></span>';M.appendChild(ty);scroll();
 setTimeout(function(){ty.remove();if(g!==gen)return r();var b=document.createElement('div');b.className='hb-b bot';b.textContent=t;M.appendChild(b);scroll();r()},Math.min(900,300+t.length*6))})})}
function me(t){var b=document.createElement('div');b.className='hb-b me';b.textContent=t;M.appendChild(b);scroll()}
function btns(list){var g=gen;queue=queue.then(function(){if(g!==gen)return;var q=document.createElement('div');q.className='hb-q';q.innerHTML=list.map(function(x){return '<button type="button" data-a="'+esc(x[1])+'">'+esc(x[0])+'</button>'}).join('');M.appendChild(q);scroll()})}
function linkbtns(list){var g=gen;queue=queue.then(function(){if(g!==gen)return;var q=document.createElement('div');q.className='hb-q';q.innerHTML=list.map(function(x){return '<a href="'+esc(x[1])+'"'+(/^https/.test(x[1])?' target="_blank" rel="noopener"':'')+'>'+esc(x[0])+'</a>'}).join('');M.appendChild(q);scroll()})}
function tab(k){var b=$('#tabs [data-tab="'+k+'"]');if(b)b.click();go('price')}
function open3d(v){if(small())closeBox();load3d(function(){window.Bag3D.open(v)})}
function pickProd(p){var b=$('#prods [data-prod="'+p+'"]');if(b)b.click();go('config');
 say('Під «'+p+'» — біг-бег '+(PROD[p]||'')+' см. Вже виставлено в конфігураторі.');
 btns([['Стропи: 2/3 чи до дна?','straps'],['Додати в заявку','addbb'],['Залишити номер','lead']])}
function run(a){
 clearQ();
 if(a.indexOf('prod:')===0)return pickProd(a.slice(5));
 if(a.indexOf('tab:')===0){tab(a.slice(4));say('Ось прайс.');return btns([['Залишити номер','lead'],['Головне меню','start']])}
 if(a.indexOf('wp:')===0){W={p:a.slice(3)};return FLOWS[{bigbag:'w2bb',sacks:'w2sk',net:'w2net',tent:'w2tent'}[W.p]]()}
 if(a.indexOf('wbb:')===0){var pr=a.slice(4);W.what=pr?'під '+pr.toLowerCase():'';if(pr){var pb=$('#prods [data-prod="'+pr+'"]');if(pb)pb.click()}go('config');say(pr?'Під «'+pr+'» підійде біг-бег '+(PROD[pr]||'')+' см — уже виставили в конфігураторі, можна змінити верх, дно й стропи.':'Конфігуратор відкрито: оберіть розмір, верх і дно. Сумніваєтесь — менеджер підкаже.');btns([['Що таке фартух і клапан?','wexp'],['Далі: кількість','w3']]);return}
 if(a==='wexp'){say('Верх: відкритий — засипати зверху; фартух — тканинна «спідниця», зав’язується; верхній клапан — рукав, захищає від пилу. Низ: глухе дно — розрізають при розвантаженні; нижній клапан — висипати порціями. Стропи до дна тримають рівну форму.');return btns([['Далі: кількість','w3'],['Стропи: 2/3 чи до дна?','straps']])}
 if(a.indexOf('wsk:')===0){var v=a.slice(4);W.what={'55×105':'55×105 см','55×90':'55×90 см',color:'кольорові',box:'коробчаті',own:'свій розмір'}[v];tab('sacks');if(v==='color'||v==='box'){var fb=$('#pane [data-skf="'+v+'"]');if(fb)fb.click()}
  say(v==='own'?'Шиємо під ваш розмір і наносимо логотип — ціну порахує менеджер.':'Відкрив прайс мішків — '+W.what+'. Ціни на картках з ПДВ.');return FLOWS.w3()}
 if(a.indexOf('wtn:')===0){var t=a.slice(4);W.what=t==='фура'?'для фури 13,6 м':t==='палети'?'для палет':'';tab('tent');
  say(t==='фура'?'Фуру 13,6 м повністю накриє тент 14×20 м. Тент 12×18 накриє верх, але торці не закриє до низу.':'Відкрив тенти: на кожному фото видно масштаб. Тент має звисати з боків хоча б на 1 м.');return FLOWS.w3()}
 if(a.indexOf('wq:')===0){W.q=a.slice(3);if(/\+/.test(W.q))say('Це велике замовлення — ціну порахуємо індивідуально.');return FLOWS.w4()}
 if(a.indexOf('wd:')===0){W.d=a.slice(3);if(W.d==='самовивіз'){W.city='';say('Склади: вул. Цементна, 2 і вул. Тритузна, 25, Кам’янське.');return FLOWS.w5()}wait='wcity';say(W.d==='в ЄС'?'Яка країна й місто?':'Яке місто доставки?');return}
 if(a.indexOf('fq:')===0){var d=document.querySelectorAll('#faqs details')[+a.slice(3)];if(d){var ans=d.querySelector('p');say(ans?ans.textContent.trim():'');}return btns([['Інше питання','faq'],['Підібрати й замовити','w1'],['Головне меню','start']])}
 if(a==='addbb'){var b=$('[data-go="addbb"]');if(b)b.click();say('Додано в заявку.');return btns([['Оформити заявку','lead'],['Головне меню','start']])}
 (FLOWS[a]||FLOWS.start)();
}
function form(){return (typeof window.__opForm==='function')?window.__opForm():null}
function finishLead(){
 var f=form();if(f){f.name=lead.name||f.name;f.phone=lead.phone;f.city=lead.city||f.city;if(W.p&&'note' in f&&!f.note)f.note='Підбір у помічнику: '+sumW()}
 say('Дякую! Перевірте заявку й натисніть «Надіслати».');
 setTimeout(function(){closeBox();tap('[data-open="req"]')},1400);
}
var lead={};
function understand(t){
 var s=t.toLowerCase().replace(/[’'`]/g,"'");
 if(wait==='name'){lead.name=t;wait='phone';say('Дякую! Ваш телефон?');return}
 if(wait==='phone'){var d=t.replace(/\D/g,'');if(d.length<9){say('Замало цифр. Наприклад: 067 123 45 67');return}
  lead.phone=t;wait='city2';say('Місто доставки?');btns([['Самовивіз','city:Самовивіз']]);return}
 if(wait==='city2'){lead.city=t;wait='';return finishLead()}
 if(wait==='wcity'){wait='';W.city=t;lead.city=t;var f0=form();if(f0)f0.city=t;return FLOWS.w5()}
 if(wait==='city'){wait='';lead.city=t;var f=form();if(f)f.city=t;say('Записали: '+t+'. Підберемо товар і порахуємо доставку?');return btns([['Підібрати й замовити','w1'],['Залишити номер','lead'],['Головне меню','start']])}
 for(var i=0;i<PRODW.length;i++)if(PRODW[i][0].test(s))return pickProd(PRODW[i][1]);
 if(WET.test(s)){say('Тут потрібен вкладиш від вологи. Менеджер підкаже розмір.');return btns([['Вкладиш у конфігураторі','liner'],['Залишити номер','lead']])}
 for(i=0;i<INTENTS.length;i++)if(INTENTS[i][0].test(s))return run(INTENTS[i][1]);
 say('Не зрозумів. Оберіть або залиште номер:');btns(MAIN.concat([['Залишити номер','lead']]));
}
function restart(){gen++;queue=Promise.resolve();M.innerHTML='';wait='';lead={};W={};var i=$('#hbi',box);if(i)i.value='';started=true;FLOWS.start()}
box.addEventListener('click',function(e){
 if(e.target.closest('[data-x]'))return closeBox();
 var rb=e.target.closest('[data-rs]');if(rb){rb.classList.remove('spin');void rb.offsetWidth;rb.classList.add('spin');return restart()}
 var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a;me(b.textContent);
 if(a.indexOf('city:')===0){clearQ();if(wait==='city2'){lead.city=a.slice(5);wait='';return finishLead()}}
 run(a);
});
$('#hbf',box).addEventListener('submit',function(e){e.preventDefault();var i=$('#hbi',box),t=i.value.trim();if(!t)return;i.value='';me(t);clearQ();understand(t)});
function openBox(){if(tip){tip.remove();tip=null}box.classList.add('show');if(!started){started=true;FLOWS.start()}if(!small())setTimeout(function(){$('#hbi',box).focus()},50)}
function closeBox(){box.classList.remove('show')}
fab.addEventListener('click',openBox);fab.style.display='none';
document.addEventListener('click',function(e){if(e.target.closest('[data-helper]')){e.preventDefault();var n=document.getElementById('nav');if(n)n.classList.remove('open');openBox()}});
/* сам показується один раз за сеанс: на комп'ютері відкриває чат, на телефоні — підказку під меню */
try{if(!sessionStorage.getItem('hb_tip'))setTimeout(function(){if(started||box.classList.contains('show')||document.querySelector('#req.show,.b3d.show'))return;sessionStorage.setItem('hb_tip','1');
 if(!small()){openBox();return}
 tip=document.createElement('div');tip.className='hb-tip';tip.textContent='👋 Підказати, який біг-бег вам підійде?';tip.addEventListener('click',openBox);document.body.appendChild(tip);setTimeout(function(){if(tip){tip.remove();tip=null}},9000)},7000)}catch(_){}

/* 3D-модуль вантажиться тільки на вимогу */
var l3=null;
function load3d(cb){if(window.Bag3D)return cb();if(l3){l3.push(cb);return}l3=[cb];var s=document.createElement('script');s.src='upload-d5443d4abfa99e52.js';s.onload=function(){l3.forEach(function(f){f()})};document.body.appendChild(s)}
window.__load3d=load3d;
window.OPHelper={open:openBox,close:closeBox};
})();
