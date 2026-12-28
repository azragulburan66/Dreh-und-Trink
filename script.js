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
const rain = document.querySelector("#rain");
const loader = document.querySelector("#loader");
const lanes = innerWidth < 650 ? 8 : 16;
rain.innerHTML = Array.from({ length: lanes * 2 }, (_, i) => {
  const lane = i % lanes,
    back = i >= lanes;
  const phase = (((lane * 7) % lanes) / lanes) * 0.5 + (back ? 0.5 : 0);
  return `<img alt="" src="${bottle((lane + (back ? 3 : 0)) % 6)}" style="left:${((lane + 0.5) * 100) / lanes}%;--drift:${i % 2 ? 1 : -1};--size:${(back ? 6 : 12) + (i % 4)}vmin;--turn:${((i * 23) % 66) - 33}deg;opacity:${back ? 0.62 : 1};animation-delay:${-phase * 4.3}s">`;
}).join("");
const leave = () => {
  loader.classList.add("finished");
  setTimeout(() => loader.remove(), 550);
};
setTimeout(leave, reduced.matches ? 100 : 2150);
const offer =
  "<span><b>Neujahr 2027</b> ✦ <strong>0,89 €</strong> statt <s>1,19 €</s> pro Flasche ✦</span>";
document.querySelector("#offerBelt").innerHTML = offer.repeat(16);
const hero = document.querySelector("#heroBottle"),
  flavor = document.querySelector("#flavor"),
  fruitLayer = document.querySelector("#fruit");
const dots = document.querySelector("#dots");
dots.innerHTML = products
  .map((p, j) => `<button aria-label="${p[0]}" data-index="${j}"></button>`)
  .join("");
let current = 0;
function show(i, initial = false) {
  const dir = i < current ? -1 : 1;
  current = (i + products.length) % products.length;
  const [name, , color] = products[current];
  const stage = document.querySelector(".hero");
  if (!initial && !reduced.matches) {
    const ghost = hero.cloneNode();
    ghost.removeAttribute("id");
    ghost.className = "departing";
    ghost.alt = "";
    hero.before(ghost);
    const exit = ghost.animate(
      [
        { transform: "none" },
        { transform: `translateX(${-dir * 92}px) rotate(${-dir * 18}deg) scale(.74)`, opacity: 0 },
      ],
      { duration: 280, fill: "forwards" },
    );
    exit.onfinish = () => ghost.remove();
    hero
      .getAnimations()
      .filter((a) => !a.animationName)
      .forEach((a) => a.cancel());
    hero.animate(
      [
        { opacity: 0, transform: `translateX(${dir * 130}px) rotate(${dir * 24}deg) scale(.72)` },
        {
          opacity: 1,
          transform: `translateX(${-dir * 9}px) rotate(${-dir * 5}deg) scale(1.04)`,
          offset: 0.72,
        },
        { transform: "none" },
      ],
      { duration: 620, easing: "cubic-bezier(.19,.8,.3,1)" },
    );
    flavor.animate(
      [
        { opacity: 0, transform: `translateX(${dir * 12}%)` },
        { opacity: 1, transform: "none" },
      ],
      { duration: 460 },
    );
    fruitLayer.animate(
      [
        { opacity: 0, transform: "scale(.62) rotate(-7deg)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 540, easing: "ease-out" },
    );
  }
  stage.style.setProperty("--hero", color);
  hero.src = bottle(current);
  hero.alt = name;
  flavor.textContent = name.toUpperCase();
  document.querySelector("#count").textContent = `0${current + 1} / 06 · ${name}`;
  Array.from(dots.children).forEach((dot, j) => {
    dot.classList.toggle("active", j === current);
    dot.setAttribute("aria-pressed", String(j === current));
  });
  renderFruit();
}
dots.onclick = (e) => {
  if (e.target.dataset.index !== undefined && +e.target.dataset.index !== current)
    show(+e.target.dataset.index);
};
document.querySelector("#prev").onclick = () => show(current - 1);
document.querySelector("#next").onclick = () => show(current + 1);
document.querySelector("#products").innerHTML = products
  .map(
    (p, i) =>
      `<div class="col-6 col-md-4 col-xl-2"><article class="product" style="--c:${p[2]}"><a href="https://www.drehundtrink.com/unser-sortiment" target="_blank" rel="noopener">${img(i)}<h3 class="h5 fw-bold">${p[0]}</h3><div class="price">0,89 € · 200 ml</div></a></article></div>`,
  )
  .join("");
document.querySelector("#notes").innerHTML = [
  ["33 kcal", "Kirsche / 100 ml", 0],
  ["Vegan", "Pflanzlicher Genuss", 1],
  ["0 g Salz", "Kirsche / 100 ml", 3],
  ["100 %", "Recycelbare LDPE-Flasche", 5],
]
  .map(
    ([a, b, i]) =>
      `<div class="col-6 col-lg-3 reveal"><div class="note" style="--c:${products[i][2]}">${img(i)}<strong>${a}</strong><span>${b}</span></div></div>`,
  )
  .join("");
document.querySelector("#bundle").innerHTML = img(0).repeat(3) + "<b>+</b>" + img(2).repeat(2);
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((e) => observer.observe(e));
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

const backdrop = document.querySelector("#fruitBackdrop");
document.querySelectorAll("#notes > div").forEach((el, i) => {
  el.className = "col-12 note-wrap";
  el.style.setProperty("--delay", `${(i % 2) * 0.15}s`);
});
const headingObserver = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("letters-on");
      } else {
        e.target.classList.remove("letters-on");
      }
    }),
  { threshold: 0.15 },
);
document.querySelectorAll("main h2").forEach((h) => {
  if (h.querySelector("br") || h.classList.contains("big-line")) return;
  const t = h.textContent;
  h.setAttribute("aria-label", t);
  h.innerHTML = t
    .split(" ")
    .map(
      (w, k) =>
        `<span class="word" aria-hidden="true">${Array.from(w)
          .map((c, j) => `<span style="--delay:${(k * 5 + j) * 45}ms">${c}</span>`)
          .join("")}</span>`,
    )
    .join(" ");
  h.classList.add("letters");
  headingObserver.observe(h);
});
let lastY = scrollY;
const navbar = document.querySelector(".navbar");
function scrollFX() {
  const y = scrollY;
  navbar.classList.toggle("nav-away", y > 120 && y > lastY && !nav.classList.contains("show"));
  lastY = y;
  const rect = backdrop.getBoundingClientRect();
  backdrop
    .querySelectorAll("span")
    .forEach(
      (el) =>
        (el.style.transform = `translateY(${-rect.top * parseFloat(el.style.getPropertyValue("--speed")) - 50}px)`),
    );
}
window.addEventListener("scroll", scrollFX, { passive: true });
scrollFX();
const noteObserver = new IntersectionObserver(
  (es) => es.forEach((e) => e.target.classList.toggle("visible", e.isIntersecting)),
  { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
);
document.querySelectorAll(".note-wrap").forEach((e) => noteObserver.observe(e));
const why = document.querySelector(".why"),
  reasons = why.querySelector(".reasons"),
  items = [...reasons.querySelectorAll(".reveal")];
const sticky = document.createElement("div");
sticky.className = "why-sticky";
why.prepend(sticky);
sticky.append(why.querySelector(".container"));
items.forEach((e) => e.classList.remove("reveal", "visible"));
function whyScroll() {
  const r = why.getBoundingClientRect(),
    travel = Math.max(1, why.offsetHeight - sticky.offsetHeight),
    progress = Math.max(0, Math.min(0.999, -r.top / travel));
  const active = Math.floor(progress * items.length);
  items.forEach((e, i) => {
    e.classList.toggle("reason-active", i === active);
    e.classList.toggle("reason-past", i < active);
    e.setAttribute("aria-hidden", String(i !== active));
  });
}
window.addEventListener("scroll", whyScroll, { passive: true });
window.addEventListener("resize", whyScroll);
whyScroll();
const fruitPhotos = [
  "assets/fruit0.png",
  "assets/fruit1.webp",
  "",
  "assets/fruit3.png",
  "assets/fruit4.png",
  "assets/fruit5.webp",
];
const cup = () => '<span class="cola-cup"><span>COLA</span></span>';
function flavorArt(i) {
  return i === 2
    ? cup()
    : `<img class="fruit-photo ${i === 4 ? "fruit-cutout" : ""}" src="${fruitPhotos[i]}" alt="" >`;
}
function renderFruit() {
  fruitLayer.innerHTML = Array.from(
    { length: 6 },
    (_, j) =>
      `<span class="fruit-symbol v4-fruit" style="left:${[7, 21, 73, 84, 12, 78][j]}%;top:${[8, 42, 5, 48, 75, 78][j]}%;--tilt:${j % 2 ? 18 : -18}deg;animation-delay:${-j * 0.6}s">${flavorArt(current)}</span>`,
  ).join("");
}
show(0, true);
backdrop.innerHTML = Array.from({ length: 32 }, (_, i) => {
  const side = i % 2,
    y = Math.floor(i / 2) * 6.5;
  return `<span class="v4-bg" style="left:${side ? 76 + (i % 3) * 6 : 2 + (i % 3) * 7}%;top:${y}%;--speed:${0.025 + (i % 4) * 0.015}"><i style="--angle:${i % 2 ? 18 : -18}deg">${i % 3 === 0 ? img(Math.floor(i / 3) % 6) : flavorArt([0, 1, 3, 4, 5][(i + Math.floor(i / 2)) % 5])}</i></span>`;
}).join("");
items.forEach((el, i) => {
  el.style.setProperty("--reason-color", ["#ff5279", "#62bd56", "#8b6ee8"][i]);
  el.insertAdjacentHTML(
    "afterbegin",
    `<div class="reason-bottles" aria-hidden="true">${img(i * 2)}${img(i * 2 + 1)}</div>`,
  );
});

// Community – yerel klipler
(() => {
  const rail = document.querySelector("#communityTrack");
  const toggle = document.querySelector("#pauseCommunity");
  const clips = ["reel1.mp4", "reel2.mp4", "reel3.mp4", "reel4.mp4", "reel5.mp4"];
  // Yalnızca görünür kartları çalıştır. Video engellenirse hareketli yedeği göster.
  const watch = new IntersectionObserver((entries) => {
    for (const { target: v, isIntersecting } of entries) {
      v.visibleCard = isIntersecting;
      if (isIntersecting) v.startClip();
      else v.pause();
    }
  });
  function setupClip(v) {
    const btn = v.nextElementSibling;
    v.defaultMuted = v.muted = v.playsInline = v.autoplay = v.loop = true;
    let stoppedByUser = false,
      backup = null,
      pending = false;
    let lastTime = -1,
      lastChange = performance.now();
    const active = () => v.visibleCard && !document.hidden && !stoppedByUser;
    function fallback() {
      if (backup || !active() || !v.isConnected) return;
      backup = new Image();
      backup.alt = v.getAttribute("aria-label");
      backup.className = "motion-copy";
      backup.src = v.getAttribute("src").replace(".mp4", ".webp");
      v.after(backup);
      btn.hidden = true;
    }
    v.startClip = () => {
      if (!active() || pending || !v.paused) return;
      pending = true;
      v.muted = true;
      lastChange = performance.now();
      v.play()
        .catch((err) => {
          if (err.name !== "AbortError") fallback();
        })
        .finally(() => (pending = false));
    };
    v.checkClip = () => {
      if (!active()) return;
      if (v.currentTime !== lastTime) {
        lastTime = v.currentTime;
        lastChange = performance.now();
        if (!v.paused && v.currentTime > 0 && backup) {
          backup.remove();
          backup = null;
        }
      } else if (performance.now() - lastChange > 1500) fallback();
    };
    v.oncanplay = v.startClip;
    v.onerror = fallback;
    v.onclick = () => {
      if (backup || v.paused) return v.startClip();
      stoppedByUser = true;
      v.pause();
      btn.hidden = false;
    };
    btn.onclick = () => {
      stoppedByUser = false;
      btn.hidden = true;
      v.startClip();
    };
    watch.observe(v);
  }
  const eachClip = (fn) => rail.querySelectorAll("video").forEach(fn);
  setInterval(() => eachClip((v) => v.checkClip()), 500);
  document.addEventListener("visibilitychange", () => eachClip((v) => v.startClip()));
  window.addEventListener("pageshow", () => eachClip((v) => v.startClip()));
  document.addEventListener("click", (e) => {
    if (!rail.contains(e.target)) eachClip((v) => v.startClip());
  });
  const colors = ["#b5edff", "#ffdc92", "#ffaf97", "#ffc3e2"];
  let stopped = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let over = false,
    touching = false,
    offset = innerWidth <= 720 ? 0.12 : -0.48,
    step,
    last = 0;
  function draw() {
    const count = rail.children.length;
    Array.from(rail.children).forEach((card, i) => {
      const x = (((((i + offset + 1) % count) + count) % count) - 1) * step;
      card.style.transform = "translate3d(" + x + "px,0,0)";
      card.inert = x + step <= 14 || x >= rail.clientWidth;
    });
  }
  function build() {
    step = parseFloat(getComputedStyle(rail, "::before").width) + 14;
    const count = Math.max(clips.length, Math.ceil(rail.clientWidth / step) + 1);
    if (rail.children.length !== count) {
      watch.disconnect();
      rail.innerHTML = Array.from({ length: count }, (_, i) => {
        const file = clips[i % clips.length];
        const name = "@drehundtrink1190";
        const color = colors[i % colors.length];
        return `<article class="reel-card" style="--tint:${color}">
          <a href="https://www.tiktok.com/@drehundtrink1190" target="_blank" rel="noopener">${name}</a>
          <div class="screen">
            <video src="videos/${file}" aria-label="${name}" muted playsinline webkit-playsinline loop preload="metadata" autoplay></video>
            <button type="button" aria-label="Abspielen" hidden>▶</button>
          </div></article>`;
      }).join("");
      eachClip(setupClip);
    }
    draw();
  }
  function frame(time) {
    if (!stopped && !over && !touching && !rail.querySelector(":focus-visible")) {
      offset += (38 * Math.min(time - last, 60)) / 1000 / step;
      draw();
    }
    last = time;
    requestAnimationFrame(frame);
  }
  function label() {
    toggle.textContent = stopped ? "▶ Weiter" : "Ⅱ Pause";
  }
  toggle.onclick = () => {
    stopped = !stopped;
    label();
  };
  document.querySelector("#backClip").onclick = () => {
    offset++;
    draw();
  };
  document.querySelector("#nextClip").onclick = () => {
    offset--;
    draw();
  };
  rail.onpointerenter = (e) => {
    over = e.pointerType === "mouse";
  };
  rail.onpointerleave = () => (over = false);
  rail.ontouchstart = () => (touching = true);
  rail.ontouchend = rail.ontouchcancel = () => (touching = false);
  label();
  build();
  new ResizeObserver(build).observe(rail);
  requestAnimationFrame(frame);
})();
