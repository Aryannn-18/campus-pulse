/* ==========================================================================
   MEMBER 9: Theme Utility
   Deliverables: Swap Dark/Light mode class on <body> when #theme-toggle is clicked.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("campusPulseTheme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }

  const updateLabel = () => {
    if (!toggleBtn) return;
    const isDark = document.body.classList.contains("dark-mode");
    toggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
  };

  updateLabel();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      localStorage.setItem("campusPulseTheme", isDark ? "dark" : "light");
      updateLabel();
    });
  }
});
