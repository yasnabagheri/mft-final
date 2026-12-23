// Sticky Header
const stickyHeader = function () {
  const headerEl = document.querySelector("header");
  const heroSectionEl = document.querySelector(".hero");

  const headerHeight = headerEl.offsetHeight;

  const heroObserver = new IntersectionObserver(
    function (entries) {
      const [entry] = entries;
      const isHeroVisible = entry.isIntersecting;

      headerEl.classList.toggle("header-sticky", !isHeroVisible);
    },
    {
      root: null,
      threshold: 0,
      rootMargin: `-${headerHeight}px`,
    },
  );

  heroObserver.observe(heroSectionEl);
};

export default stickyHeader;
