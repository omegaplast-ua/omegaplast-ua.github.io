/* Мобільна версія: підсвічує розділ у верхньому рядку і закриває меню після вибору */
(function(){
  var nav=document.getElementById('qnav');if(!nav)return;
  var links=[].slice.call(nav.querySelectorAll('a[href^="#"]:not([data-helper])'));
  var mq=window.matchMedia('(max-width:600px)');
  function setOn(id){
    links.forEach(function(a){
      var on=a.getAttribute('href')==='#'+id;
      if(on&&!a.classList.contains('on')&&mq.matches){
        var l=a.offsetLeft-16,r=l+a.offsetWidth+32;
        if(l<nav.scrollLeft||r>nav.scrollLeft+nav.clientWidth)nav.scrollTo({left:Math.max(0,l),behavior:'smooth'});
      }
      a.classList.toggle('on',on);
    });
  }
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))}).filter(Boolean).sort(function(a,b){return a.compareDocumentPosition(b)&4?-1:1});
  function pick(){
    var y=window.innerHeight*0.35,cur='';
    secs.forEach(function(s){if(s.getBoundingClientRect().top<=y)cur=s.id});
    setOn(cur);
  }
  var t=false;
  window.addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(function(){t=false;pick()})}},{passive:true});
  pick();
  links.forEach(function(a){a.addEventListener('click',function(){var n=document.getElementById('nav');if(n)n.classList.remove('open')})});
})();

/* Карусель товарів на телефоні: центральна картка більша, бокові трохи менші й прозоріші, крапки під каруселлю */
(function(){
  var mq=window.matchMedia('(max-width:600px)');
  function setup(row){
    if(row.__car)return;row.__car=1;row.classList.add('car');
    var dots=document.createElement('div');dots.className='cdots';row.parentNode.insertBefore(dots,row.nextSibling);
    var tick=false;
    function upd(){tick=false;if(!mq.matches)return;
      var kids=[].slice.call(row.children),c=row.scrollLeft+row.clientWidth/2,best=0,bd=1e9;
      if(dots.children.length!==kids.length){dots.innerHTML=kids.map(function(_,i){return '<i data-i="'+i+'"></i>'}).join('')}
      kids.forEach(function(k,i){var m=k.offsetLeft+k.offsetWidth/2,d=Math.abs(m-c),r=Math.min(1,d/k.offsetWidth);
        k.style.transform='scale('+(1-r*0.08).toFixed(3)+')';k.style.opacity=(1-r*0.35).toFixed(2);if(d<bd){bd=d;best=i}});
      [].forEach.call(dots.children,function(d,i){d.classList.toggle('on',i===best)});
    }
    row.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
    dots.addEventListener('click',function(e){var i=e.target.dataset.i;if(i==null)return;var k=row.children[+i];row.scrollTo({left:k.offsetLeft-(row.clientWidth-k.offsetWidth)/2,behavior:'smooth'})});
    new MutationObserver(function(){dots.innerHTML='';upd()}).observe(row,{childList:true});
    window.addEventListener('resize',upd);setTimeout(upd,300);
  }
  function init(){[].forEach.call(document.querySelectorAll('#cards'),setup)}
  if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
})();
