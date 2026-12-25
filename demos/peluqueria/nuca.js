// Nuca: precios por largo, carta de color y agenda de ejemplo.
const $ = (s) => document.querySelector(s), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };

// 1. La línea sobre la melena. El valor es el porcentaje de la foto donde está la línea.
const LARGOS = [[44, "Corto", "por la nuca"], [62, "Medio", "por los hombros"], [101, "Largo", "por la espalda"]];
const SERVICIOS = [["Cortar, con lavado y secado", [26, 34, 42], 2], ["Color de raíz", [32, 36, 42], 3], ["Color entero", [38, 52, 68], 4], ["Mechas", [55, 78, 98], 5], ["Peinar", [16, 22, 30], 1]];
const MIN = 30, MAX = 91; let y = 70, largo = 2;
function mueve(v) {
  y = Math.max(MIN, Math.min(MAX, v)); largo = LARGOS.findIndex((l) => y < l[0]);
  $("#melena").style.setProperty("--y", y + "%"); $("#hasta").textContent = LARGOS[largo][2];
  const l = $("#linea"); l.setAttribute("aria-valuenow", Math.round(((y - MIN) / (MAX - MIN)) * 100)); l.setAttribute("aria-valuetext", `${LARGOS[largo][1]}, ${LARGOS[largo][2]}`);
  $("#cap").textContent = `Pelo ${LARGOS[largo][1].toLowerCase()}, ${LARGOS[largo][2]}`;
  [...$("#tarifa").rows].forEach((r, i) => { r.cells[1].textContent = SERVICIOS[i][1][largo] + " €"; }); texto();
}
SERVICIOS.forEach(([n]) => { const tr = el("tr"), th = el("th", "", n); th.scope = "row"; tr.append(th, el("td")); $("#tarifa").append(tr); const o = el("option", "", n); $("#servicio").append(o); });
const m = $("#melena"), arriba = (e) => { const r = m.querySelector("img").getBoundingClientRect(); mueve(((e.clientY - r.top) / r.height) * 100); };
let tira = false;
m.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" && !e.target.closest("#linea")) return; tira = true; m.setPointerCapture(e.pointerId); arriba(e); });
m.addEventListener("pointermove", (e) => { if (tira) arriba(e); }); ["pointerup", "pointercancel"].forEach((t) => m.addEventListener(t, () => (tira = false)));
$("#linea").addEventListener("keydown", (e) => { const d = { ArrowUp: -4, ArrowDown: 4, ArrowLeft: -4, ArrowRight: 4, PageUp: -16, PageDown: 16 }[e.key]; if (d) { e.preventDefault(); mueve(y + d); } });

// 2. Carta de color
const TONOS = [
  ["ceniza", "8.1", "Rubio claro ceniza", "Mechas finas y un matiz frío para quitar el amarillo.", "98 €", "10 semanas", "Pelo ondulado rubio ceniza visto por detrás"],
  ["miel", "7.3", "Rubio dorado", "Barrido a mano. Al crecer no deja raya.", "98 €", "4 meses", "Melena rubia dorada, recogida con una mano"],
  ["cobre", "5.4", "Castaño cobrizo", "Color entero con las puntas sin teñir. El cobre se apaga pronto.", "52 €", "5 semanas", "Media melena cobriza con las puntas rubias"],
  ["tijeras", "1.0", "Negro", "Corte recto. Una vez negro, volver atrás cuesta: piénsalo.", "68 €", "6 semanas", "Tijeras cortando un pelo negro y liso"],
  ["rizo", "Natural", "El tuyo", "Rizo cortado en seco, uno a uno. Sin color.", "42 €", "3 meses", "Pelo rubio muy rizado visto por detrás"],
];
TONOS.forEach(([f, c, n, d, p, v, alt], i) => {
  const b = el("button", "mechon"); b.type = "button"; b.setAttribute("aria-expanded", i === 0); const im = el("img"); Object.assign(im, { src: `img/${f}.webp`, width: 900, height: 1125, loading: "lazy", alt });
  const t = el("span", "tono"); t.append(el("b", "", c), el("strong", "", n), el("span", "", d)); const u = el("span", "vuelve"); u.append(el("i", "", p), el("i", "", "Vuelves en " + v)); t.append(u); b.append(im, t);
  const abre = () => [...$("#mechones").children].forEach((x) => x.setAttribute("aria-expanded", x === b)); b.onclick = b.onfocus = abre; b.onpointerenter = (e) => { if (e.pointerType === "mouse") abre(); }; $("#mechones").append(b);
});

// 3. La agenda: tres personas, medias horas, siempre la misma para el mismo día
const GENTE = ["Alba", "Quim", "Noe"], DIA = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"], FIESTA = ["1-1", "1-6", "5-1", "6-24", "8-15", "9-11", "10-12", "11-1", "12-6", "12-8", "12-25", "12-26"];
const dias = []; for (let i = 1; dias.length < 5; i++) { const h = new Date(), d = new Date(h.getFullYear(), h.getMonth(), h.getDate() + i); if (d.getDay() > 1 && !FIESTA.includes(d.getMonth() + 1 + "-" + d.getDate())) dias.push(d); }
const azar = (s) => () => ((s = (s * 48271) % 2147483647) / 2147483647);
const horas = (d) => (d.getDay() === 6 ? [9.5, 15] : [10, 19]), hora = (h) => Math.floor(h) + ":" + (h % 1 ? "30" : "00");
let dia = 0, elec = null;
function ocupado(d, k) { const [a, z] = horas(d), n = (z - a) * 2, r = azar(d.getDate() * 97 + d.getMonth() * 1301 + k * 7919 + 13), l = []; for (let i = 0; i < n; ) { if (r() < 0.46) { const [t, w] = [["corte", 2], ["mechas", 5], ["color", 3], ["peinar", 1], ["corte", 2]][Math.floor(r() * 5)], q = Math.min(w, n - i); l.push([i, q, t]); i += q; } else i += 1 + Math.floor(r() * 4); } return l; }
function agenda() {
  const d = dias[dia], [a, z] = horas(d), n = (z - a) * 2, nec = SERVICIOS[$("#servicio").selectedIndex][2], hoja = $("#hoja"), cosas = []; hoja.style.gridTemplateRows = `auto repeat(${n}, var(--fila))`;
  GENTE.forEach((g, k) => { const c = el("p", "quien", g); c.style.gridColumn = k + 2; cosas.push(c); });
  for (let i = 0; i < n; i++) { const h = el("span", "h" + (i % 2 ? " media" : ""), i % 2 ? "" : hora(a + i / 2)); h.style.gridRow = i + 2; cosas.push(h); }
  GENTE.forEach((g, k) => {
    const oc = ocupado(d, k), lleno = new Set(); oc.forEach(([i, q, t]) => { for (let j = i; j < i + q; j++) lleno.add(j); const b = el("span", "ocupa", t); b.style.gridArea = `${i + 2} / ${k + 2} / span ${q} / auto`; cosas.push(b); });
    for (let i = 0; i < n; i++) { if (lleno.has(i)) continue; let cabe = i + nec <= n; for (let j = i; j < i + nec; j++) if (lleno.has(j)) cabe = false; const mio = elec && elec.k === k && elec.i === i, b = el("button", "libre" + (mio ? " mio" : ""), mio ? `Tú, ${hora(a + i / 2)}` : hora(a + i / 2)); if (elec && elec.k === k && i > elec.i && i < elec.i + nec) continue; b.type = "button"; b.disabled = !cabe; b.setAttribute("aria-label", `${g}, ${hora(a + i / 2)}${cabe ? "" : ", no cabe"}`); b.setAttribute("aria-pressed", !!mio); b.style.gridArea = `${i + 2} / ${k + 2} / span ${mio ? nec : 1} / auto`; b.onclick = () => { elec = { k, i }; agenda(); hoja.querySelector(".mio")?.focus({ preventScroll: true }); }; cosas.push(b); }
  });
  hoja.replaceChildren(...cosas); [...$("#dias").children].forEach((b, i) => b.setAttribute("aria-pressed", i === dia)); texto();
}
function texto() {
  const s = SERVICIOS[$("#servicio").selectedIndex]; if (!s || !dias.length) return; const p = $("#pedir"), d = dias[dia];
  if (!elec) { $("#elegido").textContent = document.querySelector(".libre:not(:disabled)") ? "Toca una hora libre. Lo gris ya está cogido." : `Para eso hacen falta ${String(s[2] / 2).replace(".5", " horas y media").replace(/^(\d)$/, "$1 horas")} seguidas y ese día no quedan. Prueba otro.`; p.classList.add("apagado"); p.setAttribute("aria-disabled", "true"); p.removeAttribute("href"); return; }
  const h = hora(horas(d)[0] + elec.i / 2), t = `${DIA[d.getDay()]} ${d.getDate()} a las ${h} con ${GENTE[elec.k]}`; $("#elegido").textContent = `${t[0].toUpperCase() + t.slice(1)}. Pelo ${LARGOS[largo][1].toLowerCase()}: ${s[1][largo]} €.`;
  p.classList.remove("apagado"); p.removeAttribute("aria-disabled"); p.href = "https://wa.me/?text=" + encodeURIComponent(`Hola, quiero hora para ${s[0].toLowerCase()} el ${t}. Tengo el pelo ${LARGOS[largo][1].toLowerCase()}, ${LARGOS[largo][2]}.`);
}
dias.forEach((d, i) => { const b = el("button"); b.type = "button"; b.append(el("span", "", DIA[d.getDay()].slice(0, 3)), el("b", "", d.getDate())); b.setAttribute("aria-label", `${DIA[d.getDay()]} ${d.getDate()}`); b.onclick = () => { dia = i; elec = null; agenda(); }; $("#dias").append(b); });
$("#servicio").onchange = () => { elec = null; agenda(); };
mueve(y); agenda();
