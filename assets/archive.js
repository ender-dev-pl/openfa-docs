// The unenhanced archive stays accessible on every screen.
const archive = document.querySelector(".archive");
const mobile = window.matchMedia("(max-width: 760px)");
const entries = [...document.querySelectorAll(".journal-entry")];
const links = new Map([...archive.querySelectorAll("a")].map(link => [link.hash, link]));
const language = document.querySelector(".language-switch");
const header = document.querySelector(".site-header");
let current;

function resizeArchive() {
  archive.open = !mobile.matches;
}

function markEntry() {
  const edge = header.getBoundingClientRect().bottom + 48;
  const entry = entries.findLast(item => item.getBoundingClientRect().top <= edge) || entries[0];
  const link = links.get("#" + entry.id);
  if (!link || link === current) return;

  const month = link.closest("details");
  const previousMonth = current?.closest("details");
  if (previousMonth && previousMonth !== month) previousMonth.open = false;

  current?.removeAttribute("aria-current");
  current = link;
  current.setAttribute("aria-current", "location");
  month.open = true;
  language.hash = entry.id;
  if (!mobile.matches && archive.open) {
    const nav = archive.parentElement;
    const bounds = nav.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.top < bounds.top) nav.scrollTop -= bounds.top - item.top + 8;
    if (item.bottom > bounds.bottom) nav.scrollTop += item.bottom - bounds.bottom + 8;
  }
}

resizeArchive();
mobile.addEventListener("change", resizeArchive);
archive.addEventListener("click", event => {
  if (mobile.matches && event.target.closest("a") && !event.ctrlKey && !event.metaKey) {
    archive.open = false;
  }
});

markEntry();
window.addEventListener("scroll", markEntry, { passive: true });
window.addEventListener("resize", markEntry);
