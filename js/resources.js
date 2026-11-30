document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const resourceCards = document.querySelectorAll(".resource-card");
  const resourceCountEl = document.getElementById("resource-count");
  const emptyStateEl = document.getElementById("empty-state");

  const totalCount = resourceCards.length;

  function filterResources(selectedCategory) {
    let visibleCount = 0;

    resourceCards.forEach((card) => {
      const cardCategory = card.dataset.category;
      const shouldShow =
        selectedCategory === "all" || cardCategory === selectedCategory;

      card.style.display = shouldShow ? "" : "none";

      if (shouldShow) {
        visibleCount += 1;
      }
    });

    if (resourceCountEl) {
      resourceCountEl.textContent = `Showing ${visibleCount} of ${totalCount} resources`;
    }

    if (emptyStateEl) {
      emptyStateEl.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {

      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      const selectedCategory = button.dataset.category || "all";
      filterResources(selectedCategory);
    });
  });
});
