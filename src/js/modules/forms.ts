import { checkNumInputs } from "./checkNumInputs";

export const forms = (state: any) => {
  const forms = document.querySelectorAll("form"),
    inputs = document.querySelectorAll("input");

  checkNumInputs('[name="user_phone"]');

  const message = {
    loading: "loading...",
    succes: "Thanks, we are soon callback",
    failure: "Something wrong",
  };

  const postData = async (url: string, data: FormData) => {
    document.querySelector(".status")!.textContent = message.loading;

    let res = await fetch(url, {
      method: "POST",
      body: data,
    });

    return await res.text();
  };

  const clearInput = () => {
    inputs.forEach((input) => (input.value = ""));
  };

  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let statusMessage = document.createElement("div");
      statusMessage.classList.add("status");
      form.append(statusMessage);

      const formData = new FormData(form);
      if (form.getAttribute("data-calc") === "end") {
        for (let key in state) {
          formData.append(key, state[key]);
        }
      }

      postData("assets/server.php", formData)
        .then(() => (statusMessage.textContent = message.succes))
        .catch(() => (statusMessage.textContent = message.failure))
        .finally(() => {
          clearInput();
          setTimeout(() => statusMessage.remove(), 5000);
        });
    });
  });
};
