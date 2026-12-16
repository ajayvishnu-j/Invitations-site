/* ===== EDIT YOUR WEDDING DETAILS HERE ===== */
const WEDDING = {
  bride: "Meenakshi", groom: "Karthik", brideShort: "Meenakshi", groomShort: "Karthik",
  brideFamily: "Daughter of Mr. & Mrs. Bride Father", groomFamily: "Son of Mr. & Mrs. Groom Father",
  dateText: "Sunday, 14 February 2027", dateISO: "2027-02-14T09:30:00",
  venue: "Sri Venkateswara Kalyana Mandapam", address: "12, Temple Street, Coimbatore, Tamil Nadu",
  city: "Coimbatore",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Coimbatore",
  whatsapp: "919999999999",
  brideContactName: "Mr. Bride Father", brideContactPhone: "+91 99999 00001",
  groomContactName: "Mr. Groom Father", groomContactPhone: "+91 99999 00002",
  ev0Date: "Friday, 12 February 2027", ev0Venue: "Bride's Residence",
  ev1Date: "Friday, 12 February 2027", ev1Venue: "Bride's Residence",
  ev2Date: "Saturday, 13 February 2027", ev2Venue: "Grand Banquet Hall",
  ev3Date: "Sunday, 14 February 2027", ev3Venue: "Sri Venkateswara Kalyana Mandapam",
  ev4Date: "Sunday, 14 February 2027", ev4Venue: "Royal Gardens Hall",
  introLines: ["With the blessings of the Almighty", "And the love of our elders", "Two hearts, two families,", "One beautiful beginning...", "Welcome to our wedding"]
};
document.querySelectorAll('[data-w]').forEach(e=>{if(e.dataset.w)e.textContent=WEDDING[e.dataset.w]||''});
document.querySelectorAll('[data-wa]').forEach(a=>{a.href='https://wa.me/'+WEDDING.whatsapp+'?text='+encodeURIComponent('Hello! We would love to attend the wedding of '+WEDDING.bride+' & '+WEDDING.groom+' on '+WEDDING.dateText+'. RSVP: Yes')});
document.querySelectorAll('[data-map]').forEach(a=>a.href=WEDDING.mapUrl);
document.querySelectorAll('[data-tel]').forEach(a=>{const n=WEDDING[a.dataset.tel];a.textContent=n;a.href='tel:'+n.replace(/\s/g,'')});
document.title=WEDDING.bride+' & '+WEDDING.groom+' | Wedding Invitation';
/* scroll reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
/* editable bio placeholder behaviour */
document.querySelectorAll('.editable').forEach(b=>{const ph=b.dataset.ph;b.style.fontStyle='italic';
 b.addEventListener('focus',()=>{if(b.textContent.trim()===ph){b.textContent='';b.style.fontStyle='normal'}});
 b.addEventListener('blur',()=>{if(!b.textContent.trim()){b.textContent=ph;b.style.fontStyle='italic'}})});
/* opening screen: lines roll up from the bottom, line by line */
const intro=document.getElementById('intro');
if(intro){const box=document.getElementById('introLines');let i=0,t;
 const end=()=>{clearInterval(t);intro.classList.add('done');setTimeout(()=>intro.remove(),1200)};
 const next=()=>{if(i>=WEDDING.introLines.length){setTimeout(end,1400);clearInterval(t);return}
  const p=document.createElement('p');p.textContent=WEDDING.introLines[i++];box.appendChild(p);
  if(box.children.length>4)box.removeChild(box.firstChild)};
 next();t=setInterval(next,1300);document.getElementById('skip').onclick=end;}