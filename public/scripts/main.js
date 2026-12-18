const handleNav = (sourceElement, targetElement) => {
  sourceElement.addEventListener("click", (e) => {
    if (!targetElement.classList.contains("nav-open")) {
      targetElement.classList.add("nav-open");
    } else {
      targetElement.classList.remove("nav-open");
    }
  });
};

window.onload = () => {
  const mobileNav = document.querySelector("#mobileNav");
  const mobileNavMenu = document.querySelector("#navMenu");

  handleNav(mobileNavMenu, mobileNav);
};
