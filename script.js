document.addEventListener("DOMContentLoaded", function () {
  const transition = document.querySelector(".page-transition");
  const revealLinks = document.querySelectorAll(".reveal-btn[href]");
  const floatingNav = document.getElementById("floatingNav");
  const hero = document.querySelector(".hero");
  const heroArrow = document.querySelector(".hero-arrow");

  revealLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      ) {
        return;
      }

      e.preventDefault();
      transition.classList.add("active");

      setTimeout(() => {
        window.location.href = href;
      }, 700);
    });
  });

  function toggleFloatingNav() {
    if (!hero || !heroArrow || !floatingNav) return;

    const arrowRect = heroArrow.getBoundingClientRect();

    if (arrowRect.bottom < 0) {
      floatingNav.classList.add("show");
    } else {
      floatingNav.classList.remove("show");
    }
  }

  window.addEventListener("scroll", toggleFloatingNav);
  window.addEventListener("resize", toggleFloatingNav);
  toggleFloatingNav();
});