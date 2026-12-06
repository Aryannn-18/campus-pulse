/* ==========================================================================
   MEMBER 3: GPA Calculator
   DOM JavaScript arithmetic to calculate and display up to 6 subjects' average.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("gradeForm");
  const result = document.getElementById("result");

  if (!form || !result) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let total = 0;
    let count = 0;

    for (let i = 1; i <= 6; i++) {
      const input = document.getElementById("subject" + i);
      if (!input) continue;

      const value = input.value.trim();
      if (value !== "") {
        const marks = Number(value);

        if (Number.isNaN(marks) || marks < 0 || marks > 100) {
          result.textContent = "Please enter marks between 0 and 100.";
          return;
        }

        total += marks;
        count++;
      }
    }

    if (count === 0) {
      result.textContent = "Please enter marks for at least one subject.";
      return;
    }

    const average = total / count;

    result.innerHTML =
      "Total Marks: " + total + "<br>" +
      "Subjects Entered: " + count + "<br>" +
      "Average: " + average.toFixed(2) + "%";
  });
});
