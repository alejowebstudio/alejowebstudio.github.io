// Valdés & Ruano: la letra pequeña con su traducción, y la calculadora de plazos.
const $ = (s) => document.querySelector(s);
// En los textos, {n|frase} es una frase subrayada con su nota n.
const PAPELES = [
  { n: "Un finiquito", t: "Documento de liquidación y finiquito", p: ["El trabajador, que ha venido prestando servicios por cuenta de la empresa hasta el día de la fecha, percibe en este acto la cantidad que se detalla en concepto de liquidación de haberes.", "Con el percibo de dicha cantidad, el trabajador declara hallarse {0|saldado y finiquitado por todos los conceptos}, retributivos o de cualquier otra índole, que pudieran derivarse de la relación laboral, {1|comprometiéndose a nada más pedir ni reclamar}.", "Y para que conste, {2|firma el presente documento en prueba de conformidad} en el lugar y fecha indicados en el encabezamiento."],
    g: ["Estás diciendo que no te deben nada más: ni vacaciones, ni horas extra, ni la paga doble.", "Renuncias a reclamar. Un juez puede quitarle valor, pero es mejor no llegar ahí.", "Puedes firmar y escribir al lado «no conforme» y la fecha. Cobras igual y conservas el derecho a reclamar."] },
  { n: "Un alquiler", t: "Contrato de arrendamiento de vivienda", p: ["El arrendatario entrega en este acto una mensualidad de renta en concepto de fianza legal, que {0|le será restituida una vez constatado el buen estado de la vivienda}, y {1|deducidos los importes que procedan}.", "Serán de cuenta del arrendatario {2|las reparaciones de toda clase que precise la vivienda} durante la vigencia del contrato, así como los suministros individualizados."],
    g: ["Tiene un mes desde que le das las llaves. Después te debe también intereses.", "No vale descontar a ojo. Pídele las facturas de lo que diga que ha arreglado.", "Esto no puede ser. A ti te tocan las pequeñas, por el uso. La caldera y las tuberías son del casero."] },
  { n: "Un encargo", t: "Contrato de prestación de servicios", p: ["El precio pactado se abonará {0|a la recepción conforme de los trabajos}, mediante transferencia, {1|a noventa días fecha factura}.", "El prestador {2|cede en exclusiva, sin límite temporal ni territorial, todos los derechos} sobre el resultado de los trabajos, incluidos los materiales preparatorios."],
    g: ["No cobras hasta que el cliente diga que le gusta. Pon un plazo: si en siete días no dice nada, está aceptado.", "La ley no deja pasar de 60 días entre empresas.", "Regalas el trabajo para siempre, también los borradores. Limita el uso o ponle precio."] },
];
let papel = 0;
function lee(i) {
  const d = PAPELES[papel]; document.querySelectorAll("#hoja mark").forEach((m) => { const on = +m.dataset.i === i; m.classList.toggle("on", on); m.setAttribute("aria-pressed", on); });
  const b = document.createElement("b"); b.textContent = "Quiere decir:"; $("#glosa").replaceChildren(b, d.g[i]);
}
function abre(k) {
  papel = k; const d = PAPELES[k], h = document.createElement("h3"); h.textContent = d.t;
  $("#hoja").replaceChildren(h, ...d.p.map((t) => {
    const p = document.createElement("p");
    t.split(/(\{\d\|[^}]+\})/).forEach((x) => {
      const m = x.match(/^\{(\d)\|(.+)\}$/); if (!m) return p.append(x);
      const k = document.createElement("mark"); k.textContent = m[2]; k.dataset.i = m[1]; k.tabIndex = 0; k.setAttribute("role", "button");
      k.onclick = k.onmouseenter = k.onfocus = () => lee(+m[1]); k.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lee(+m[1]); } }; p.append(k);
    }); return p;
  }));
  [...$("#papeles").children].forEach((b, i) => b.setAttribute("aria-pressed", i === k)); lee(0);
}
PAPELES.forEach((d, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = d.n; b.onclick = () => abre(i); $("#papeles").append(b); });

// Plazos
const DIA = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"], MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const FIJOS = ["1-1", "1-6", "5-1", "8-15", "10-12", "11-1", "12-6", "12-8", "12-25"];
const mas = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
function viernesSanto(a) { const b = a % 19, c = Math.floor(a / 100), d = a % 100, e = (19 * b + c - Math.floor(c / 4) - Math.floor((c - Math.floor((c + 8) / 25) + 1) / 3) + 15) % 30, f = (32 + 2 * (c % 4) + 2 * Math.floor(d / 4) - e - (d % 4)) % 7, g = Math.floor((b + 11 * e + 22 * f) / 451), m = Math.floor((e + f - 7 * g + 114) / 31), k = ((e + f - 7 * g + 114) % 31) + 1; return mas(new Date(a, m - 1, k), -2); }
const habil = (d) => d.getDay() % 6 !== 0 && !FIJOS.includes(d.getMonth() + 1 + "-" + d.getDate()) && +d !== +viernesSanto(d.getFullYear());
const habiles = (d, n) => { while (n) { d = mas(d, 1); if (habil(d)) n--; } return d; };
const meses = (d, n) => { const r = new Date(d.getFullYear(), d.getMonth() + n, 1), fin = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate(); return new Date(r.getFullYear(), r.getMonth(), Math.min(d.getDate(), fin)); };
const HECHOS = [
  ["Me han despedido", "¿Qué día te despidieron?", (d) => habiles(d, 20), "Último día para reclamar", "Son 20 días hábiles. Presentar la papeleta de conciliación detiene el plazo.", true],
  ["Me deben nóminas", "¿Cuándo tenían que pagarte?", (d) => meses(d, 12), "Último día para reclamar esa nómina", "Un año, y se cuenta nómina a nómina: la más antigua se pierde primero."],
  ["No me devuelven la fianza", "¿Qué día entregaste las llaves?", (d) => meses(d, 1), "Desde ese día te deben intereses", "El casero tiene un mes. Después, mándale un burofax: es el primer paso."],
  ["Ha muerto un familiar", "¿Qué día falleció?", (d) => meses(d, 6), "Último día para el impuesto de sucesiones", "Seis meses. Se puede pedir una prórroga, pero hay que hacerlo dentro de los cinco primeros."],
  ["Me ha llegado una multa de tráfico", "¿Qué día la recibiste?", (d) => mas(d, 20), "Último día para pagar la mitad", "Son 20 días naturales. Si pagas con descuento, renuncias a presentar alegaciones."],
];
let hecho = 0; const hoy = mas(new Date(), 0), iso = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
function calcula() {
  const [, , f, pre, nota, h] = HECHOS[hecho], [a, m, d] = $("#fecha").value.split("-").map(Number); if (!a) return;
  const fin = f(new Date(a, m - 1, d)); let q = 0;
  for (let x = hoy; x < fin; x = mas(x, 1)) if (!h || habil(mas(x, 1))) q++;
  $("#d-pre").textContent = pre; $("#d-nota").textContent = nota;
  $("#d-fecha").textContent = `${DIA[fin.getDay()]} ${fin.getDate()} de ${MES[fin.getMonth()]}${fin.getFullYear() !== hoy.getFullYear() ? " de " + fin.getFullYear() : ""}`;
  $("#d-queda").textContent = fin < hoy ? "Ese día ya pasó. Llama igualmente: hay excepciones." : +fin === +hoy ? "Es hoy." : `Te quedan ${q} días${h ? " hábiles" : ""}.`;
}
function elige(i) { hecho = i; [...$("#hechos").children].forEach((b, j) => b.setAttribute("aria-pressed", j === i)); $("#l-fecha").firstChild.textContent = HECHOS[i][1]; calcula(); }
HECHOS.forEach((x, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = x[0]; b.onclick = () => elige(i); $("#hechos").append(b); });
$("#fecha").value = iso(mas(hoy, -4)); $("#fecha").oninput = calcula;
abre(0); elige(0);
