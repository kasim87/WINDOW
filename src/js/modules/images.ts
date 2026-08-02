export const images = () => {
  const imgPopup = document.createElement("div"),
    workSection = document.querySelector(".works"),
    bigImage = document.createElement("img");

  imgPopup.classList.add("popup_image");
  workSection?.append(imgPopup);
  bigImage.style.width = "500px";
  bigImage.style.height = "400px";
  imgPopup.append(bigImage);

  imgPopup.style.justifyContent = "center";
  imgPopup.style.alignItems = "center";
  imgPopup.style.display = "none";

  workSection?.addEventListener("click", (e) => {
    e.preventDefault();

    let target = e.target as HTMLElement;

    if (target && target.classList.contains("preview")) {
      imgPopup.style.display = "flex";
      const path = (target.parentNode as HTMLElement).getAttribute("href");
      bigImage.setAttribute("src", path!);
    }

    if (target && target.matches("div.popup")) {
      imgPopup.style.display = "none";
    }
  });
};
