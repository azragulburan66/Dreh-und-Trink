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
// Draw in the same 340 × 590 coordinate system as the final product photo.
const fruitPhoto = $('.apple-intro .cherry');
const outline = new Path2D('M148 177 Q151 223 141 270 L129 350 C126 368 141 379 131 429 Q128 440 129 460 L129 503 Q128 529 170 526 Q212 529 211 503 L211 460 Q212 440 209 429 C199 379 214 368 211 350 L199 270 Q189 223 192 177 Z');
function fillBottle(){
  if(glass.classList.contains('busy'))return;
  if(reduced.matches){$('.again').hidden=true;return}
  const ctx=glass.querySelector('canvas').getContext('2d');
  if(!ctx||!fruitPhoto.naturalWidth)return;
  glass.classList.add('busy');
  const gradient=(colors)=>{
    const g=ctx.createLinearGradient(128,0,212,0);
    colors.forEach(([offset,color])=>g.addColorStop(offset,color));
    return g;
  };
  const light=gradient([[0,'#67052366'],[.09,'#fff6'],[.21,'#fff1'],[.3,'#fff0'],[.8,'#fff0'],[.98,'#65051760']]);
  const juice=gradient([[0,'#76001c'],[.34,'#ff103a'],[.77,'#d40025'],[1,'#93001c']]);
  // Alternate the landing positions so the fruit nests into the layer below.
  const drops=[];
  for(let row=0;row<19;row++){
    const y=513-row*18;
    const n=y>430?4:y>285?3:2;
    for(let j=0;j<n;j++){
      const i=drops.length,k=row%2?n-1-j:j;
      const x=170+(k-(n-1)/2)*(n===4?18.5:20)+Math.sin(row*2)*1.5;
      drops.push({x,y:y+Math.sin(i*5)*1.5,delay:i*84+12*Math.sin(i),flight:Math.sqrt((y+45)/.0011),spin:Math.cos(i*7)*.74});
    }
  }
  const finish=drops.at(-1).delay+drops.at(-1).flight+300;
  let elapsed=0,lastFrame;
  function paint(now){
    elapsed+=lastFrame?Math.min(50,now-lastFrame):0;
    lastFrame=now;
    const t=elapsed;
    ctx.setTransform(2,0,0,2,0,0);
    ctx.clearRect(0,0,340,590);
    ctx.fillStyle='#fffaf4aa';ctx.fill(outline);
    ctx.lineWidth=2;ctx.strokeStyle='#ba4e5e99';ctx.stroke(outline);
    let level=526, ripple=0;
    for(const d of drops){
      const dt=t-d.delay;
      if(dt<0)break;
      const after=dt-d.flight;
      const bounce=after>0?Math.abs(Math.sin(after*.023))*Math.exp(-after/83):0;
      const y=after<0?-45+.0011*dt*dt:d.y-10*bounce;
      const approach=clamp((177-y)/222);
      const spread=clamp((y-180)/Math.max(1,d.y-180));
      const x=170+Math.sin(d.delay)*68*approach*approach+(d.x-170)*spread;
      const size=19+approach*17+Math.sin(d.delay)*.8;
      ctx.save();
      if(y>194)ctx.clip(outline);
      ctx.translate(x,y);ctx.rotate(d.spin+approach*1.4+bounce*.22);
      const scale=size/194;
      ctx.scale(scale,scale);
      ctx.drawImage(fruitPhoto,-191,-332);
      ctx.restore();
      if(after>0){
        const progress=clamp(after/290);
        level=Math.min(level,526-(526-d.y+9)*progress);
        ripple+=bounce;
      }
    }
    ctx.save();ctx.clip(outline);
    const fade=clamp((t-finish+450)/500);
    level=Math.max(177,level-8*fade);
    ctx.beginPath();ctx.moveTo(122,534);
    for(let x=122;x<=218;x+=2){
      ctx.lineTo(x,level+(1-fade)*(1.6+3*ripple)*Math.sin(x*.105+t*.011));
    }
    ctx.lineTo(218,534);ctx.closePath();
    ctx.fillStyle=juice;ctx.globalAlpha=.53+.47*fade;ctx.fill();
    ctx.globalAlpha=1;ctx.lineWidth=1.4;ctx.strokeStyle='#ffdbcbab';ctx.stroke();
    for(let i=0;i<24;i++){
      const y=526-(t*(.036+.01*(i%4))+i*43)%354;
      if(y<level+5)continue;
      ctx.beginPath();ctx.arc(139+i*19%62+Math.sin(i+t*.005)*3,y,.7+i%3*.6,0,2*Math.PI);
      ctx.fillStyle='#fff7';ctx.fill();
    }
    ctx.fillStyle=light;ctx.fill(outline);
    ctx.beginPath();ctx.moveTo(155,189);ctx.bezierCurveTo(156,251,139,316,137,354);
    ctx.strokeStyle='#ffffffaa';ctx.lineWidth=3;ctx.stroke();
    ctx.restore();
    ctx.beginPath();ctx.ellipse(170,177,23,4,0,0,Math.PI*2);
    ctx.strokeStyle='#b2465d';ctx.lineWidth=2;ctx.stroke();
    const p=clamp((t-finish)/440);
    glass.style.setProperty('--reveal',p*p*(3-2*p));
    if(p<1 && !reduced.matches)requestAnimationFrame(paint);
    else {
      glass.classList.remove('busy');
      glass.style.removeProperty('--reveal');
      if(!reduced.matches) $('.glass>img').animate([{transform:'none'},{transform:'translateY(-7px) rotate(2deg)'},{transform:'none'}],{duration:380,easing:'ease-out'});
    }
  }
  requestAnimationFrame(paint);
}
const slogan=$('.slogan'), word=slogan.querySelector('.drink-word');
word.replaceChildren(...Array.from(word.textContent,(letter,i)=>{
  const part=document.createElement('span');
  part.style.setProperty('--i',i);
  part.textContent=letter;
  return part;
}));
$('.again').onclick=()=>{
  if(glass.classList.contains('busy'))return;
  slogan.getAnimations({subtree:true}).forEach(anim=>{anim.currentTime=0;anim.play()});
  fillBottle();
};
const reveal=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
    if(e.target===glass)fillBottle();
    else if(!reduced.matches)e.target.animate([{opacity:0,transform:'translateY(60px) rotate(-5deg)'},{opacity:1,transform:'none'}],{duration:720,easing:'ease-out'});
    reveal.unobserve(e.target);
  }
},{threshold:.4});
document.querySelectorAll('.paper,.glass,.product').forEach(el=>reveal.observe(el));

const titleObserver = new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue;
    entry.target.classList.add('entered');
    titleObserver.unobserve(entry.target);
  }
},{threshold:.25});
document.querySelectorAll('.brand-title,.slogan').forEach(title=>titleObserver.observe(title));
