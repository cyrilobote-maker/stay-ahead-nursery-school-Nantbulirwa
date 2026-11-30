const menu = document.querySelector(".menu");
const nav = document.querySelector(".header nav");
if (menu && nav) {
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Paste your Google Business Profile / Google Maps share link below.
// Example: const SCHOOL_MAP_LINK = "https://maps.app.goo.gl/your-share-link";
const SCHOOL_MAP_LINK = "";
document.querySelectorAll(".map-link").forEach(link => {
  if (SCHOOL_MAP_LINK.trim()) {
    link.href = SCHOOL_MAP_LINK;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.addEventListener("click", event => {
      event.preventDefault();
      alert("Add your Google Maps share link in js/main.js, inside SCHOOL_MAP_LINK.");
    });
  }
});

