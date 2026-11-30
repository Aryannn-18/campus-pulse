/* ==========================================================================
   MEMBER 5: Clubs Showcase
   JavaScript modal toggle and dynamic content injection
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("clubModal");
  const closeModalBtn = document.getElementById("closeModal");
  const cards = document.querySelectorAll(".club-card");

  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalTime = document.getElementById("modalTime");
  const joinForm = document.getElementById("clubJoinForm");

  // 1. Open Modal and populate data on card click
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const name = card.getAttribute("data-name");
      const desc = card.getAttribute("data-desc");
      const time = card.getAttribute("data-time");

      if (modalTitle) modalTitle.textContent = name;
      if (modalDesc) modalDesc.textContent = desc;
      if (modalTime) modalTime.textContent = time;

      if (modal) {
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
      }
    });
  });

  // 2. Close modal when clicking the 'X' button
  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      closeClubModal();
    });
  }

  // 3. Close modal if user clicks on the backdrop outside the modal box
  window.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeClubModal();
    }
  });

  // 4. Close modal on Escape key press (keyboard accessibility)
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && modal.classList.contains("open")) {
      closeClubModal();
    }
  });

  function closeClubModal() {
    if (modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
  }

  // 5. Handle static form submit
  if (joinForm) {
    joinForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const clubName = modalTitle ? modalTitle.textContent : "the club";
      alert(`Application to join ${clubName} submitted successfully!`);
      joinForm.reset();
      closeClubModal();
    });
  }
});
