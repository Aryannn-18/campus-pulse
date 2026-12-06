/* ==========================================================================
   MEMBER 8: Campus Map & FAQ
   Click-event handling for FAQ accordion items.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll(".cp-faq-details");

  faqItems.forEach((item) => {
    const summary = item.querySelector(".cp-faq-summary");
    if (!summary) return;

    summary.setAttribute("aria-expanded", item.hasAttribute("open") ? "true" : "false");

    summary.addEventListener("click", (event) => {
      event.preventDefault();
      const isOpen = item.hasAttribute("open");
      if (isOpen) {
        item.removeAttribute("open");
        summary.setAttribute("aria-expanded", "false");
      } else {
        item.setAttribute("open", "");
        summary.setAttribute("aria-expanded", "true");
      }
    });
  });
});
