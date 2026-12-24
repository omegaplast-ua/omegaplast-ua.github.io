/* Помічник на сайті: веде клієнта кнопками й розуміє прості запити словами.
   Працює без сервера й без ШІ. Нові відповіді додавайте в INTENTS і FLOWS. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function go(id){var e=document.getElementById(id);if(e)e.scrollIntoView({behavior:'smooth',block:'start'})}
function tap(sel){var e=$(sel);if(e)e.click();return !!e}
function small(){return matchMedia('(max-width:600px)').matches}
var PRODS=window.BB_PRODUCTS||[];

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
 start:function(){say('Вітаю! Напишіть своїми словами, що потрібно, або оберіть нижче.');btns(MAIN)},
 w1:function(){W={};say(stepT(1,'Що потрібно?'));btns([['Біг-беги','wp:bigbag'],['Мішки ПП','wp:sacks'],['Сітка для овочів','wp:net'],['Тенти','wp:tent'],['Не знаю, підкажіть','wunsure']])},
 wunsure:function(){say('Коротко: біг-бег — великий мішок зі стропами для крана й навантажувача. Мішок ПП — для фасування. Сітка — для овочів. Тент — накрити вантаж чи техніку.');btns([['Біг-беги','wp:bigbag'],['Мішки ПП','wp:sacks'],['Сітка','wp:net'],['Тенти','wp:tent'],['Запитати менеджера','contact']])},
 w2bb:function(){say(stepT(2,'Що засипаєте в біг-бег? Під продукт одразу виставимо верх і дно.'));var k=PRODS.slice(0,9).map(function(p){return [p,'wbb:'+p]});k.push(['Інше','wbb:']);btns(k)},
 w2sk:function(){say(stepT(2,'Для чого мішки?'));btns([['Зерно, цукор, борошно (50 кг)','wsk:55×105'],['Цемент, суміші, пісок (25–40 кг)','wsk:55×90'],['Кольорові (койот, чорний)','wsk:color'],['Коробчаті з рівним дном','wsk:box'],['Свій розмір або логотип','wsk:own']])},
 w2net:function(){say(stepT(2,'Сітка зі шнурівкою. Наявність кольорів видно в прайсі.'));tab('net');W.what='';FLOWS.w3()},
 w2tent:function(){say(stepT(2,'Що накрити?'));btns([['Фуру 13,6 м','wtn:фура'],['Палети, вантаж','wtn:палети'],['Техніку, сіно, дах','wtn:інше']])},
 w3:function(){say(stepT(3,'Скільки потрібно?'));btns((QTY[W.p]||QTY.bigbag).map(function(x){return [x[0],'wq:'+x[1]]}))},
 w4:function(){say(stepT(4,'Як доставити?'));btns([['Нова пошта','wd:Нова пошта'],['Наш транспорт','wd:наш транспорт'],['Самовивіз з Кам’янського','wd:самовивіз'],['У країну ЄС','wd:в ЄС']])},
 w5:function(){say(stepT(5,'Готово! Ваш запит: '+sumW()+'.'));say('Надішліть його менеджеру в Telegram — текст уже готовий. Або залиште телефон, і вам передзвонять.');
  linkbtns([['Надіслати в Telegram',tgW()]]);btns([['Залишити телефон','lead'],['Змінити відповіді','w1'],['Головне меню','start']])},
 how:function(){say('Як замовити: 1) оберіть товар у прайсі або зберіть біг-бег у конфігураторі й натисніть «У кошик»; 2) відкрийте кошик, вкажіть телефон і місто; 3) надішліть заявку — менеджер порахує ціну з доставкою й відповість.');btns([['Підібрати разом зі мною','w1'],['Відкрити прайс','price'],['Зв’язатися з менеджером','contact']])},
 faq:function(){var q=[].slice.call(document.querySelectorAll('#faqs details summary')).map(function(x,i){return [x.textContent.trim(),'fq:'+i]});if(!q.length){go('faq');say('Відповіді — у розділі «Часті питання».');return btns([['Головне меню','start']])}say('Оберіть питання:');btns(q.concat([['Головне меню','start']]))},
 bigbag:function(){say('Що засипаєте?');
  var k=PRODS.slice(0,9).map(function(p){return [p,'prod:'+p]});k.push(['Інше','prodother']);btns(k)},
 prodother:function(){say('Ось конфігуратор. Сумніваєтесь — залиште номер, менеджер підкаже.');go('config');btns([['Залишити номер','lead'],['Стропи: 2/3 чи до дна?','straps']])},
 straps:function(){say('Дивіться на фото: різницю видно одразу.');open3d('cmp');btns([['Залишити номер','lead'],['Головне меню','start']])},
 sacks:function(){say('Мішки ПП: білі, кольорові й коробчаті — ціни за прайсом. Зверху можна зібрати свій мішок.');tab('sacks');btns([['Мішки з логотипом','logo'],['Залишити номер','lead']])},
 net:function(){say('Сітка: кольори й наявність — у прайсі.');tab('net');btns([['Залишити номер','lead'],['Доставка','delivery']])},
 tent:function(){say('Тенти зелені й сині. На картках видно, що накриє кожен розмір.');tab('tent');btns([['Залишити номер','lead'],['Доставка','delivery']])},
 price:function(){say('Ціни з ПДВ. Який товар?');btns([['Біг-беги','tab:bigbag'],['Мішки ПП','tab:sacks'],['Сітка','tab:net'],['Тенти','tab:tent']]);go('price')},
 delivery:function(){say('По всій Україні — Новою поштою або нашим транспортом, також самовивіз зі складів у Кам’янському. Возимо й у країни ЄС. Вартість порахуємо під ваше місто. Яке місто?');go('delivery');wait='city';btns([['Підібрати й замовити','w1'],['Головне меню','start']])},
 contact:function(){say('Менеджер Олександр на зв’язку Пн–Пт 9–17.');
  linkbtns([['Telegram-бот',window.OP_BOT],['Telegram менеджера','https://t.me/olexandr_omegaplast'],['Viber','viber://chat?number=%2B380688585073'],['Подзвонити','tel:+380688585073']]);btns([['Залиште номер — передзвонимо','lead']])},
 bot:function(){say('У нашому Telegram-боті можна залишити заявку, отримати ціну й бачити статус замовлення.');linkbtns([['Відкрити Telegram-бот',window.OP_BOT]]);btns([['Замовити тут','w1'],['Головне меню','start']])},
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
var PRODW=[[/пшен|зерн/,'Пшениця, зерно'],[/кукуруд|кукуруз/,'Кукурудза'],[/соняш|подсолн|семечк/,'Соняшник'],[/ріпак|рапс/,'Ріпак'],[/(^|\s)со[яїюи](?=\s|$)/,'Соя'],[/ячм/,'Ячмінь'],[/греч/,'Гречка'],[/пшон|просо/,'Просо'],[/(^|\s)рис(?=\s|у|$)/,'Рис'],[/квасол|фасол/,'Квасоля'],[/горіх|орех/,'Горіх'],[/гірчиц|горчиц/,'Гірчиця'],[/льон|(^|\s)лен(?=\s|$)/,'Льон'],[/комбікорм|комбикорм/,'Комбікорм'],[/макух|жмых/,'Макуха'],[/пелет|пеллет/,'Пелети'],[/пісок|песок|щебін|щебень/,'Пісок'],[/дров|овоч|картоп|картош|цибул|(^|\s)лук(?=\s|$)/,'Дрова, овочі']];
var WET=/цукор|цукру|сахар|борошн|мук|сіль|соль|добрив|удобр|цемент|селітр|селитр/;

/* ---------- Розуміння тексту: товар, розмір, кількість, місто, телефон; пам'ятає, про що говорили ---------- */
var C={p:'',k:'',i:-1,q:0,prod:'',col:'',last:''};
var EN=function(){return document.documentElement.lang==='en'};
function T(uk,en){return EN()?en:uk}
function num(n){return Math.round(n)===n?String(n).replace(/\B(?=(\d{3})+$)/g,' '):n.toFixed(2).replace('.',',')}
var CAT={bigbag:['біг-беги','big bags'],sacks:['мішки ПП','PP sacks'],net:['сітка для овочів','vegetable nets'],tent:['тенти','tarps']};
function nm(p){return CAT[p][EN()?1:0]}
var PRX={bigbag:/біг.?бе|биг.?б[еэ]|бе[гґ]и?(?=\s|$)|б[еэ]г(?=\s|$|и|ов|ів)|мкр|big.?bag|fibc/,sacks:/міш[оке]|меш[оке]|sack/,net:/сітк|сетк|сіток|сеток|(^|\s)nets?(?=\s|$)/,tent:/тент|брезент|тарпаул|накрит|накры|tarp/};
var LIQ={bags:{n:4000,p:'sacks'},bb:{n:500,p:'bigbag'},net:{n:5000,p:'net'}};
var CITY=/(?:^|\s)(?:в|у|до|м\.?|місто|город|to)\s+([А-ЯІЇЄҐA-Z][а-яіїєґa-z'’\-]+(?:\s[А-ЯІЇЄҐ][а-яіїєґ'’\-]+)?)/;
function rowsOf(p){
 if(p==='bigbag')return (window.BIGBAGS||[]).map(function(r,i){return {k:'bb',i:i,s:r.size,pr:r.price,n:r.size+' '+T('см','cm')}});
 if(p==='net')return (window.NETS||[]).map(function(r,i){return {k:'net',i:i,s:r[0],pr:r[3],kg:r[5],c:r[1],out:r[4]==='немає',n:r[0]+' '+T('см','cm')}});
 if(p==='tent')return (window.TENTS||[]).map(function(r,i){return {k:'tent',i:i,s:r[0],pr:r[4],c:r[3],n:r[0]+' '+T('м','m')}});
 return (window.BAGS||[]).map(function(r,i){return {k:'bag',i:i,s:r[0],pr:r[2],n:r[0]+' '+T('см','cm')}}).concat((window.COLOR_BAGS||[]).map(function(r,i){return {k:'color',i:i,s:r[0],pr:r[4],c:r[1],kg:r[5],n:r[0]+' '+T('см, '+r[1],'cm, coloured')}}),(window.BOX_BAGS||[]).map(function(r,i){return {k:'box',i:i,s:r[1],pr:r[3],kg:parseInt(r[0]),n:r[1]+' '+T('см, коробчатий '+r[0],'cm, box bag '+parseInt(r[0])+' kg')}}));
}
function cur(){return C.i>=0?rowsOf(C.p).filter(function(r){return r.k===C.k&&r.i===C.i})[0]:null}
function parse(t){
 var o={},s=' '+t.toLowerCase().replace(/[’'`]/g,"'").replace(/[?!;:()]|[.,](?!\d)/g,' ').replace(/\s+/g,' ')+' ',m;
 if(m=s.match(/(?:\+?38)?[\s(]*0\d{2}[\s)\-]*\d{3}[\s\-]*\d{2}[\s\-]*\d{2}(?!\d)/)){o.phone=m[0].trim();s=s.replace(m[0],' ')}
 for(var k in PRX)if(PRX[k].test(s)){o.p=k;break}
 if(m=s.match(/(\d{1,3})\s*(?:[xх×*]|на)\s*(\d{1,3})(?:\s*(?:[xх×*]|на)\s*(\d{1,3}))?/)){o.size=[m[1],m[2],m[3]].filter(Boolean).join('×');s=s.replace(m[0],' ')}
 if(m=s.match(/(\d[\d ]*)\s*(?:кг|kg|кіл|кил)/)){o.kg=+m[1].replace(/\s/g,'');s=s.replace(m[0],' ')}
 if(m=s.match(/(\d+(?:[.,]\d+)?)\s*(?:тис|тыс|к(?=\s)|k(?=\s))/)){o.q=Math.round(parseFloat(m[1].replace(',','.'))*1000)}
 else if(m=s.match(/(\d[\d ]*)\s*(?:шт|pcs|штук|міш|меш|біг|биг|сіт|сет|тент|sack|bag|net)/))o.q=+m[1].replace(/\s/g,'');
 else if((m=s.match(/(?:^|\s)(\d{1,3}(?: \d{3})+|\d+)(?=[\s?!.,]*$)/))||(m=s.match(/(?:по|за|на|якщо|если|if|for)\s(\d+)(?=\s)/)))o.q=+m[1].replace(/\s/g,'');
 for(var i=0;i<PRODW.length;i++)if(PRODW[i][0].test(s)){o.prod=PRODW[i][1];break}
 if(/черв|красн|(^|\s)red/.test(s))o.col='червона';else if(/фіол|фиол|violet|purple/.test(s))o.col='фіолетова';else if(/койот|coyote/.test(s))o.col='койот';else if(/чорн|черн|black/.test(s))o.col='чорний';
 if(m=(' '+t).match(CITY))o.city=m[1];
 o.price=/цін|цен[аыу]|прайс|скільки кошт|сколько сто|почому|почём|почем|вартіст|стоим|грн|price|cost|how much/.test(s);
 o.s=s;return o}
function match(o){
 var rs=rowsOf(C.p).filter(function(r){return !r.out});if(!rs.length)return null;
 if(o.size){var e=rs.filter(function(r){return r.s===o.size||r.s===o.size.split('×').reverse().join('×')||(C.p==='bigbag'&&r.s.indexOf(o.size)===0)});if(o.col)e=e.filter(function(r){return r.c===o.col}).concat(e);return e[0]||null}
 if(o.col){var c=rs.filter(function(r){return r.c===o.col});if(c.length)return c[0]}
 if(o.kg&&C.p==='net'){var g=rs.filter(function(r){return r.kg>=o.kg});return g[0]||null}
 return null}
function total(r,q){return T('Орієнтовно: ','Approx.: ')+num(q)+' × '+num(r.pr)+' = '+num(Math.round(r.pr*q))+T(' грн з ПДВ, без доставки.',' UAH incl. VAT, without delivery.')}
function bigQ(){for(var x in LIQ)if(LIQ[x].p===C.p&&C.q>=LIQ[x].n)return true;return false}
function offer(){
 var r=cur(),l=[];
 if(r&&C.q)l.push([T('Додати в кошик: ','Add to cart: ')+num(C.q)+T(' шт',' pcs'),'cadd']);
 if(!C.q)l.push([T('Вказати кількість','Set quantity'),'cqty']);
 l.push([T('Замовити','Order'),'corder']);if(C.p)l.push([T('Дивитись прайс','See prices'),'tab:'+C.p]);l.push([T('Доставка','Delivery'),'cdel']);btns(l)}
function talkPrice(){
 var r=cur();
 if(r){say(cap(nm(C.p))+' '+r.n+': '+num(r.pr)+T(' грн за 1 шт з ПДВ.',' UAH each incl. VAT.')+(C.q?' '+total(r,C.q):''))}
 else{var rs=rowsOf(C.p),lo=Math.min.apply(null,rs.map(function(x){return x.pr}));
  say(cap(nm(C.p))+T(': від ',': from ')+num(lo)+T(' грн за 1 шт з ПДВ.',' UAH each incl. VAT.')+(C.q?' '+T('За ','For ')+num(C.q)+T(' шт: від ',' pcs: from ')+num(Math.round(lo*C.q))+T(' грн без доставки.',' UAH without delivery.'):''));}
 if(bigQ())say(T('Це велике замовлення: менеджер порахує індивідуальну ціну.','This is a large order: the manager will quote an individual price.'));
 offer()}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
/* Прості питання. Кожна відповідь лише з того, що підтверджено */
var FACT=[
 [/термін|срок|коли буде|когда буд|швидко|быстро|скільки чекат|how long|lead time|when /,function(){return T('Термін менеджер назве, коли уточнить наявність і ваш обсяг.','The manager will confirm timing after checking stock and your volume.')}],
 [/оплат|рахунок|счет|счёт|передоплат|предоплат|безготів|безнал|pay|invoice/,function(){return T('Працюємо з ПДВ. Умови оплати узгоджуємо під ваше замовлення.','We work with VAT. Payment terms are agreed for your order.')}],
 [/пдв|ндс|vat/,function(){return T('Так, усі ціни на сайті з ПДВ.','Yes, all prices on the site include VAT.')}],
 [/сертиф|паспорт як|паспорт кач|документ|деклара|експорт|экспорт|за кордон|за границ|iso|certif|export|document/,function(){return T('На біг-беги надаємо паспорт якості. Для експорту напишіть країну й товар: менеджер перевірить, які документи потрібні та що є.','We provide a quality passport for big bags. For export, tell us the country and the goods: the manager will check which documents are needed and available.')}],
 [/знижк|скидк|дешевш|дешевл|торг|discount|cheaper/,function(){return T('Від 500 біг-бегів, 4 000 мішків або 5 000 сіток ціну рахуємо індивідуально.','From 500 big bags, 4,000 sacks or 5,000 nets we quote individually.')}],
 [/зраз|образ[еец]|sample/,function(){return T('Про зразок домовтеся з менеджером: він підкаже, що є.','Please ask the manager about a sample.')}],
 [/витрим|выдерж|вантажопід|грузопод|навантаж|нагруз|capacity|strength/,function(){return T('Напишіть менеджеру, що і скільки кілограмів засипаєте: він підбере варіант і підтвердить навантаження.','Tell the manager what you pack and the weight: he will match an option and confirm the load.')}],
 [/мінімал|минимал|від скільки|от скольки|minimum/,function(){return T('Біг-беги від 10 шт, мішки від 100 шт. Щодо сітки й тентів уточніть у менеджера.','Big bags from 10 pcs, sacks from 100 pcs. For nets and tarps please ask the manager.')}],
 [/адрес|де ви|где вы|склад|знаходит|находит|address|where are/,function(){return T('Склади в Кам’янському: вул. Цементна, 2 і вул. Тритузна, 25. Перед приїздом зателефонуйте менеджеру.','Warehouses in Kamianske: 2 Tsementna St. and 25 Trytuzna St. Please call before you come.')}],
 [/графік|график|працює|работаете|години|часы|hours|open/,function(){return T('Менеджер на зв’язку Пн–Пт, 9:00–17:00. Заявку можна залишити будь-коли.','The manager is available Mon–Fri, 9:00–17:00. You can leave a request any time.')}]
];
function delTalk(){say(C.city?T('Місто доставки: '+C.city+'. ','Delivery city: '+C.city+'. ')+T('Вартість порахуємо під ваш обсяг.','The cost depends on your volume.'):T('Возимо по всій Україні, також є самовивіз із Кам’янського. Яке у вас місто?','We deliver across Ukraine; pickup in Kamianske is also possible. What is your city?'));if(!C.city)wait='ccity';else offer()}
function setCity(c){C.city=c;lead.city=c;W.city=c;var f=form();if(f)f.city=c;window.__opAPI.keep()}
function order(){var A=window.__opAPI;if(!A.cart()&&C.p){var r=cur();A.quick(C.p,[r?r.n:'',C.prod?T('під ','for ')+C.prod.toLowerCase():''].filter(Boolean).join(', '),C.q||'')}
 say(T('Відкриваю замовлення. Залишиться телефон та ім’я.','Opening the order. Just add your phone and name.'));setTimeout(function(){closeBox();A.open()},900)}
function ctxRun(a){
 if(a==='cadd'){var r=cur();window.__opAPI.add(r.k,r.i,C.q);say(T('Додав у кошик: ','Added to cart: ')+r.n+', '+num(C.q)+T(' шт.',' pcs.'));return btns([[T('Оформити замовлення','Checkout'),'corder'],[T('Додати ще товар','Add another product'),'w1']]),true}
 if(a==='cqty'){wait='cq';say(T('Скільки штук потрібно?','How many do you need?'));return true}
 if(a==='corder'){order();return true}
 if(a==='cdel'){delTalk();return true}
 if(a.indexOf('ci:')===0){var p=a.split(':');C.k=p[1];C.i=+p[2];talkPrice();return true}
 return false}
function think(t){
 var o=parse(t),known=false;
 if(o.phone){lead.phone=o.phone;var f=form();if(f)f.phone=o.phone;window.__opAPI.keep()}
 if(o.city)setCity(o.city);
 if(!o.p&&o.prod&&!C.p)o.p='bigbag';
 if(!o.p&&o.size&&!C.p)o.p=o.size.split('×').length===3?'bigbag':'sacks';
 if(!o.p&&o.col&&!C.p)o.p=/чорн|койот/.test(o.col)?'sacks':'net';
 if(o.p&&o.p!==C.p){C.p=o.p;C.i=-1;C.k='';C.q=0;C.prod=''}
 if(o.q)C.q=o.q;if(o.prod)C.prod=o.prod;
 if(C.p&&(o.size||o.col||(o.kg&&C.p==='net'))){var r=match(o);
  if(r){C.k=r.k;C.i=r.i}
  else if(o.size){C.i=-1;say(T('Розміру '+o.size+' у прайсі немає. Менеджер уточнить у виробництва, чи зможемо пошити.','Size '+o.size+' is not in the price list. The manager will check with production.'));offer();return true}}
 if(/статус|(^|\s)бот(?=\s|а|і|у|е)|де моє замов|где мой заказ|повторити замов|повторить заказ|order status|telegram bot/.test(o.s)){FLOWS.bot();return true}
 for(var i=0;i<FACT.length;i++)if(FACT[i][0].test(o.s)){say(FACT[i][1]());if(C.p)offer();else btns([[T('Підібрати товар','Choose a product'),'w1'],[T('Замовити','Order'),'corder']]);return true}
 if(/передзвон|перезвон|наберіть|наберите|call me/.test(o.s)){if(!C.p)window.__opAPI.quick('call','','1');order();return true}
 if(/замов|заказ|купи|оформ|беру|order|buy/.test(o.s)&&!/^\s*як |^\s*как |how/.test(o.s)&&(C.p||o.phone)){order();return true}
 if(/достав|відправ|отправ|самовив|самовыв|deliver|ship/.test(o.s)||(o.city&&!o.p&&!o.price)){delTalk();return true}
 if(o.prod&&C.p==='bigbag'){var b=$('#prods [data-prod="'+o.prod+'"]');if(b&&!b.classList.contains('on'))b.click();say(T('Під «'+o.prod.toLowerCase()+'» верх і дно вже виставив у конфігураторі. Розмір підберемо під вашу вагу.','The top and bottom are set for your product. We will match the size to your weight.'));talkPrice();return true}
 if(o.p||o.size||o.col||(C.p&&(o.price||o.q||o.kg))){
  if(C.p==='sacks'&&o.kg&&C.i<0){var rs=rowsOf('sacks').filter(function(r){return r.kg===o.kg});if(rs.length){say(T('На '+o.kg+' кг є такі:','For '+o.kg+' kg we have:'));btns(rs.slice(0,4).map(function(r){return [r.n+' · '+num(r.pr)+T(' грн',' UAH'),'ci:'+r.k+':'+r.i]}));return true}}
  talkPrice();return true}
 if(o.phone){say(T('Записав номер. Що вам потрібно?','Got your number. What do you need?'));btns([[T('Просто передзвоніть','Just call me'),'ccall']].concat(MAIN.slice(1,5)));return true}
 if(o.price){say(T('Ціна якого товару цікавить?','Which product price do you need?'));btns(MAIN.slice(1,5).map(function(x){return [x[0],'cp:'+x[1]]}));return true}
 if(/дякую|спасибі|спасибо|thank/.test(o.s)){say(T('Будь ласка! Якщо щось іще, пишіть.','You are welcome!'));return true}
 if(/^\s*(так|да|ага|ок|добре|хорошо|давай|давайте|yes)\s*$/.test(o.s)&&C.p){if(cur()&&C.q)ctxRun('cadd');else order();return true}
 return false}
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
var AV='avatar-s.webp';
var fab=document.createElement('button');fab.className='hb-fab';fab.type='button';fab.setAttribute('aria-label','Помічник: допомогти з вибором');
fab.innerHTML='<img src="'+AV+'" alt=""><i></i><span>Помічник</span>';
var box=document.createElement('div');box.className='hb';box.setAttribute('role','dialog');box.setAttribute('aria-label','Помічник');
box.innerHTML='<div class="hb-h"><img src="'+AV+'" alt=""><div><b>Помічник Омега Пласт</b><small>менеджер на зв’язку Пн–Пт 9–17</small></div><button type="button" class="hb-r" data-rs title="Почати спочатку" aria-label="Почати спочатку"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg></button><button type="button" data-x aria-label="Закрити">×</button></div><div class="hb-m" id="hbm" aria-live="polite"></div><form class="hb-f" id="hbf"><input id="hbi" placeholder="Напр.: 500 сіток на 30 кг у Полтаву" autocomplete="off"><button aria-label="Надіслати">➤</button></form>';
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
 say('Під «'+p+'» верх і дно вже виставлено в конфігураторі. Розмір підберемо під вашу вагу.');
 btns([['Стропи: 2/3 чи до дна?','straps'],['У кошик','addbb'],['Залишити номер','lead']])}
function run(a){
 clearQ();
 if(a==='cask'||a==='ccall'){var qf=form();if(qf&&a==='cask')qf.note=lead.q||'';window.__opAPI.keep();if(!window.__opAPI.cart())window.__opAPI.quick('call','','1');closeBox();return window.__opAPI.open()}
 if(a.indexOf('cp:')===0){C.p=a.slice(3);C.i=-1;return talkPrice()}
 if(ctxRun(a))return;
 if(a==='lead'&&!window.__opAPI.cart()&&!W.p&&C.p)return order();
 if(a.indexOf('wp:')===0||a.indexOf('tab:')===0){C.p=a.split(':')[1];C.i=-1;C.q=0}
 if({bigbag:1,sacks:1,net:1,tent:1}[a]){C.p=a;C.i=-1;C.q=0}
 if(a.indexOf('wbb:')===0||a.indexOf('prod:')===0)C.prod=a.split(':')[1];
 if(a.indexOf('prod:')===0)return pickProd(a.slice(5));
 if(a.indexOf('tab:')===0){tab(a.slice(4));say('Ось прайс.');return btns([['Залишити номер','lead'],['Головне меню','start']])}
 if(a.indexOf('wp:')===0){W={p:a.slice(3)};return FLOWS[{bigbag:'w2bb',sacks:'w2sk',net:'w2net',tent:'w2tent'}[W.p]]()}
 if(a.indexOf('wbb:')===0){var pr=a.slice(4);W.what=pr?'під '+pr.toLowerCase():'';if(pr){var pb=$('#prods [data-prod="'+pr+'"]');if(pb)pb.click()}go('config');say(pr?'Під «'+pr+'» верх і дно вже виставлено в конфігураторі. Розмір підберемо під вашу вагу.':'Конфігуратор відкрито: оберіть верх і дно. Сумніваєтесь — менеджер підкаже.');btns([['Що таке фартух і клапан?','wexp'],['Далі: кількість','w3']]);return}
 if(a==='wexp'){say('Верх: відкритий — засипати зверху; фартух — тканинна «спідниця», зав’язується; верхній клапан — рукав, захищає від пилу. Низ: глухе дно — розрізають при розвантаженні; нижній клапан — висипати порціями. Стропи до дна тримають рівну форму.');return btns([['Далі: кількість','w3'],['Стропи: 2/3 чи до дна?','straps']])}
 if(a.indexOf('wsk:')===0){var v=a.slice(4);W.what={'55×105':'55×105 см','55×90':'55×90 см',color:'кольорові',box:'коробчаті',own:'свій розмір'}[v];tab('sacks');if(v==='color'||v==='box'){var fb=$('#pane [data-skf="'+v+'"]');if(fb)fb.click()}
  say(v==='own'?'Напишіть розмір і що пакуєте: менеджер уточнить у виробництва й порахує ціну.':'Відкрив прайс мішків — '+W.what+'. Ціни на картках з ПДВ.');return FLOWS.w3()}
 if(a.indexOf('wtn:')===0){var t=a.slice(4);W.what=t==='фура'?'для фури 13,6 м':t==='палети'?'для палет':'';tab('tent');
  say(t==='фура'?'Фуру 13,6 м повністю накриє тент 14×20 м. Тент 12×18 накриє верх, але торці не закриє до низу.':'Відкрив тенти: на кожному фото видно масштаб. Тент має звисати з боків хоча б на 1 м.');return FLOWS.w3()}
 if(a.indexOf('wq:')===0){W.q=a.slice(3);if(/\+/.test(W.q))say('Це велике замовлення — ціну порахуємо індивідуально.');return FLOWS.w4()}
 if(a.indexOf('wd:')===0){W.d=a.slice(3);if(W.d==='самовивіз'){W.city='';say('Склади: вул. Цементна, 2 і вул. Тритузна, 25, Кам’янське.');return FLOWS.w5()}wait='wcity';say(W.d==='в ЄС'?'Яка країна й місто?':'Яке місто доставки?');return}
 if(a.indexOf('fq:')===0){var d=document.querySelectorAll('#faqs details')[+a.slice(3)];if(d){var ans=d.querySelector('p');say(ans?ans.textContent.trim():'');}return btns([['Інше питання','faq'],['Підібрати й замовити','w1'],['Головне меню','start']])}
 if(a==='addbb'){var b=$('[data-go="addbb"]');if(b)b.click();say('Додано в кошик.');return btns([['Оформити заявку','lead'],['Головне меню','start']])}
 (FLOWS[a]||FLOWS.start)();
}
function form(){return (typeof window.__opForm==='function')?window.__opForm():null}
function finishLead(){
 if(W.p&&!window.__opAPI.cart())window.__opAPI.quick(W.p,[W.what,W.q?'кількість: '+W.q+' шт':''].filter(Boolean).join(', '),'0');window.__opAPI.keep();var f=form();if(f){f.name=lead.name||f.name;f.phone=lead.phone;f.city=lead.city||f.city;if(W.p&&'note' in f&&!f.note)f.note='Підбір у помічнику: '+sumW()}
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
 if(wait==='cq'){var nq=parse(t).q||+t.replace(/\D/g,'');if(nq){wait='';C.q=nq;return talkPrice()}wait=''}
 if(wait==='ccity'){wait='';if(!parse(t).p&&t.length<40&&!/\?/.test(t)){setCity(t.replace(/^(в|у|до|м\.)\s+/i,''));return delTalk()}}
 if(think(t))return;
 for(var i=0;i<PRODW.length;i++)if(PRODW[i][0].test(s))return pickProd(PRODW[i][1]);
 if(WET.test(s)){say('Тут потрібен вкладиш від вологи. Менеджер підкаже розмір.');return btns([['Вкладиш у конфігураторі','liner'],['Залишити номер','lead']])}
 for(i=0;i<INTENTS.length;i++)if(INTENTS[i][0].test(s))return run(INTENTS[i][1]);
 lead.q=t;say(T('Не хочу вигадувати. Передати це питання менеджеру? Він відповість телефоном.','I would rather not guess. Shall I pass this question to the manager?'));btns([[T('Так, передати','Yes, pass it on'),'cask'],[T('Обрати товар','Choose a product'),'w1'],[T('Подзвонити самому','Contacts'),'contact']]);
}
function restart(){C={p:'',k:'',i:-1,q:0,prod:'',col:'',last:''};gen++;queue=Promise.resolve();M.innerHTML='';wait='';lead={};W={};var i=$('#hbi',box);if(i)i.value='';started=true;FLOWS.start()}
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

/* 3D-модуль вантажиться тільки на вимогу */
var l3=null;
function load3d(cb){if(window.Bag3D)return cb();if(l3){l3.push(cb);return}l3=[cb];var s=document.createElement('script');s.src='bag3d.js?v=23';s.onload=function(){l3.forEach(function(f){f()})};document.body.appendChild(s)}
window.__load3d=load3d;
window.OPHelper={open:openBox,close:closeBox};
})();
