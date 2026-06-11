let presentCount = 0;
let absentCount = 0;

function markPresent(id) {
    const status = document.getElementById(id);

    // Already Present
    if (status.innerText === "✅ Present") {
        return;
    }

    // Absent nundi Present ki change
    if (status.innerText === "❌ Absent") {
        absentCount--;
        presentCount++;
    }
    // First time Present
    else {
        presentCount++;
    }

    status.innerText = "✅ Present";
    status.style.color = "#10b981";

    updateCounts();
}

function markAbsent(id) {
    const status = document.getElementById(id);

    // Already Absent
    if (status.innerText === "❌ Absent") {
        return;
    }

    // Present nundi Absent ki change
    if (status.innerText === "✅ Present") {
        presentCount--;
        absentCount++;
    }
    // First time Absent
    else {
        absentCount++;
    }

    status.innerText = "❌ Absent";
    status.style.color = "#ef4444";

    updateCounts();
}

function updateCounts() {
    document.getElementById("present-count").innerText = presentCount;
    document.getElementById("absent-count").innerText = absentCount;

    document.getElementById("total-count").innerText =
        presentCount + absentCount;
}

// Page Load Animation
window.onload = () => {
    document.getElementById("present-count").innerText = 0;
    document.getElementById("absent-count").innerText = 0;
};