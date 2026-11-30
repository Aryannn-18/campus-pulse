/* ==========================================================================
   *** MEMBER 9 (THEME UTILITY) — ENHANCEMENT & REQUIREMENTS ***
   STARTER CODE IS ALREADY PROVIDED BELOW SO PAGES DO NOT BREAK.
   YOUR REQUIREMENTS (ON BRANCH: member-9-theme):
   1. ENHANCE the Theme Switcher UI (icons / animated toggle state / ARIA).
   2. KEEP #theme-toggle swapping the `dark-mode` class on <body> across all pages.
   3. ENSURE theme preference persists cleanly across page navigation.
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
