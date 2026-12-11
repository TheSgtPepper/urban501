(function(){var b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Close':'Menu';});}
var d=document.getElementById('lb');if(!d||typeof d.showModal!=='function')return;var im=d.querySelector('img');
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.lb-link');if(a){e.preventDefault();im.src=a.getAttribute('data-full')||a.href;im.alt=(a.querySelector('img')||{}).alt||'';d.showModal();}
else if(e.target===d||e.target.hasAttribute('data-close')){d.close();}});
d.addEventListener('close',function(){im.removeAttribute('src');});})();