// Mobile Navigation Toggle
const mobileNavigation = function () {
  const navbarEl = document.querySelector(".navbar");
  const mobileNavbarButton = document.querySelector(
    ".actions__button--mobile-nav",
  );

  mobileNavbarButton.addEventListener("click", function () {
    const isOpen = navbarEl.classList.toggle("hidden");

    navbarEl.classList.toggle("flex", !isOpen);
    document.body.classList.toggle("overflow-y-hidden", !isOpen);
  });
};

export default mobileNavigation;