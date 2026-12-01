(function(){
 var page=(location.pathname.split('/').pop()||'index.html');
 document.querySelectorAll('.ic-nav a').forEach(function(a){if(a.getAttribute('href')===page)a.classList.add('active')});
 var t=document.querySelector('.ic-header__toggle'),n=document.getElementById('icMainNav');
 if(t&&n)t.addEventListener('click',function(){var o=!n.classList.contains('is-open');n.classList.toggle('is-open',o);t.setAttribute('aria-expanded',o)});
 var hd=document.querySelector('.ic-header');
 window.addEventListener('scroll',function(){hd&&hd.classList.toggle('is-scrolled',window.scrollY>8)});
 document.querySelectorAll('.carousel').forEach(function(c){
  var items=c.querySelectorAll('.carousel-item'),i=0;if(!items.length)return;
  function go(k){items[i].classList.remove('active');i=(k+items.length)%items.length;items[i].classList.add('active')}
  var p=c.querySelector('.carousel-control-prev'),x=c.querySelector('.carousel-control-next');
  p&&p.addEventListener('click',function(){go(i-1)});x&&x.addEventListener('click',function(){go(i+1)});
  setInterval(function(){if(!document.hidden)go(i+1)},4500);
 });
 var book='https://www.igi-global.com/book/converting-ideas-innovation-lean-canvas/313179';
 document.querySelectorAll('button').forEach(function(b){if(/Learn more|View all books/i.test(b.textContent))b.addEventListener('click',function(){window.open(book,'_blank')})});
 var y=document.querySelector('.ic-footer__bottom p');if(y)y.innerHTML=y.innerHTML.replace(/\d{4}/,new Date().getFullYear());
})();