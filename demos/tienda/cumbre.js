// Tostadero Cumbre: catálogo por altura, consejo según cafetera y bolsa de la compra.
const $ = (s) => document.querySelector(s), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const usd = (n) => n + " USD", mil = (n) => n.toLocaleString("es", { useGrouping: "always" });
const CAFES = [
  { id: "paramo", m: 2100, n: "El Páramo", r: "Nariño, Colombia", sabe: "Mandarina y panela. Ligero, casi como un té.", var: "Caturra, lavado", tueste: "claro", p: 17, met: ["filtro"], piso: 2 },
  { id: "flor", m: 1850, n: "Doña Flor", r: "Huehuetenango, Guatemala", sabe: "Manzana roja y cacao. El que le gusta a toda la mesa.", var: "Bourbon, lavado", tueste: "medio claro", p: 15, met: ["filtro", "prensa"], piso: 3 },
  { id: "quebrada", m: 1700, n: "La Quebrada", r: "Cajamarca, Perú", sabe: "Miel y durazno. Con leche fría es un postre.", var: "Typica, honey", tueste: "medio", p: 15, met: ["filtro", "prensa"], piso: 3 },
  { id: "cerro", m: 1450, n: "Cerro Pelado", r: "Marcala, Honduras", sabe: "Ciruela y chocolate negro. Con cuerpo.", var: "Catuaí, natural", tueste: "medio", p: 14, met: ["moka", "espresso", "prensa"], piso: 4 },
  { id: "serra", m: 1100, n: "Serra Baixa", r: "Sul de Minas, Brasil", sabe: "Avellana y chocolate con leche. Nada ácido.", var: "Catuaí amarillo, natural", tueste: "medio oscuro", p: 12, met: ["moka", "espresso"], piso: 5 },
];
const METODOS = { filtro: ["Filtro", "Molido medio, como arena de playa."], prensa: ["Prensa", "Molido grueso, como sal gorda."], moka: ["Moka", "Molido fino, sin llegar a polvo."], espresso: ["Espresso", "Molido muy fino, casi como harina."], grano: ["Lo muelo yo", "Va en grano. Muélelo justo antes de hacerlo."] };
const ENVIO = 4, GRATIS = 45;
let met = "grano", bolsa = {};
try { bolsa = JSON.parse(sessionStorage.getItem("cumbre") || "{}"); } catch { bolsa = {}; }

// Los cafés, en su sitio
CAFES.forEach((c, i) => {
  const s = el("section", `piso p${c.piso} cafe${i % 2 ? " girado" : ""}${CAFES[i - 1]?.piso === c.piso ? " mismo" : ""}`); s.dataset.m = c.m; s.dataset.id = c.id; s.setAttribute("aria-labelledby", "c-" + c.id);
  const img = el("img", "saco"); Object.assign(img, { src: `img/bolsa-${c.id}.webp`, width: 480, height: 755, loading: i ? "lazy" : "eager", alt: `Bolsa de café ${c.n}, ${mil(c.m)} metros` });
  const d = el("div", "ficha"), h = el("h2", "", c.n); h.id = "c-" + c.id;
  const dl = el("dl"); [["Variedad", c.var], ["Tueste", c.tueste], ["Para", c.met.map((x) => METODOS[x][0].toLowerCase()).join(", ")]].forEach(([k, v]) => { const x = el("div"); x.append(el("dt", "", k), el("dd", "", v)); dl.append(x); });
  const b = el("button", "poner"); b.type = "button"; b.append(el("span", "", "A la bolsa"), el("b", "", usd(c.p))); b.setAttribute("aria-label", `Añadir ${c.n} a la bolsa, ${c.p} dólares`); b.onclick = () => { mete(c.id, 1); b.firstChild.textContent = "Añadido"; setTimeout(() => (b.firstChild.textContent = "A la bolsa"), 1400); };
  d.append(el("p", "altura", mil(c.m) + " m"), h, el("p", "region", c.r), el("p", "sabe", c.sabe), dl, b); s.append(d, img); $("#cafes").append(s);
});

// Cafetera
Object.entries(METODOS).forEach(([k, [t]]) => { const b = el("button", "", t); b.type = "button"; b.dataset.k = k; b.onclick = () => elige(k); $("#metodos").append(b); });
function elige(k) {
  met = k; [...$("#metodos").children].forEach((b) => b.setAttribute("aria-pressed", b.dataset.k === k));
  const van = CAFES.filter((c) => k === "grano" || c.met.includes(k));
  document.querySelectorAll(".cafe").forEach((s) => s.classList.toggle("no", !van.some((c) => c.id === s.dataset.id)));
  $("#consejo").textContent = METODOS[k][1] + (k === "grano" ? "" : ` Te van ${van.map((c) => c.n).join(" y ").replace(/ y (?=.* y )/g, ", ")}.`); pinta();
}

// Bolsa
const hay = () => CAFES.filter((c) => bolsa[c.id] > 0), num = () => hay().reduce((a, c) => a + bolsa[c.id], 0);
function mete(id, n) { bolsa[id] = Math.max(0, (bolsa[id] || 0) + n); try { sessionStorage.setItem("cumbre", JSON.stringify(bolsa)); } catch { /* sin guardar */ } pinta(); }
function pinta() {
  const l = hay(), sub = l.reduce((a, c) => a + bolsa[c.id] * c.p, 0), env = sub >= GRATIS ? 0 : ENVIO, n = num();
  document.querySelectorAll("[data-cuenta]").forEach((x) => (x.textContent = n));
  $("#barra").hidden = !n; $("#barra-t").textContent = `${n} ${n === 1 ? "bolsa" : "bolsas"}, ${usd(sub)}`;
  $("#lineas").replaceChildren(...l.map((c) => {
    const li = el("li"), im = el("img"); Object.assign(im, { src: `img/bolsa-${c.id}.webp`, width: 480, height: 755, alt: "" });
    const q = el("div", "cant"), a = el("button", "", "−"), o = el("output", "", bolsa[c.id]), z = el("button", "", "+"); a.type = z.type = "button"; a.setAttribute("aria-label", `Quitar una de ${c.n}`); z.setAttribute("aria-label", `Otra de ${c.n}`); a.onclick = () => mete(c.id, -1); z.onclick = () => mete(c.id, 1); q.append(a, o, z);
    const t = el("p"); t.append(el("b", "", c.n), el("span", "", met === "grano" ? "En grano" : `Molido para ${METODOS[met][0].toLowerCase()}`)); li.append(im, t, q, el("strong", "", usd(bolsa[c.id] * c.p))); return li;
  }));
  $("#vacia").hidden = !!n; $("#cuentas").hidden = !n; $("#envio").textContent = env ? usd(env) : "gratis"; $("#total").textContent = usd(sub + env);
  $("#falta").textContent = env ? `Con ${usd(GRATIS - sub)} más, el envío es gratis.` : "";
  $("#pedir").href = "https://wa.me/?text=" + encodeURIComponent(`Hola, quiero este café:\n${l.map((c) => `- ${bolsa[c.id]} x ${c.n} (${usd(bolsa[c.id] * c.p)})`).join("\n")}\n${met === "grano" ? "En grano" : "Molido para " + METODOS[met][0].toLowerCase()}. Envío ${env ? usd(env) : "gratis"}.\nTotal: ${usd(sub + env)}`);
}
const dlg = $("#bolsa"); document.querySelectorAll("[data-abre]").forEach((b) => (b.onclick = () => dlg.showModal())); $("#cerrar").onclick = () => dlg.close(); dlg.onclick = (e) => { if (e.target === dlg) dlg.close(); };

// Altímetro: interpola la altura según lo que se ve en el centro de la pantalla
const pisos = [...document.querySelectorAll(".cafe")]; let turno = false;
function mide() {
  turno = false; const y = innerHeight / 2, c = pisos.map((s) => { const r = s.getBoundingClientRect(); return [r.top + r.height / 2, +s.dataset.m]; }); let m = 2100;
  if (y > c.at(-1)[0]) m = 1100; else for (let i = 1; i < c.length; i++) if (y >= c[i - 1][0] && y < c[i][0]) m = c[i - 1][1] + ((c[i][1] - c[i - 1][1]) * (y - c[i - 1][0])) / (c[i][0] - c[i - 1][0]);
  m = Math.round(m / 10) * 10; $("#metros").textContent = mil(m); $("#aguja").style.top = ((2100 - m) / 1000) * 100 + "%";
}
addEventListener("scroll", () => { if (!turno) { turno = true; requestAnimationFrame(mide); } }, { passive: true }); addEventListener("resize", mide);

// Tueste y receta
const MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"], h = new Date(), mi = new Date(h.getFullYear(), h.getMonth(), h.getDate() + (h.getDay() === 1 ? 2 : ((1 - h.getDay() + 7) % 7) + 2));
$("#sale").textContent = `Si pides hoy, sale el miércoles ${mi.getDate()} de ${MES[mi.getMonth()]}.`;
let tz = 2; const receta = () => { $("#n-tazas").textContent = tz === 1 ? "1 taza" : tz + " tazas"; $("#r-cafe").textContent = tz * 15 + " g"; $("#r-agua").textContent = tz * 250 + " ml"; $("#r-tiempo").textContent = ["2:30", "3:00", "3:45", "4:30"][tz - 1] + " min"; $("#menos").disabled = tz === 1; $("#mas").disabled = tz === 4; };
$("#menos").onclick = () => { tz--; receta(); }; $("#mas").onclick = () => { tz++; receta(); };
receta(); elige("grano"); mide();
