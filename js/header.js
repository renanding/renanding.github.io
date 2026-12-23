/* Tells the CSS how far the header has shrunk: 0 at the top of the page,
   1 once scrolled past SHRINK_OVER pixels. */
const SHRINK_OVER = 140;

function updateHeader() {
  const progress = Math.min(Math.max(window.scrollY / SHRINK_OVER, 0), 1);
  document.documentElement.style.setProperty("--shrunk", progress.toFixed(3));
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
