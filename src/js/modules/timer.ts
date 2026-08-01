export const timer = (id: string, deadline: string) => {
  const getTimeRamaining = (endtime: string) => {
    const t = Date.parse(endtime) - new Date().getTime(),
      seconds = Math.floor((t / 1000) % 60),
      minutes = Math.floor((t / 1000 / 60) % 60),
      hours = Math.floor((t / (1000 * 60 * 60)) % 24),
      days = Math.floor(t / (1000 * 60 * 60 * 24));

    return {
      total: t,
      seconds: seconds,
      minutes: minutes,
      hours: hours,
      days: days,
    };
  };

  const setClock = (selector: string, endtime: string) => {
    const timer = document.querySelector(selector) as HTMLElement,
      days = timer.querySelector("#days") as HTMLElement,
      seconds = timer.querySelector("#seconds") as HTMLElement,
      minutes = timer.querySelector("#minutes") as HTMLElement,
      hours = timer.querySelector("#hours") as HTMLElement,
      timeInterval = setInterval(updateClock, 1000);

    updateClock();

    function updateClock() {
      const t = getTimeRamaining(endtime);

      days.textContent = t.days < 10 ? `0${t.days}` : t.days.toString();
      seconds!.textContent =
        t.seconds < 10 ? `0${t.seconds}` : t.seconds.toString();
      minutes!.textContent =
        t.minutes < 10 ? `0${t.minutes}` : t.minutes.toString();
      hours!.textContent = t.hours < 10 ? `0${t.hours}` : t.hours.toString();

      if (t.total <= 0) {
        days.textContent = "00";
        seconds.textContent = "00";
        minutes.textContent = "00";
        hours.textContent = "00";

        clearInterval(timeInterval);
      }
    }
  };

  setClock(id, deadline);
};
