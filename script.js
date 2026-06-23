/* =========================
   MENU NAVIGATION
========================= */

function showSection(sectionId) {

    const pages =
        document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    document
        .getElementById(sectionId)
        .classList.add("active");
}

/* Open dashboard first */
showSection("dashboardPage");


/* =========================
   SUBJECT TRACKER
========================= */

const subjectInput =
    document.getElementById("subjectInput");

const addSubjectBtn =
    document.getElementById("addSubjectBtn");

const subjectsList =
    document.getElementById("subjectsList");

const subjectCount =
    document.getElementById("subjectCount");

let subjects =
    JSON.parse(
        localStorage.getItem("subjects")
    ) || [];

function renderSubjects() {

    subjectsList.innerHTML = "";

    let completed = 0;

    subjects.forEach((subject, index) => {

        if (subject.checked) completed++;

        const div =
            document.createElement("div");

        div.classList.add("subject-item");

        div.innerHTML = `
            <div class="subject-left">

                <input type="checkbox"
                    ${subject.checked ? "checked" : ""}
                    onchange="toggleSubject(${index})">

                <span>${subject.name}</span>

            </div>

            <button class="subject-delete"
                onclick="deleteSubject(${index})">
                Delete
            </button>
        `;

        subjectsList.appendChild(div);
    });

    subjectCount.textContent = completed;

    localStorage.setItem(
        "subjects",
        JSON.stringify(subjects)
    );
}

function addSubject() {

    const name =
        subjectInput.value.trim();

    if (!name) return;

    subjects.push({
        name,
        checked: false
    });

    subjectInput.value = "";

    renderSubjects();
}

function toggleSubject(index) {

    subjects[index].checked =
        !subjects[index].checked;

    renderSubjects();
}

function deleteSubject(index) {

    subjects.splice(index, 1);

    renderSubjects();
}

/* Make functions global for HTML */
window.toggleSubject = toggleSubject;
window.deleteSubject = deleteSubject;

addSubjectBtn.addEventListener("click", addSubject);

subjectInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addSubject();
    }
});

renderSubjects();


/* =========================
   NOTES SYSTEM
========================= */

const summary =
    document.getElementById("summary");

const saveBtn =
    document.getElementById("saveBtn");

summary.value =
    localStorage.getItem("notes") || "";

saveBtn.addEventListener("click", () => {

    localStorage.setItem("notes", summary.value);

    saveBtn.textContent = "Saved ✓";

    setTimeout(() => {
        saveBtn.textContent = "Save Notes";
    }, 2000);

});


/* =========================
   TIMER SYSTEM
========================= */

const timerDisplay =
    document.getElementById("timer");

const startBtn =
    document.getElementById("startBtn");

const pauseBtn =
    document.getElementById("pauseBtn");

const resetBtn =
    document.getElementById("resetBtn");

const breakReminder =
    document.getElementById("breakReminder");

const sessionCount =
    document.getElementById("sessionCount");

let timeLeft = 25 * 60;
let timer = null;

let sessions =
    parseInt(localStorage.getItem("sessions")) || 0;

sessionCount.textContent = sessions;

function updateTimer() {

    const minutes =
        Math.floor(timeLeft / 60);

    const seconds =
        timeLeft % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

updateTimer();

startBtn.addEventListener("click", () => {

    if (timer) return;

    breakReminder.textContent = "";

    timer = setInterval(() => {

        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {

            clearInterval(timer);
            timer = null;

            sessions++;

            localStorage.setItem("sessions", sessions);

            sessionCount.textContent = sessions;

            breakReminder.textContent =
                "🎉 Great job! Take a 5-minute break.";

            alert("Session complete! Take a break.");
        }

    }, 1000);

});

pauseBtn.addEventListener("click", () => {

    clearInterval(timer);
    timer = null;

});

resetBtn.addEventListener("click", () => {

    clearInterval(timer);
    timer = null;

    timeLeft = 25 * 60;

    updateTimer();

    breakReminder.textContent = "";
});


/* =========================
   INITIAL LOAD
========================= */

renderSubjects();
showSection("dashboardPage");