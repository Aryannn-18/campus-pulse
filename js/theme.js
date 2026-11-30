document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("campusPulseTheme");

  function applyTheme(theme) {
    if (theme === "dark") {
      document.body.classList.remove("light-mode");
      document.body.classList.add("dark-mode");
      if (toggleBtn) {
        toggleBtn.textContent = "Light Mode";
        toggleBtn.setAttribute("aria-pressed", "true");
      }
    } else {
      document.body.classList.remove("dark-mode");
      document.body.classList.add("light-mode");
      if (toggleBtn) {
        toggleBtn.textContent = "Dark Mode";
        toggleBtn.setAttribute("aria-pressed", "false");
      }
    }
  }

  if (savedTheme === "dark") {
    applyTheme("dark");
  } else {
    applyTheme("light");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      if (document.body.classList.contains("dark-mode")) {
        applyTheme("light");
        localStorage.setItem("campusPulseTheme", "light");
      } else {
        applyTheme("dark");
        localStorage.setItem("campusPulseTheme", "dark");
      }
    });
  }
});
