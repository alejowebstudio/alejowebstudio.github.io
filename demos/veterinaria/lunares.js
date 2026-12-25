// Lunares: calendario de vacunas, .ics y mensaje de WhatsApp.
const $ = (s) => document.querySelector(s);
const MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const DIA = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const mas = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), dos = (n) => String(n).padStart(2, "0");
const iso = (d, s = "-") => [d.getFullYear(), dos(d.getMonth() + 1), dos(d.getDate())].join(s);
const hoy = mas(new Date(), 0);
$("#mes").textContent = MES[hoy.getMonth()];

// [cuándo, función que da la fecha, qué lleva]
const sem = (n) => (d) => mas(d, n * 7), anio = (d) => new Date(d.getFullYear() + 1, d.getMonth(), d.getDate());
const CAL = {
  perro: [["8 semanas", sem(8), "Moquillo, hepatitis y parvovirus"], ["12 semanas", sem(12), "Segunda dosis y leptospirosis"], ["16 semanas", sem(16), "Última de cachorro y rabia"], ["Al año", anio, "Refuerzo de todas"]],
  gato: [["8 semanas", sem(8), "Trivalente: gripe, calicivirus y panleucopenia"], ["12 semanas", sem(12), "Segunda dosis. Leucemia, si va a salir a la calle"], ["16 semanas", sem(16), "Última de cachorro"], ["Al año", anio, "Refuerzo"]],
};
let animal = "perro";
function cartilla() {
  const [a, m, d] = $("#nacio").value.split("-").map(Number); if (!a) return;
  const nac = new Date(a, m - 1, d), n = $("#nombre").value.trim() || "tu " + animal, ev = [];
  $("#c-nombre").textContent = n;
  $("#dosis").replaceChildren(...CAL[animal].map(([cuando, f, que]) => {
    let x = f(nac); if (x.getDay() === 0) x = mas(x, 1);
    const li = document.createElement("li"), t = document.createElement("time"), b = document.createElement("b"), s = document.createElement("span"), p = document.createElement("p");
    s.textContent = cuando; t.dateTime = iso(x); t.textContent = `${DIA[x.getDay()]} ${x.getDate()} de ${MES[x.getMonth()]}${x.getFullYear() !== hoy.getFullYear() ? " de " + x.getFullYear() : ""}`;
    b.append(t); p.textContent = x < hoy ? que + ". Esta ya debería tenerla." : que; li.classList.toggle("pasada", x < hoy); li.append(s, b, p);
    if (x >= hoy) ev.push("BEGIN:VEVENT", `UID:${iso(x, "")}-${animal}@lunares.example`, "DTSTAMP:" + iso(hoy, "") + "T080000Z", "DTSTART;VALUE=DATE:" + iso(x, ""), `SUMMARY:Vacuna de ${n.replace(/[,;\\]/g, " ")}`, "DESCRIPTION:" + que.replace(/,/g, "\\,"), "BEGIN:VALARM", "TRIGGER:-P2D", "ACTION:DISPLAY", "DESCRIPTION:Toca vacuna", "END:VALARM", "END:VEVENT");
    return li;
  }));
  $("#ics").hidden = !ev.length;
  $("#ics").href = "data:text/calendar;charset=utf-8," + encodeURIComponent(["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Lunares//Ejemplo//ES", ...ev, "END:VCALENDAR"].join("\r\n"));
}
const quien = [...document.querySelectorAll(".quien button")];
const elige = (b) => { animal = b.dataset.a; quien.forEach((x) => { x.setAttribute("aria-checked", x === b); x.tabIndex = x === b ? 0 : -1; }); b.focus({ preventScroll: true }); cartilla(); };
quien.forEach((b, i) => { b.onclick = () => elige(b); b.onkeydown = (e) => { if (/Arrow/.test(e.key)) { e.preventDefault(); elige(quien[1 - i]); } }; });
$("#nacio").value = iso(mas(hoy, -46)); $("#nacio").max = iso(hoy);
$("#nacio").oninput = $("#nombre").oninput = cartilla; cartilla();

function mensaje() { $("#p-enviar").href = "https://wa.me/?text=" + encodeURIComponent(`Hola, soy ${$("#p-nombre").value.trim() || "Kira"} y vengo por ${$("#p-motivo").value}. Me viene mejor ${$("#p-rato").value}.`); }
["#p-nombre", "#p-motivo", "#p-rato"].forEach((s) => { $(s).oninput = mensaje; }); mensaje();
