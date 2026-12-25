// Hoja de citas de ejemplo: al elegir una fila se ve el aviso que recibe el cliente.
const CITAS = [["10:30", "Ana Quispe", "Limpieza dental"], ["12:00", "Jordi Mas", "Revisión"], ["16:00", "Luis Mamani", "Ortodoncia"], ["17:30", "Rosa Flores", "Primera visita"]];
const $ = (s) => document.querySelector(s), man = new Date(); man.setDate(man.getDate() + 1); const f = `${String(man.getDate()).padStart(2, "0")}/${String(man.getMonth() + 1).padStart(2, "0")}`;
CITAS.forEach((c, i) => {
  const tr = document.createElement("tr"); tr.dataset.i = i; tr.tabIndex = 0; const th = document.createElement("th"); th.textContent = i + 2; tr.append(th);
  [f, ...c, "avisado"].forEach((x, k) => { const td = document.createElement("td"); td.textContent = x; if (k === 4) td.className = "ya"; tr.append(td); });
  const ve = () => { [...tr.parentElement.children].forEach((r) => r.setAttribute("aria-selected", r === tr)); $("#globo").textContent = `Hola ${c[1]}, te recordamos tu cita de ${c[2].toLowerCase()} mañana a las ${c[0]} en la clínica. Si no puedes venir, contesta a este mensaje.`; $("#asunto").textContent = `Tu cita de mañana a las ${c[0]}`; };
  tr.onclick = ve; tr.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ve(); } }; $("#citas").append(tr); if (!i) ve();
});
