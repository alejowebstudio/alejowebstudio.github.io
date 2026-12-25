// Calculadora de la página de precios: rellena el talonario.
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const CORREO = "alejo.webstudio@gmail.com";
function calcula() {
  const w = $("input[name=web]:checked"), base = +w.value, medida = base === 0, hace = w.id === "w-hace", fx = $("#hace"), l = [];
  fx.disabled = !hace; const f = hace ? $$("#hace input:checked").map((i) => i.value) : []; let t = base;
  l.push([w.dataset.n, medida ? "a medida" : base]); f.forEach((x, i) => { if (i) t += 30; l.push([x, i ? 30 : "incluido"]); });
  if ($("#x-en").checked) { t += 25; l.push(["Versión en inglés", 25]); }
  const p = Math.max(0, Math.min(10, parseInt($("#x-pag").value, 10) || 0)); if (p) { t += 20 * p; l.push([p === 1 ? "Una página más" : `${p} páginas más`, 20 * p]); }
  if ($("#x-wa").checked) { t += 25; l.push(["WhatsApp Business configurado", 25]); }
  const mes = $("#x-man").checked, a = Math.ceil(t / 2);
  $("#lineas").replaceChildren(...l.map(([n, v]) => { const li = document.createElement("li"), s = document.createElement("span"), b = document.createElement("span"); s.textContent = n; b.textContent = v; li.append(s, b); return li; }));
  $("#total").textContent = medida ? "A medida" : t; $("#usd").hidden = medida;
  $("#mitades").textContent = medida ? "Me cuentas qué vendes y te doy un precio cerrado antes de empezar." : `${a} para empezar y ${t - a} cuando esté terminada.`;
  $("#mes").hidden = !mes;
  const res = `Quiero: ${l[0][0]}\n${l.slice(1).map(([n, v]) => `- ${n}: ${v}`).join("\n")}${mes ? "\n- Mantenimiento: 10 al mes" : ""}\nTotal: ${medida ? "a medida" : t + " USD"}\n\nNegocio:\nCiudad y país:\nInstagram, Google Maps o web actual:\nWhatsApp:\n`;
  $("#manda").href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + CORREO + "&su=" + encodeURIComponent(`${l[0][0]}${medida ? "" : ` (${t} USD)`}`) + "&body=" + encodeURIComponent(res); $("#copia").dataset.t = `Para: ${CORREO}\n${res}`;
}
$("#cuentas").addEventListener("input", calcula); $("#cuentas").addEventListener("submit", (e) => e.preventDefault()); calcula();
$("#copia").onclick = async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText(b.dataset.t); b.textContent = "Copiado"; } catch { b.textContent = "No se ha podido copiar"; } setTimeout(() => (b.textContent = "Copiar el presupuesto"), 1800); };
