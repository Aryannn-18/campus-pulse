/* ==========================================================================
   MEMBER 3: GPA Calculator
   Add DOM JavaScript arithmetic to calculate and display up to 6 subjects' GPA.
   ========================================================================== */
document.getElementById("gradeForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let total = 0;
    let count = 0;

    for (let i = 1; i <= 6; i++) {

        let input = document.getElementById("subject" + i);
        let value = input.value;

        if (value !== "") {

            let marks = Number(value);

            if (marks < 0 || marks > 100) {
                document.getElementById("result").innerHTML =
                    "Please enter marks between 0 and 100.";
                return;
            }

            total += marks;
            count++;
        }
    }

    if (count === 0) {
        document.getElementById("result").innerHTML =
            "Please enter marks for at least one subject.";
        return;
    }

    let average = total / count;

    document.getElementById("result").innerHTML =
        "Total Marks: " + total + "<br>" +
        "Subjects Entered: " + count + "<br>" +
        "Average: " + average.toFixed(2) + "%";

});
