export const forms = () => {
  const forms = document.querySelectorAll("form"),
    inputs = document.querySelectorAll("input"),
    phoneInputs = document.querySelectorAll<HTMLInputElement>(
      '[name="user_phone"]',
    );

  phoneInputs.forEach((input) => {
    input.addEventListener("input", () => {
      input.value = input.value.replace(/\D/, "");
    });
  });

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
