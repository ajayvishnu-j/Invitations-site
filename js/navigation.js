(function(){const burger=document.querySelector('.burger'),nav=document.querySelector('.nav nav');
burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
/* smooth page transition */
document.querySelectorAll('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||a.target==='_blank')return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=a.getAttribute('href'),400)}));
window.addEventListener('pageshow',()=>document.body.classList.remove('leaving'));})();