(function(){const boxes=document.querySelectorAll('[data-countdown]');if(!boxes.length)return;
const target=new Date(WEDDING.dateISO).getTime(),p=n=>String(n).padStart(2,'0');
function tick(){let d=Math.max(0,target-Date.now());const v={d:Math.floor(d/864e5),h:Math.floor(d/36e5)%24,m:Math.floor(d/6e4)%60,s:Math.floor(d/1e3)%60};
boxes.forEach(b=>Object.keys(v).forEach(k=>b.querySelector('[data-u="'+k+'"]').textContent=p(v[k])))}
tick();setInterval(tick,1000)})();