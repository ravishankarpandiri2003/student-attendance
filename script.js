// LOGIN FUNCTION

function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let correctUsername = "ravi";
    let correctPassword = "12345";

    if (username === correctUsername && password === correctPassword) {
        window.location.href = "dashboard.html";
    } else {
        alert("❌ Invalid Username or Password");
    }
}


// DASHBOARD COUNTERS

let presentCount = 0;
let absentCount = 0;


// LOAD STUDENTS

fetch("students.json")
    .then(response => response.json())
    .then(data => {

        let studentList = document.querySelector(".student-list");
        let attendanceSection = document.querySelector(".attendance-section");

        // Total Students Count
        let totalElement = document.getElementById("total-count");

        if (totalElement) {
            totalElement.innerText = data.length;
        }

        data.forEach(student => {

            // Student List

            if (studentList) {
                let div = document.createElement("div");

                div.classList.add("stud_names");
                div.innerHTML = student.name;

                studentList.appendChild(div);
            }

            // Attendance Section

            if (attendanceSection) {

                let row = document.createElement("div");

                row.classList.add("attendance-row");

                row.innerHTML = `
                    <span>${student.name}</span>

                    <span id="status-${student.id}">
                        Not Marked
                    </span>

                    <button class="present-btn"
                        onclick="markPresent(${student.id})">
                        Present
                    </button>

                    <button class="absent-btn"
                        onclick="markAbsent(${student.id})">
                        Absent
                    </button>
                `;

                attendanceSection.appendChild(row);
            }
        });
    });


// PRESENT BUTTON

function markPresent(id) {

    let status = document.getElementById(`status-${id}`);

    if (status.innerText !== "✅ Present") {

        if (status.innerText === "❌ Absent") {
            absentCount--;
        }

        presentCount++;

        status.innerText = "✅ Present";

        updateCounts();
    }
}


// ABSENT BUTTON

function markAbsent(id) {

    let status = document.getElementById(`status-${id}`);

    if (status.innerText !== "❌ Absent") {

        if (status.innerText === "✅ Present") {
            presentCount--;
        }

        absentCount++;

        status.innerText = "❌ Absent";

        updateCounts();
    }
}


// UPDATE COUNTS

function updateCounts() {

    let presentElement =
        document.getElementById("present-count");

    let absentElement =
        document.getElementById("absent-count");

    if (presentElement) {
        presentElement.innerText = presentCount;
    }

    if (absentElement) {
        absentElement.innerText = absentCount;
    }
}