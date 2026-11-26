(function(){
  var top=document.getElementById('top'),b=document.body,burger=document.getElementById('burger');
  function sc(){top.classList.toggle('scrolled',window.scrollY>30)}
  sc();window.addEventListener('scroll',sc,{passive:true});
  burger.addEventListener('click',function(){var o=b.classList.toggle('menu-open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu')});
  document.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){b.classList.remove('menu-open');burger.setAttribute('aria-expanded','false')})});
  // aktywna pozycja menu
  var linki=[].slice.call(document.querySelectorAll('.menu a'));
  var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){linki.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+x.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
  ['dieta','mental','o-mnie','blog','kontakt'].forEach(function(id){var el=document.getElementById(id);if(el)io.observe(el)});
  // przewijanie mysza (przeciaganie)
  document.querySelectorAll('.galeria,.tasma').forEach(function(el){
    var d=false,x0=0,s0=0,ruch=0;
    el.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;d=true;ruch=0;x0=e.clientX;s0=el.scrollLeft;el.style.scrollSnapType='none';el.style.cursor='grabbing'});
    window.addEventListener('pointermove',function(e){if(!d)return;ruch=e.clientX-x0;el.scrollLeft=s0-ruch});
    window.addEventListener('pointerup',function(){if(!d)return;d=false;el.style.scrollSnapType='';el.style.cursor=''});
  });
  document.querySelectorAll('.strzalki button').forEach(function(bt){bt.addEventListener('click',function(){var t=document.getElementById('tasma');t.scrollBy({left:bt.dataset.kier*Math.min(440,t.clientWidth*.85),behavior:'smooth'})})});
  var f=document.getElementById('formularz');
  f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('info').textContent='To podgląd strony - formularz zacznie wysyłać wiadomości na docelowej stronie.'});
  document.getElementById('rok').textContent=new Date().getFullYear();
})();
