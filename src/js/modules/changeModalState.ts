import { checkNumInputs } from "./checkNumInputs";

export const changeModalState = (state: any) => {
  const windowForm = document.querySelectorAll(
      ".balcon_icons_img",
    ) as NodeListOf<HTMLInputElement>,
    windowWidth = document.querySelectorAll(
      "#width",
    ) as NodeListOf<HTMLInputElement>,
    windowHeigth = document.querySelectorAll(
      "#height",
    ) as NodeListOf<HTMLInputElement>,
    windowType = document.querySelectorAll(
      "#view_type",
    ) as NodeListOf<HTMLInputElement>,
    windowProfile = document.querySelectorAll(
      ".checkbox",
    ) as NodeListOf<HTMLInputElement>;

  checkNumInputs("#width");
  checkNumInputs("#height");

  function bindActionToElems<T extends HTMLInputElement>(
    event: string,
    elem: NodeListOf<T>,
    prop: string,
  ) {
    elem.forEach((form, i) => {
      form.addEventListener(event, () => {
        switch (form.nodeName) {
          case "SPAN":
            state[prop] = i;
            break;
          case "INPUT":
            if (form.getAttribute("type") === "checkbox") {
              i === 0 ? (state[prop] = "cold") : (state[prop] = "Warm");
              elem.forEach((box, j) => {
                box.checked = false;
                if (j === i) {
                  box.checked = true;
                }
              });
            } else {
              state[prop] = form.value;
            }
            break;
          case "SELECT":
            break;
        }
      });
    });
  }

  bindActionToElems("click", windowForm, "form");
  bindActionToElems("input", windowHeigth, "height");
  bindActionToElems("input", windowWidth, "width");
  bindActionToElems("change", windowType, "type");
  bindActionToElems("change", windowProfile, "profile");
};
