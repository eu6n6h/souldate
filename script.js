// Official SoulDate social profile URLs.
const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/souldate.io/",
  threads: "https://www.threads.com/@souldate.io"
};

document.querySelectorAll("[data-social]").forEach((link) => {
  const platform = link.dataset.social;
  const url = SOCIAL_LINKS[platform];
  if (url && !url.includes("REPLACE_WITH_ACCOUNT")) {
    link.href = url;
  } else {
    link.href = "#coming-soon";
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Please add the real " + platform + " profile URL in script.js before publishing.");
    });
  }
});

const menuButton = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");
menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  mobileNav.classList.toggle("open", !isOpen);
});
mobileNav.querySelectorAll("a").forEach((item) => {
  item.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  });
});
