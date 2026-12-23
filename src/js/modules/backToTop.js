const backToTop = function () {
  const scrollToTopButton = document.querySelector(".scrollToTop");

  window.addEventListener("scroll", function () {
    scrollToTopButton.classList.toggle("hidden", window.scrollY < 300);
  });

  scrollToTopButton.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
};

export default backToTop;
