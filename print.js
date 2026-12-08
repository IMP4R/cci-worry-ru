"use strict";

for (const button of document.querySelectorAll("[data-print]")) {
  button.addEventListener("click", () => window.print());
  button.hidden = false;
}

// Add a keyboard stop only where the table actually scrolls.
const tableObserver = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    const box = target.closest(".table-scroll");
    if (box.scrollWidth > box.clientWidth) box.tabIndex = 0;
    else box.removeAttribute("tabindex");
  }
});
for (const box of document.querySelectorAll(".table-scroll")) {
  tableObserver.observe(box);
  tableObserver.observe(box.firstElementChild);
}
