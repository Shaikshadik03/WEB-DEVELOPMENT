
function calculate() {
    const totalInput = document.getElementById("total");
    const attendedInput = document.getElementById("attended");

    const total = Number(totalInput.value);
    const attended = Number(attendedInput.value);

    const percentage = document.getElementById("percentage");
    const status = document.getElementById("status");
    const progressBar = document.getElementById("progressBar");

    // Input validation
    if (
        totalInput.value === "" ||
        attendedInput.value === "" ||
        !Number.isInteger(total) ||
        !Number.isInteger(attended) ||
        total <= 0 ||
        attended < 0 ||
        attended > total
    ) {
        percentage.textContent = "--%";
        percentage.className = "danger";
        status.className = "danger";
        status.textContent = "Please enter valid class counts.";
        progressBar.style.width = "0%";
        return;
    }

    // Calculate attendance percentage
    const attendance = (attended / total) * 100;

    percentage.textContent = attendance.toFixed(2) + "%";
    progressBar.style.width = attendance + "%";

    if (4 * attended >= 3 * total) {

        // Calculate classes that can be missed
        const skip = Math.floor((4 * attended - 3 * total) / 3);

        percentage.className = "safe";
        status.className = "safe";
        progressBar.style.background = "#16a34a";

        status.textContent =
            `Safe! You can skip up to ${skip} classes.`;

    } else {

        // Calculate additional classes required
        const needed = 3 * total - 4 * attended;

        percentage.className = "danger";
        status.className = "danger";
        progressBar.style.background = "#ef4444";

        status.textContent =
            `You need to attend ${needed} consecutive classes to reach 75%.`;
    }
}
