export const tabs = (
  headerSelector: string,
  tabSelector: string,
  contentSelector: string,
  activeClass: string,
) => {
  const header = document.querySelector(headerSelector) as HTMLElement,
    tabs = document.querySelectorAll(tabSelector) as NodeListOf<HTMLElement>,
    contents = document.querySelectorAll(
      contentSelector,
    ) as NodeListOf<HTMLElement>;

  function hideTabContent() {
    contents.forEach((item) => {
      item.style.display = "none";
    });

    tabs.forEach((item) => {
      item.classList.remove(activeClass);
    });
  }

  function showTabContent(i = 0) {
    contents[i].style.display = "block";
    tabs[i].classList.add(activeClass);
  }

  hideTabContent();
  showTabContent();

  header.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;

    if (
      target &&
      (target.getAttribute(tabSelector.replace(/\./, "")) ||
        (target.parentNode as HTMLElement).classList.contains(
          tabSelector.replace(/\./, ""),
        ))
    ) {
      tabs.forEach((item, i) => {
        if (target == item || target.parentNode == item) {
          hideTabContent();
          showTabContent(i);
        }
      });
    }
  });
};
