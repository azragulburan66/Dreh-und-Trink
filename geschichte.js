const products = [
  ["Kirsche", "Kirsche", "#ff9ca8"],
  ["Apfel", "Apfel", "#b8e77b"],
  ["Cola Mix", "Colamix", "#e7bd91"],
  ["Waldbeere", "Waldbeere", "#92d7ff"],
  ["Erdbeere", "Erdbeere", "#ffb2a5"],
  ["Himbeere", "Himbeere", "#f9a9d9"],
];
const bottle = (i) => "assets/" + products[i][1] + ".png";
const img = (i) => `<img src="${bottle(i)}" alt="${products[i][0]}">`;
document.querySelectorAll(".logo").forEach((e) => (e.src = "assets/logo.png"));
document.querySelectorAll("[data-bottle]").forEach((e) => (e.src = bottle(+e.dataset.bottle)));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const offer =
  "<span><b>Neujahr 2027</b> ✦ <strong>0,89 €</strong> statt <s>1,19 €</s> pro Flasche ✦</span>";
document.querySelector("#offerBelt").innerHTML = offer.repeat(16);
const menu = document.querySelector("#menu"),
  nav = document.querySelector("#nav");
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("show"));
nav.querySelectorAll("a").forEach(
  (a) =>
    (a.onclick = () => {
      nav.classList.remove("show");
      menu.setAttribute("aria-expanded", "false");
    }),
);
document.querySelector("#newsletter").onsubmit = (e) => {
  e.preventDefault();
  document.querySelector("#message").textContent =
    "Die Anmeldung ist noch nicht verfügbar. Deine Daten wurden nicht gesendet.";
  e.target.reset();
};

const $ = s => document.querySelector(s);
const clamp = n => Math.max(0, Math.min(1, n));
$('#choices').innerHTML = [0,1,3,4].map(i => `
  <div class="col-6 col-lg-3">
    <article class="product" style="--c:${products[i][2]}">
      <a href="index.html#sorten"><span class="float-pack"><img class="accent" alt="" src="assets/fruit${i}.${i===1?'webp':'png'}">${img(i)}</span><h3>${products[i][0]}</h3>
      <div class="price">0,89 € · 200 ml</div></a>
    </article>
  </div>`).join('');

const traveller = $('#traveller'), start = $('.start'), end = $('.end');
const rail = $('.strip'), gallery = $('.album');
const film = $('#film'), blurFilm = $('.blurred'), play = $('.play');
let manual = false, last = 0, frame = 0;
function scrollScene(){
  frame = 0;
  const h = innerHeight;
  $('.navbar').classList.toggle('nav-away',scrollY>110 && scrollY>last && !nav.classList.contains('show'));
  last = scrollY;
  if(reduced.matches) return;
  const a = start.getBoundingClientRect(), b = end.getBoundingClientRect();
  if(b.width){
    const dy = b.top + b.height/2 - a.top - a.height/2;
    const t = clamp((h/2-a.top-a.height/2)/dy);
    const ease = t*t*(3-2*t);
    traveller.style.transform = `translate(${(b.left-a.left)*ease}px,${dy*t}px) rotate(${-14+28*t}deg)`;
  } else traveller.style.transform = 'none';
  const box = gallery.getBoundingClientRect();
  const p = clamp(-box.top/(box.height-h));
  rail.style.transform = `translateX(${(rail.scrollWidth-gallery.clientWidth)*(p-1)}px)`;
  const y = $('.movie').getBoundingClientRect().top;
  if(!manual && Math.abs(y)<h && film.duration){
    const time = .1 + 6*clamp((h-y)/(2*h));
    for(const v of [film,blurFilm]) if(v.readyState && Math.abs(time-v.currentTime)>.045) v.currentTime=time;
  }
}
function schedule(){if(!frame) frame=requestAnimationFrame(scrollScene)}
for(const event of ['load','resize','scroll']) window.addEventListener(event,schedule,{passive:true});
for(const v of [film,blurFilm]) v.addEventListener('loadedmetadata',schedule);
document.fonts.ready.then(schedule);
schedule();
play.onclick=()=>{
  manual=true;
  film.currentTime=blurFilm.currentTime=0;
  film.controls=true;film.muted=false;
  film.play().catch(()=>{play.hidden=false});
};
film.onplay=()=>{manual=true;play.hidden=true;blurFilm.currentTime=film.currentTime;blurFilm.play().catch(()=>{})};
film.onpause=()=>blurFilm.pause();
film.onseeked=()=>{if(manual && Math.abs(blurFilm.currentTime-film.currentTime)>.2)blurFilm.currentTime=film.currentTime};
film.onended=()=>{manual=false;film.controls=false;film.muted=true;play.hidden=false;schedule()};
new IntersectionObserver(([e])=>{if(!e.isIntersecting && manual){film.pause();manual=false;play.hidden=false;film.controls=false;film.muted=true}}).observe(film);

const glass=$('.glass');
// Coordinates follow the visible outline of the cherry bottle in the product photo.
function fillBottle(){
  if(glass.classList.contains('busy'))return;
  if(reduced.matches){$('.again').hidden=true;return}
  glass.classList.add('busy');
  const ctx=glass.querySelector('canvas').getContext('2d');
  const shape=new Path2D('M146 185 L194 185 Q195 269 209 326 C224 388 197 421 211 469 L216 561 Q217 581 201 582 L139 582 Q123 581 124 561 L129 469 C143 421 116 388 131 326 Q145 269 146 185Z');
  const shine=ctx.createLinearGradient(124,0,216,0);
  for(const [x,c] of [[0,'#9e13374d'],[.18,'#ffffff75'],[.29,'#ffffff06'],[.71,'#ffffff00'],[.96,'#a2003438']])shine.addColorStop(x,c);
  const spots=[];
  for(let row=0;row<22;row++){
    const y=569-row*17.4;
    const count=y>462?4:y>385?3:y>310?4:y>269?3:2;
    for(let j=0;j<count;j++){
      const k=row%2?count-1-j:j;
      spots.push([170+(k-(count-1)/2)*20,y+2*Math.sin(j+row)]);
    }
  }
  const cherry=ctx.createRadialGradient(-4,-5,1,0,0,11);
  cherry.addColorStop(0,'#ffac94');cherry.addColorStop(.25,'#fa3349');
  cherry.addColorStop(.7,'#c9002e');cherry.addColorStop(1,'#680726');
  function drawCherry(x,y,angle,size){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size,size);
    ctx.beginPath();ctx.moveTo(0,-5);ctx.quadraticCurveTo(-2,-15,7,-21);
    ctx.lineWidth=1.6;ctx.strokeStyle='#61421e';ctx.stroke();
    ctx.beginPath();ctx.ellipse(1,-18,6,2.8,.45,0,2*Math.PI);ctx.fillStyle='#47812a';ctx.fill();
    ctx.beginPath();ctx.moveTo(0,-8);ctx.bezierCurveTo(-14,-14,-15,8,-2,10);
    ctx.bezierCurveTo(13,13,16,-14,0,-8);ctx.fillStyle=cherry;ctx.fill();ctx.restore();
  }
  const startTime=performance.now(), lastLanding=spots.length*62+990;
  function paint(now){
    const t=now-startTime;
    ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,340,590);
    ctx.fillStyle='#fff9f2aa';ctx.fill(shape);
    ctx.strokeStyle='#b43b55';ctx.lineWidth=2.5;ctx.stroke(shape);
    ctx.save();ctx.clip(shape);
    const level=clamp((t-970)/(lastLanding-900));
    ctx.fillStyle='#da003f91';ctx.fillRect(120,587-399*level,100,410);
    ctx.restore();
    for(let i=0;i<spots.length;i++){
      const elapsed=t-i*62;if(elapsed<0)break;
      const [x,y]=spots[i], side=i%2?1:-1;
      const entry=clamp(elapsed/490), drop=clamp((elapsed-490)/490);
      const dx=side*(37+58*Math.abs(Math.sin(i*4)));
      const landing=Math.max(0,elapsed-980);
      const px=170+dx*(1-entry)**2+(x-170)*drop**3;
      const py=-30+215*entry**2+(y-185)*(.4*drop+.6*drop**2)-7*Math.abs(Math.sin(landing*.022))*Math.exp(-landing/80);
      drawCherry(px,py,side*(1-entry)*2+Math.sin(i*2)*drop,1+(.87*(1-entry)));
    }
    ctx.fillStyle=shine;ctx.fill(shape);
    ctx.beginPath();ctx.ellipse(170,185,25,5,0,0,2*Math.PI);ctx.stroke();
    if(t<lastLanding+380){requestAnimationFrame(paint);return}
    glass.classList.remove('busy');
    $('.glass>img').animate([{transform:'scale(.85) rotate(-9deg)'},{transform:'scale(1.12) rotate(5deg)',offset:.48},{transform:'none'}],{duration:570,easing:'ease-out'});
    for(let i=0;i<10;i++){
      const spark=document.createElement('span');
      spark.textContent='✦';spark.setAttribute('aria-hidden','true');
      spark.style.cssText='position:absolute;left:45%;top:58%;color:#da003f;font-size:28px;pointer-events:none';
      glass.append(spark);
      const x=145*Math.cos(i*Math.PI/5),y=170*Math.sin(i*Math.PI/5);
      spark.animate([{transform:'scale(0)'},{opacity:1,offset:.55},{transform:'translate('+x+'px,'+y+'px) rotate(120deg)',opacity:0}],{duration:690,easing:'ease-out'}).onfinish=()=>spark.remove();
    }
  }
  requestAnimationFrame(paint);
}
$('.again').onclick=fillBottle;
const reveal=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
    if(e.target===glass)fillBottle();
    else if(!reduced.matches)e.target.animate([{opacity:0,transform:'translateY(60px) rotate(-5deg)'},{opacity:1,transform:'none'}],{duration:720,easing:'ease-out'});
    reveal.unobserve(e.target);
  }
},{threshold:.4});
document.querySelectorAll('.paper,.glass,.product').forEach(el=>reveal.observe(el));
