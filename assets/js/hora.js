// Qué cielo toca según la hora de quien visita. Se puede probar con ?cielo=dia, tarde o noche.
(function () { var d = new Date(), h = d.getHours() + d.getMinutes() / 60, q = /[?&]cielo=(dia|tarde|noche)/.exec(location.search); document.documentElement.dataset.cielo = q ? q[1] : h >= 8 && h < 18 ? "dia" : (h >= 7 && h < 8) || (h >= 18 && h < 20) ? "tarde" : "noche"; })();
