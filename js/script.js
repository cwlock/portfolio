// Header behaviour shared by every page.
//
// This script only switches classes on and off; css/styles.css decides how
// each state looks (see "Header states" there). It is loaded with `defer`,
// so the page's HTML is ready by the time it runs.

const header = document.querySelector("header");
const nav = document.getElementById("nav");
const menuButton = document.getElementById("nav-icon2");

// Give the header a white background once the page is scrolled.
function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 0);
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader(); // also right away, in case the page opens part-way down

// Mobile menu: the hamburger button opens and closes it; choosing a link
// or pressing Escape closes it.
function setMenuOpen(open) {
    nav.classList.toggle("open", open);
    menuButton.classList.toggle("open", open); // animates the hamburger into an X
    menuButton.setAttribute("aria-expanded", open); // tells screen readers
    document.body.classList.toggle("menu-open", open);
}
menuButton.addEventListener("click", () => setMenuOpen(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenuOpen(false);
        menuButton.focus();
    }
});

// Current year in the footer copyright.
document.getElementById("year").textContent = new Date().getFullYear();
