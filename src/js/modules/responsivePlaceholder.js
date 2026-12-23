export function updatePlaceholders() {
  const inputs = document.querySelectorAll(".responsive-placeholder");

  const isMobile = window.innerWidth < 768;

  inputs.forEach((input) => {
    input.placeholder = isMobile
      ? "Enter your email address"
      : "Enter your email here";
  });
}
