// ASFALTO: catálogo, tallas y pedido por WhatsApp.
// Para una tienda real se cambian estos productos y se pone el teléfono en TEL.
const TEL = "";
const LETRAS = ["S", "M", "L", "XL"], CINTURA = ["28", "30", "32", "34"];
const PRODUCTOS = [
  { id: "polvo", cat: "hoodies", n: "Hoodie Polvo", p: 35, d: "Rosa apagado, como un muro viejo. Cordón grueso y puño ancho.", t: LETRAS, no: [], alt: "Hoodie rosa apagado con bolsillo canguro" },
  { id: "humo", cat: "hoodies", n: "Hoodie Humo", p: 35, d: "Gris con algo de morado. Capucha cruzada, sin cremallera.", t: LETRAS, no: ["XL"], alt: "Hoodie gris malva visto de cerca" },
  { id: "cal", cat: "hoodies", n: "Hoodie Cal", p: 35, d: "Blanco roto. Se ensucia, claro. Aguanta la lavadora.", t: LETRAS, no: [], alt: "Hoodie blanco roto" },
  { id: "ladrillo", cat: "hoodies", n: "Hoodie Ladrillo", p: 35, d: "Felpa gruesa por dentro, capucha doble y bolsillo canguro.", t: LETRAS, no: ["S"], alt: "Hoodie color ladrillo" },
  { id: "costura", cat: "oversize", n: "Oversize Costura", p: 20, d: "Negra con la costura por fuera, en blanco.", t: LETRAS, no: [], alt: "Camiseta negra con costuras blancas a la vista" },
  { id: "noche", cat: "oversize", n: "Oversize Noche", p: 18, d: "Azul muy oscuro. Larga por detrás y con el hombro caído.", t: LETRAS, no: ["M"], alt: "Camiseta azul marino oscuro, ancha" },
  { id: "hormigon", cat: "oversize", n: "Oversize Hormigón", p: 18, d: "Algodón pesado y cuello alto. No se transparenta.", t: LETRAS, no: [], alt: "Camiseta gris claro de cuello alto" },
  { id: "gastado", cat: "baggys", n: "Baggy Gastado", p: 32, d: "Pierna muy ancha, tiro medio y lavado a mano: no hay dos iguales.", t: CINTURA, no: ["34"], alt: "Pantalón vaquero muy ancho con lavado claro" },
  { id: "grava", cat: "baggys", n: "Cargo Grava", p: 30, d: "Bolsillos a los lados y cordón en el tobillo.", t: CINTURA, no: [], alt: "Pantalón cargo gris con bolsillos laterales" },
  { id: "alquitran", cat: "gorras", n: "Gorra Alquitrán", p: 15, d: "Visera plana, cierre de botones detrás.", t: ["Única"], no: [], alt: "Gorra negra de visera plana" },
];
const $ = (s) => document.querySelector(s), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const busca = (id) => PRODUCTOS.find((p) => p.id === id);

// Catálogo por carriles
[["hoodies", "HOODIES"], ["oversize", "OVERSIZE"], ["baggys", "BAGGYS"], ["gorras", "GORRAS"]].forEach(([c, t]) => {
  const s = el("section", "tramo"); s.id = c; const h = el("h2", "pintado palabra", t), w = el("div", "carriles"); s.append(h, w);
  PRODUCTOS.filter((p) => p.cat === c).forEach((p) => {
    const b = el("button", "carril prenda"); b.type = "button"; b.dataset.ver = p.id; const im = el("img"); Object.assign(im, { src: `img/${p.id}.webp`, width: 960, height: 1200, loading: "lazy", alt: p.alt });
    const l = el("span", "rot"); l.append(el("b", "", p.n), el("span", "", "$" + p.p)); const q = el("span", "hay"); p.t.forEach((x) => { const i = el(p.no.includes(x) ? "s" : "i", "", x); if (p.no.includes(x)) i.title = "Agotada"; q.append(i); });
    b.append(im, l, q); w.append(b);
  });
  if (c === "gorras") { const d = el("div", "carril texto"); d.append(el("p", "grande", "Sudadera, baggy y gorra."), el("p", "", "Si te llevas las tres, el envío va por nuestra cuenta.")); w.append(d); }
  $("#catalogo").append(s);
});
document.querySelectorAll("[data-ver]").forEach((b) => (b.onclick = () => abre(b.dataset.ver)));

// Ficha
let sel = { p: null, t: null, q: 1 };
function abre(id) { const p = busca(id); sel = { p, t: p.t.length === 1 ? p.t[0] : null, q: 1 }; $("#f-img").src = `img/${id}.webp`; $("#f-img").alt = p.alt; $("#f-n").textContent = p.n; $("#f-p").textContent = "$" + p.p; $("#f-d").textContent = p.d; ficha(); $("#ficha").showModal(); }
function ficha() {
  $("#f-tallas").replaceChildren(...sel.p.t.map((t) => { const b = el("button", "", t); b.type = "button"; b.disabled = sel.p.no.includes(t); if (b.disabled) b.setAttribute("aria-label", t + ", agotada"); b.setAttribute("aria-pressed", sel.t === t); b.onclick = () => { sel.t = t; ficha(); [...$("#f-tallas").children].find((x) => x.textContent === t).focus(); }; return b; }));
  $("#f-q").textContent = sel.q; $("#f-add").disabled = !sel.t; $("#f-add").textContent = sel.t ? `Añadir al pedido, $${sel.p.p * sel.q}` : "Elige talla";
}
$("#f-menos").onclick = () => { sel.q = Math.max(1, sel.q - 1); ficha(); }; $("#f-mas").onclick = () => { sel.q++; ficha(); };
$("#f-add").onclick = () => { const k = sel.p.id + "|" + sel.t, y = carro.find((x) => x.k === k); if (y) y.q += sel.q; else carro.push({ k, id: sel.p.id, t: sel.t, q: sel.q }); pinta(); $("#ficha").close(); $("#pedido").showModal(); };

// Pedido
let carro = []; try { carro = JSON.parse(sessionStorage.getItem("asfalto") || "[]"); } catch { carro = []; }
function pinta() {
  try { sessionStorage.setItem("asfalto", JSON.stringify(carro)); } catch { /* sin guardar */ }
  const n = carro.reduce((a, x) => a + x.q, 0), total = carro.reduce((a, x) => a + x.q * busca(x.id).p, 0);
  document.querySelectorAll("[data-cuenta]").forEach((x) => (x.textContent = n)); $("#vacio").hidden = !!n; $("#datos").hidden = !n; $("#total").textContent = "$" + total;
  $("#lineas").replaceChildren(...carro.map((x) => { const p = busca(x.id), li = el("li"), im = el("img"); Object.assign(im, { src: `img/${p.id}.webp`, width: 960, height: 1200, alt: "" }); const t = el("p"); t.append(el("b", "", p.n), el("span", "", `Talla ${x.t}, ${x.q} ${x.q === 1 ? "unidad" : "unidades"}`)); const b = el("button", "", "Quitar"); b.type = "button"; b.setAttribute("aria-label", "Quitar " + p.n); b.onclick = () => { carro = carro.filter((y) => y !== x); pinta(); }; t.append(b); li.append(im, t, el("strong", "", "$" + p.p * x.q)); return li; }));
  const nom = $("#d-nombre").value.trim(), dir = $("#d-dir").value.trim();
  $("#enviar").href = `https://wa.me/${TEL}?text=` + encodeURIComponent(`Hola! Quiero hacer este pedido:\n\n${carro.map((x) => `- ${x.q} x ${busca(x.id).n} (talla ${x.t}) $${busca(x.id).p * x.q}`).join("\n")}\n\nTotal: $${total}${nom ? "\nNombre: " + nom : ""}${dir ? "\nEnvío: " + dir : ""}`);
}
$("#d-nombre").oninput = $("#d-dir").oninput = pinta;
document.querySelectorAll("[data-abre]").forEach((b) => (b.onclick = () => $("#pedido").showModal()));
document.querySelectorAll("dialog").forEach((d) => { d.querySelector("[data-cierra]").onclick = () => d.close(); d.addEventListener("click", (e) => { if (e.target === d) d.close(); }); });

// Tu talla: la nuestra es unos 6 cm más ancha que la que ya te queda bien
const MED = { S: [56, 70], M: [59, 72], L: [62, 74], XL: [65, 76] };
Object.entries(MED).forEach(([t, [a, l]]) => { const tr = el("tr"); tr.dataset.t = t; const th = el("th", "", t); th.scope = "row"; tr.append(th, el("td", "", a), el("td", "", l)); $("#medidas").append(tr); });
const forma = (a, l) => { const k = 3.9, w = a * k, h = l * k, x = 210 - w / 2, y = 60; return `M${x + w * 0.3} ${y}Q210 ${y + 26} ${x + w * 0.7} ${y}L${x + w} ${y + 22}L${x + w + 62} ${y + 108}L${x + w + 16} ${y + 134}L${x + w} ${y + 100}V${y + h}H${x}V${y + 100}L${x - 16} ${y + 134}L${x - 62} ${y + 108}L${x} ${y + 22}Z`; };
const traza = (g, d, c) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", d); p.setAttribute("class", c); $(g).replaceChildren(p); };
function talla() {
  const c = +$("#cm").value, [t, m] = Object.entries(MED).reduce((a, b) => (Math.abs(b[1][0] - c - 6) < Math.abs(a[1][0] - c - 6) ? b : a)), dif = m[0] - c;
  $("#cm-t").textContent = c; document.querySelectorAll("#medidas tr").forEach((x) => x.classList.toggle("on", x.dataset.t === t));
  const v = $("#veredicto"); v.replaceChildren(el("b", "", t), el("span", "", dif < 3 ? "Te va a quedar casi igual que la tuya. No hay una más grande." : `Mide ${m[0]} cm: ${dif} más que la tuya. Es la gracia.`));
  traza("#la-nuestra", forma(m[0], m[1]), "nuestra"); traza("#la-tuya", forma(c, c * 1.32), "tuya");
}
$("#cm").oninput = talla; talla(); pinta();
