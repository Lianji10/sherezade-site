(() => {
const { PAYPAL, TRACKS, VIDEO, SOCIALS, COVER } = window.SHEREZADE;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ext = (h, t, cls = "") => `<a${cls ? ` class="${cls}"` : ""} href="${esc(h)}" target="_blank" rel="noopener">${t}</a>`;
const ytId = u => (u.match(/[?&]v=([\w-]{11})|youtu\.be\/([\w-]{11})/) || []).slice(1).find(Boolean);
const rows = (items, label) => items.map(x => `<div class="row"><span>${esc(x.n)}</span><nav>${ext(x.u, label)}</nav></div>`).join("");

const back = $("#back"), T = $("#t"), C = $("#c");
let last = null;

const VIEWS = {
  oir: ["oír", () => TRACKS.map((x, k) => `<button class="song" data-i="${k}"><span>${esc(x.t)}</span><i></i></button>`).join("")],
  ver: ["ver", () => {
    const id = ytId(VIDEO.u);
    return `<button class="yt" data-yt="${id}" aria-label="reproducir el video"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" decoding="async"><b></b></button>` +
      (VIDEO.t ? `<span class="vt">${esc(VIDEO.t)}</span>` : "") + `<br>${ext(VIDEO.u, "abrir en youtube", "vs")}`;
  }],
  hablar: ["hablar", () => rows(SOCIALS, "ir")],
  dar: ["dar", () => `<p>la música es gratis. si te llegó, deja lo que quieras.</p>${PAYPAL ? ext(PAYPAL, "paypal", "big") : ""}`]
};

function open(key, el) {
  const v = VIEWS[key];
  T.textContent = v[0]; C.innerHTML = v[1]();
  back.classList.add("on"); last = el; $("#x").focus();
  const im = C.querySelector(".yt img");
  if (im) im.addEventListener("error", () => im.remove());
}
function close() { back.classList.remove("on"); C.innerHTML = ""; if (last) last.focus(); }

function song(k) {
  const x = TRACKS[k], dl = x.dl || x.audio;
  const dlLink = /^https?:/.test(dl) ? ext(dl, "bajar") : `<a href="${esc(dl)}" download>bajar</a>`;
  const cv = x.cover || COVER;
  C.innerHTML = `<button class="back" data-back>volver</button>` +
    `<div class="sg">${cv ? `<div class="cv"><img src="${esc(cv)}" width="96" height="96" alt="portada de ${esc(x.t)}" decoding="async"></div>` : ""}<div class="st">${esc(x.t)}</div></div>` +
    `<audio controls preload="none" src="${esc(x.audio)}"></audio>` +
    `<div class="row" style="border:0;padding-top:14px"><nav class="acts">${dlLink}${x.tab ? ext(x.tab, "tab") : ""}</nav></div>`;
  const im = C.querySelector(".cv img");
  if (im) im.addEventListener("error", () => im.parentNode.remove());
  const a = C.querySelector("audio");
  a.addEventListener("error", () => { a.outerHTML = '<p class="soon">el audio llega pronto.</p>'; const n = C.querySelector(".acts"); if (n) n.remove(); });
  C.querySelector(".back").focus();
}

C.addEventListener("click", ev => {
  const s = ev.target.closest(".song");
  if (s) return song(+s.dataset.i);
  if (ev.target.closest("[data-back]")) { C.innerHTML = VIEWS.oir[1](); const f = C.querySelector(".song"); if (f) f.focus(); return; }
  const y = ev.target.closest("[data-yt]");
  if (y) y.outerHTML = `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${y.dataset.yt}?autoplay=1&rel=0&playsinline=1" title="video de sherezade" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
});

document.querySelectorAll(".obj").forEach(o => {
  const key = o.id.slice(2);
  o.addEventListener("click", () => open(key, o));
  o.addEventListener("keydown", k => { if (k.key === "Enter" || k.key === " ") { k.preventDefault(); open(key, o); } });
});
$("#x").addEventListener("click", close);
back.addEventListener("click", k => { if (k.target === back) close(); });
addEventListener("keydown", k => { if (k.key === "Escape" && back.classList.contains("on")) close(); });

/* el temblor de la tinta se aplica cuando termina el dibujo (animar con filtro es lento) */
const sc = $("#scene"), calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
setTimeout(() => sc.setAttribute("filter", "url(#w)"), calm ? 0 : 2800);
})();
