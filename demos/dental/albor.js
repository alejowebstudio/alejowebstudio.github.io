// Dental Albor: agenda de ejemplo. Los huecos salen siempre iguales para el mismo día.
const $ = (s) => document.querySelector(s);
const DIA = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"], DC = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
const MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const FIESTAS = ["01-01", "01-06", "05-01", "06-24", "08-15", "09-11", "10-12", "11-01", "12-06", "12-08", "12-25", "12-26"];
const MOTIVOS = [["Primera visita", 40], ["Limpieza", 30], ["Me duele algo", 30], ["Revisión de un niño", 20], ["Seguir un tratamiento", 40]];
const dos = (n) => String(n).padStart(2, "0"), hora = (m) => Math.floor(m / 60) + ":" + dos(m % 60);
const ahora = new Date();

// Azar repetible: la misma fecha da siempre la misma agenda
function azar(semilla) { let x = semilla; return () => ((x = (x * 48271) % 2147483647) / 2147483647); }
function huecos(d) {
  const w = d.getDay(); if (w === 0 || FIESTAS.includes(dos(d.getMonth() + 1) + "-" + dos(d.getDate()))) return [];
  const r = azar(d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate()), fin = w === 6 ? 12 * 60 + 40 : 19 * 60 + 20, h = [];
  for (let m = w === 6 ? 540 : 480; m <= fin; m += 40) if (r() < 0.36 && !(m > 13 * 60 && m < 15 * 60)) h.push(m);
  const hoy = d.toDateString() === ahora.toDateString() ? ahora.getHours() * 60 + ahora.getMinutes() + 45 : 0;
  return h.filter((m) => m > hoy);
}
const agenda = [];
for (let i = 0; agenda.length < 12 && i < 30; i++) { const d = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() + i), h = huecos(d); if (h.length) agenda.push({ d, h, i }); }

let sel = { motivo: 0, dia: 0, hora: null };
const nombreDia = (a) => (a.i === 0 ? "hoy" : a.i === 1 ? "mañana" : `el ${DIA[a.d.getDay()]} ${a.d.getDate()}`);
const boton = (html, on, fn, etiqueta) => { const b = document.createElement("button"); b.type = "button"; b.append(...html); b.setAttribute("aria-pressed", on); if (etiqueta) b.setAttribute("aria-label", etiqueta); b.onclick = fn; return b; };
const el = (t, x) => { const e = document.createElement(t); e.textContent = x; return e; };

function pinta(foco) {
  $("#motivos").replaceChildren(...MOTIVOS.map(([t, m], i) => boton([t, el("small", m + " min")], i === sel.motivo, () => { sel.motivo = i; pinta("#motivos"); })));
  $("#dias").replaceChildren(...agenda.map((a, i) => boton([el("span", DC[a.d.getDay()]), el("b", a.d.getDate()), el("span", a.h.length === 1 ? "1 hueco" : a.h.length + " huecos")], i === sel.dia, () => { sel.dia = i; sel.hora = null; pinta("#dias"); }, `${DIA[a.d.getDay()]} ${a.d.getDate()} de ${MES[a.d.getMonth()]}, ${a.h.length} huecos`)));
  $("#horas").replaceChildren(...agenda[sel.dia].h.map((m) => boton([hora(m)], m === sel.hora, () => { sel.hora = m; pinta("#horas"); })));
  const a = agenda[sel.dia];
  $("#resumen").textContent = sel.hora == null ? "Elige una hora y te la guardamos." : `${MOTIVOS[sel.motivo][0]}, ${nombreDia(a)} a las ${hora(sel.hora)}.`;
  $("#confirmar").disabled = sel.hora == null;
  if (foco) $(foco + " [aria-pressed=true]")?.focus();
}
function confirma() {
  const a = agenda[sel.dia], [mot, min] = MOTIVOS[sel.motivo], n = $("#nombre").value.trim();
  $("#hecho-t").textContent = `${n ? n + ", te" : "Te"} esperamos ${nombreDia(a)} a las ${hora(sel.hora)}.`;
  const f = (m) => `${a.d.getFullYear()}${dos(a.d.getMonth() + 1)}${dos(a.d.getDate())}T${dos(Math.floor(m / 60))}${dos(m % 60)}00`;
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Dental Albor//Ejemplo//ES", "BEGIN:VEVENT", "UID:" + f(sel.hora) + "@dental-albor.example", "DTSTAMP:" + ahora.toISOString().replace(/[-:]|\.\d+/g, ""), "DTSTART:" + f(sel.hora), "DTEND:" + f(sel.hora + min), "SUMMARY:Dentista: " + mot, "LOCATION:Passeig de les Moreres 8 (ejemplo)", "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Mañana tienes dentista", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  $("#ics").href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
  $("#panel").hidden = true; $("#panel").style.display = "none"; $("#hecho").hidden = false; $("#hecho").focus();
}
const primero = agenda[0];
$("#h-dia").textContent = nombreDia(primero); $("#h-hora").textContent = "a las " + hora(primero.h[0]);
$("#quedo").onclick = () => { sel.dia = 0; sel.hora = primero.h[0]; if (!$("#hecho").hidden) vuelve(); pinta(); $("#cita").scrollIntoView(); $("#nombre").focus({ preventScroll: true }); };
function vuelve() { $("#hecho").hidden = true; $("#panel").hidden = false; $("#panel").style.display = ""; }
$("#confirmar").onclick = confirma; $("#otra").onclick = () => { vuelve(); pinta("#horas"); };
pinta();
