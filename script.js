const site = document.getElementById("site");
const sidebar = document.getElementById("sidebar");
const profileBtn = document.getElementById("profileBtn");
const profileMenu = document.getElementById("profileMenu");

if (sidebar) {
  sidebar.addEventListener("mouseenter", () => {
    if (window.innerWidth > 820) {
      site.classList.add("sidebar-open");
    }
  });

  sidebar.addEventListener("mouseleave", () => {
    if (window.innerWidth > 820) {
      site.classList.remove("sidebar-open");
    }
  });
}

profileBtn.addEventListener("click", () => {
  profileMenu.classList.toggle("open");
});

document.addEventListener("click", (event) => {
  const insideProfile =
    profileBtn.contains(event.target) || profileMenu.contains(event.target);

  if (!insideProfile) {
    profileMenu.classList.remove("open");
  }
});

const desktopNav = document.querySelectorAll(".nav-item");
const mobileNav = document.querySelectorAll(".mobile-nav-item");

function setActiveButton(group, clicked) {
  group.forEach((btn) => btn.classList.remove("active"));
  clicked.classList.add("active");
}

desktopNav.forEach((btn) => {
  btn.addEventListener("click", () => setActiveButton(desktopNav, btn));
});

mobileNav.forEach((btn) => {
  btn.addEventListener("click", () => setActiveButton(mobileNav, btn));
});

// ABOUT ME SECTION ANIMATION

// reveal on scroll
const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

// animate skill bars when visible
const skillBars = document.querySelectorAll(".skill-bar span");

const skillObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute("data-width");
        bar.style.width = width;
        observer.unobserve(bar);
      }
    });
  },
  {
    threshold: 0.4,
  }
);

skillBars.forEach((bar) => skillObserver.observe(bar));