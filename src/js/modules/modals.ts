export const modals = () => {
  function bindModal(
    triggerSelector: string,
    modalSelector: string,
    closeSelector: string,
  ) {
    const trigger = document.querySelectorAll(triggerSelector),
      close = document.querySelector(closeSelector) as HTMLElement,
      modal = document.querySelector(modalSelector) as HTMLElement;

    trigger.forEach((item) => {
      item.addEventListener("click", (e) => {
        if (e.target) {
          e.preventDefault();
        }

        modal.style.display = "block";
        document.body.style.overflow = "hidden";
      });
    });

    close.addEventListener("click", () => {
      modal.style.display = "none";
      document.body.style.overflow = "";
    });

    modal.addEventListener("click", (e) => {
      if (modal === e.target) {
        modal.style.display = "none";
        document.body.style.overflow = "";
      }
    });
  }

  function showModalByTime(selector: string, time: number) {
    setTimeout(() => {
      const modal = document.querySelector(selector) as HTMLElement;
      if (modal) {
        modal.style.display = "block";
        document.body.style.overflow = "hidden";
      }
    }, time);
  }

  bindModal(
    ".popup_engineer_btn",
    ".popup_engineer",
    ".popup_engineer .popup_close",
  );

  bindModal(".phone_link", ".popup", ".popup .popup_close");

  showModalByTime(".popup", 3000);
};
