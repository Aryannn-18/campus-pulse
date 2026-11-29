/* ==========================================================================
   MEMBER 6: Events Noticeboard
   Date input minimum enforcement and validated event submission behavior.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const eventDate = document.querySelector("#event-date");
  const eventForm = document.querySelector("#event-form");
  const formStatus = document.querySelector("#form-status");

  if (eventDate) {
    const now = new Date();
    eventDate.min = new Date(
      now.getTime() - now.getTimezoneOffset() * 60000
    ).toISOString().slice(0, 10);
  }

  if (eventForm && formStatus) {
    eventForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!event.currentTarget.reportValidity()) return;

      formStatus.textContent = "Thanks! Your event details are ready for review.";
      event.currentTarget.reset();
    });
  }
});
