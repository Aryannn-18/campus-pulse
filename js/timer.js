/* ==========================================================================
   MEMBER 7: Study Timer
   Pomodoro countdown logic using setInterval() with SVG ring progress.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const TOTAL_TIME = 50 * 60;
  const RING_CIRCUMFERENCE = 565.49;

  let timeLeft = TOTAL_TIME;
  let timerId = null;

  const display = document.getElementById("time");
  const card = document.getElementById("card");
  const ring = document.getElementById("ring");
  const startBtn = document.getElementById("start");
  const pauseBtn = document.getElementById("pause");
  const resetBtn = document.getElementById("reset");

  function updateDisplay() {
    if (display) {
      const m = Math.floor(timeLeft / 60);
      const s = timeLeft % 60;
      display.textContent =
        String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    }

    if (ring) {
      const progress = (TOTAL_TIME - timeLeft) / TOTAL_TIME;
      ring.style.strokeDashoffset = String(RING_CIRCUMFERENCE * progress);
    }
  }

  function startTimer() {
    if (timerId !== null || timeLeft <= 0) return;

    if (card) {
      card.classList.remove("done");
      card.classList.add("running");
    }

    timerId = setInterval(() => {
      timeLeft--;
      updateDisplay();

      if (timeLeft <= 0) {
        clearInterval(timerId);
        timerId = null;
        if (card) {
          card.classList.remove("running");
          card.classList.add("done");
        }
        alert("Time's up! Take a break.");
      }
    }, 1000);
  }

  function pauseTimer() {
    clearInterval(timerId);
    timerId = null;
    if (card) {
      card.classList.remove("running");
    }
  }

  function resetTimer() {
    pauseTimer();
    timeLeft = TOTAL_TIME;
    if (card) {
      card.classList.remove("done");
    }
    updateDisplay();
  }

  if (startBtn) startBtn.addEventListener("click", startTimer);
  if (pauseBtn) pauseBtn.addEventListener("click", pauseTimer);
  if (resetBtn) resetBtn.addEventListener("click", resetTimer);

  updateDisplay();
});
