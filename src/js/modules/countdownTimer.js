const countdownTimer = function () {
  let remainingTime = 15 * 60;

  const hoursEl = document.querySelector("#hours");
  const minutesEl = document.querySelector("#minutes");
  const secondsEl = document.querySelector("#seconds");

  let timerInterval;

  const updateTimer = function () {
    const hours = Math.floor(remainingTime / 3600);
    const minutes = Math.floor((remainingTime % 3600) / 60);
    const seconds = remainingTime % 60;

    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");

    if (remainingTime === 0) {
      clearInterval(timerInterval);
      return;
    }

    remainingTime--;
  };

  updateTimer();
  timerInterval = setInterval(updateTimer, 1000);
};

export default countdownTimer;
