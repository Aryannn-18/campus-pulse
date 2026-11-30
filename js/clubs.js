document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("clubModal");
  const closeModalBtn = document.getElementById("closeModal");
  const cards = document.querySelectorAll(".club-card");

  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalTime = document.getElementById("modalTime");
  const joinForm = document.getElementById("clubJoinForm");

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

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      closeClubModal();
    });
  }

  window.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeClubModal();
    }
  });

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
