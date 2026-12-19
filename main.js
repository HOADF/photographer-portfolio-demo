// Навигация без внешних зависимостей.
document.documentElement.classList.add("js");
const toggle = document.getElementById("menuToggle");
const menu = document.getElementById("mobileMenu");
const closeButton = document.getElementById("menuClose");
const overlay = document.getElementById("overlay");
const narrow = matchMedia("(max-width: 1050px)");
function openMenu() {
  if (!narrow.matches || !menu.hidden) return;
  menu.hidden = false;
  overlay.hidden = false;
  menu.classList.add("mobile-menu--open");
  overlay.classList.add("overlay--visible");
  document.body.classList.add("menu-open");
  toggle.setAttribute("aria-expanded", "true");
  closeButton.focus();
}
function closeMenu(restore = true) {
  if (menu.hidden) return;
  menu.classList.remove("mobile-menu--open");
  overlay.classList.remove("overlay--visible");
  menu.hidden = true;
  overlay.hidden = true;
  document.body.classList.remove("menu-open");
  toggle.setAttribute("aria-expanded", "false");
  if (restore && narrow.matches) toggle.focus();
}
toggle.addEventListener("click", openMenu);
closeButton.addEventListener("click", () => closeMenu());
overlay.addEventListener("click", () => closeMenu());
menu.querySelectorAll("a[href^='#']").forEach(link => link.addEventListener("click", () => {
  const section = document.querySelector(link.hash);
  closeMenu(false);
  if (section) {
    section.setAttribute("tabindex", "-1");
    section.focus({preventScroll: true});
  }
}));
document.addEventListener("keydown", event => {
  if (menu.hidden) return;
  if (event.key === "Escape") { event.preventDefault(); closeMenu(); }
  if (event.key === "Tab") {
    const focusables = Array.from(menu.querySelectorAll("button, a[href]"));
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (event.shiftKey && (document.activeElement === first || !menu.contains(document.activeElement))) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !menu.contains(document.activeElement))) {
      event.preventDefault(); first.focus();
    }
  }
});
narrow.addEventListener("change", () => { if (!narrow.matches) closeMenu(false); });
