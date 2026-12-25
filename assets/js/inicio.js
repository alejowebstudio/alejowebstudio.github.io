// Portada: reloj, paseo por la calle, bloque de 266 ventanas y rótulo a tu nombre.
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];

// Direcciones antiguas que ahora viven en la página de precios
const VIEJAS = { "#servicios": "precios/", "#pago": "precios/#pago", "#dinamicas": "precios/#dinamica", "#calculadora": "precios/#calculadora" };
if (VIEJAS[location.hash]) location.replace(VIEJAS[location.hash]);

const reloj = () => { const d = new Date(); $("#hora").textContent = `Son las ${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")} y las ocho webs de esta calle están abiertas. Entra en la que quieras.`; };
reloj(); setInterval(reloj, 15000);

// La calle: se arrastra con el ratón, y las persianas de lejos esperan a que llegues
const paseo = $("#paseo");
const mira = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.remove("fuera"); mira.unobserve(e.target); } }), { root: paseo, threshold: .2 });
$$(".local").forEach((l) => { if (l.offsetLeft > paseo.clientWidth) { l.classList.add("fuera"); l.style.setProperty("--i", 0); mira.observe(l); } });
let tira = null;
paseo.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse" && e.button === 0) tira = { x: e.clientX, s: paseo.scrollLeft, m: false }; });
addEventListener("pointermove", (e) => { if (!tira) return; const d = e.clientX - tira.x; if (Math.abs(d) > 6 && !tira.m) { tira.m = true; paseo.classList.add("tirando"); } if (tira.m) paseo.scrollLeft = tira.s - d; });
addEventListener("pointerup", () => { if (!tira) return; const m = tira.m; tira = null; if (m) { addEventListener("click", (c) => { c.preventDefault(); c.stopPropagation(); }, { capture: true, once: true }); setTimeout(() => paseo.classList.remove("tirando"), 0); } });
paseo.addEventListener("dragstart", (e) => e.preventDefault());
const anda = (n) => paseo.scrollBy({ left: n * paseo.clientWidth * .62, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
$("#atras").onclick = () => anda(-1); $("#sigue").onclick = () => anda(1);
const topes = () => { $("#atras").disabled = paseo.scrollLeft < 8; $("#sigue").disabled = paseo.scrollLeft + paseo.clientWidth > paseo.scrollWidth - 8; }; paseo.addEventListener("scroll", topes, { passive: true }); topes();

// Las 266 ventanas: al señalar un grupo se apagan las demás
$$(".cuenta button").forEach((b) => { const pon = (v) => { $("#bloque").dataset.ver = v; $$(".cuenta button").forEach((x) => x.setAttribute("aria-pressed", v && x === b)); }; b.onclick = () => pon(b.getAttribute("aria-pressed") === "true" ? "" : b.dataset.k); });

// El local libre: tu nombre, tu letra y tu color
const LETRAS = [["Clásica", "Rozha"], ["De taller", "Big Shoulders"], ["Redonda", "Bagel"], ["Fina", "Italiana"], ["Seria", "Caslon C"], ["Ancha", "Gothic X"]];
const COLORES = [["azul", "#1f43c4", "#fff"], ["rojo", "#b3261e", "#fff"], ["verde", "#1d5a41", "#fff"], ["amarillo", "#f5b700", "#0f1833"], ["negro", "#16181d", "#fff"], ["rosa", "#f0c4cc", "#3a0f1e"]];
const mi = $("#mi-local"), nombre = $("#nombre"), rotulo = $("#rotulo"); let letra = 0, color = 0;
const opcion = (caja, datos, pinta, elige) => datos.forEach((d, i) => { const b = document.createElement("button"); b.type = "button"; pinta(b, d); b.setAttribute("aria-label", d[0]); b.onclick = () => { elige(i); rotula(); }; $(caja).append(b); });
opcion("#letras", LETRAS, (b, d) => { b.textContent = "Aa"; b.style.fontFamily = `"${d[1]}"`; }, (i) => (letra = i));
opcion("#colores", COLORES, (b, d) => { b.style.background = d[1]; }, (i) => (color = i));
function cabe() { rotulo.style.fontSize = ""; const c = rotulo.parentElement, max = c.clientWidth - 40; let t = Math.min(parseFloat(getComputedStyle(c).height) * .74, 90); rotulo.style.fontSize = t + "px"; const w = rotulo.scrollWidth; if (w > max) rotulo.style.fontSize = Math.max(15, (t * max) / w) + "px"; }
function rotula() {
  const n = nombre.value.trim(), v = n || "Tu negocio", [l, f] = LETRAS[letra], [c, fondo, tinta] = COLORES[color];
  mi.style.setProperty("--f", `"${f}"`); mi.style.setProperty("--fondo", fondo); mi.style.setProperty("--sobre", tinta); mi.classList.toggle("abierto", !!n);
  $$(".mi-nombre").forEach((e) => (e.textContent = v)); $$("#letras button").forEach((b, i) => b.setAttribute("aria-pressed", i === letra)); $$("#colores button").forEach((b, i) => b.setAttribute("aria-pressed", i === color));
  $("#pedir").textContent = n ? `Pedir la maqueta de ${n}` : "Pedir mi maqueta gratis";
  $("#pedir").href = "https://mail.google.com/mail/?view=cm&fs=1&to=alejo.webstudio@gmail.com&su=" + encodeURIComponent(n ? `Maqueta para ${n}` : "Quiero una maqueta gratis") + "&body=" + encodeURIComponent(`Hola, quiero ver cómo quedaría la web de ${n || "mi negocio"}.\n\nQué es (bar, peluquería, tienda...):\nCiudad y país:\nInstagram, Google Maps o web actual:\nWhatsApp:\n\nEn el rótulo he elegido letra ${l.toLowerCase()} y color ${c}.`);
  document.fonts.load(`40px "${f}"`, v).then(cabe, cabe); cabe();
}
nombre.addEventListener("input", rotula); addEventListener("resize", cabe); rotula();
$("#copiar").onclick = async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText("alejo.webstudio@gmail.com"); b.textContent = "Copiado"; } catch { b.textContent = "Cópialo a mano"; } setTimeout(() => (b.textContent = "Copiar"), 1800); };
