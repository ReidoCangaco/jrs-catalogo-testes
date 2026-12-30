/* JRS PUFFS — campanha de Ano-Novo 2027 */
(() => {
  "use strict";

  function setupNewYearCountdown() {
    const countdown = document.getElementById("new-year-countdown");
    if (!countdown || countdown.dataset.initialized === "true") return;
    countdown.dataset.initialized = "true";

    const targetTime = Date.parse("2027-01-01T00:00:00-03:00");
    const units = {
      days: countdown.querySelector('[data-countdown="days"]'),
      hours: countdown.querySelector('[data-countdown="hours"]'),
      minutes: countdown.querySelector('[data-countdown="minutes"]'),
      seconds: countdown.querySelector('[data-countdown="seconds"]'),
    };
    let intervalId;

    const finish = () => {
      if (intervalId) window.clearInterval(intervalId);
      countdown.classList.add("is-finished");
      countdown.innerHTML = '<p class="new-year-countdown-message"><strong>✨ Feliz 2027!</strong>Que o novo ano venha cheio de boas escolhas. Conte com a JRS Puffs!</p>';
    };

    const update = () => {
      const remaining = targetTime - Date.now();
      if (remaining <= 0) { finish(); return; }
      const totalSeconds = Math.floor(remaining / 1000);
      const values = {
        days: Math.floor(totalSeconds / 86400),
        hours: Math.floor((totalSeconds % 86400) / 3600),
        minutes: Math.floor((totalSeconds % 3600) / 60),
        seconds: totalSeconds % 60,
      };
      Object.entries(values).forEach(([unit, value]) => {
        units[unit].textContent = String(value).padStart(2, "0");
      });
    };

    update();
    if (!countdown.classList.contains("is-finished")) intervalId = window.setInterval(update, 1000);
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!document.body.classList.contains("new-year-theme")) return;
    setupNewYearCountdown();
  });
})();
