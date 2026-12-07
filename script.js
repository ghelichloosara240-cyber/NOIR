// NOIR - Task Manager

// Find HTML elements
const taskInput = document.getElementById("task-input");
const addButton = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

const completedCount = document.getElementById("completed-count");
const pendingCount = document.getElementById("pending-count");

// LOAD SAVED TASKS

const today = new Date().toLocaleDateString("en-CA");

let allTasks = JSON.parse(localStorage.getItem("noir-all-tasks")) || [];

const oldTasks = JSON.parse(localStorage.getItem("noir-tasks")) || [];

oldTasks.forEach(task => {
    if (!task.date) {
        task.date = today;
    }

    if (!allTasks.some(savedTask => savedTask.id === task.id)) {
        allTasks.push(task);
    }
});

localStorage.setItem("noir-all-tasks", JSON.stringify(allTasks));
localStorage.setItem("noir-tasks", JSON.stringify([]));

let tasks = allTasks.filter(task => task.date === today);
    
// Save tasks
function saveTasks() {
    allTasks = allTasks.filter(task => task.date !== today);

    const todaysTasks = tasks.map(task => ({
        ...task,
        date: today
    }));

    allTasks.push(...todaysTasks);

    localStorage.setItem("noir-all-tasks", JSON.stringify(allTasks));
    localStorage.setItem("noir-tasks", JSON.stringify(tasks));
}

// Update task statistics
function updateCounts() {
    const completed = tasks.filter(task => task.completed).length;
    const pending = tasks.length - completed;

    completedCount.textContent = completed;
    pendingCount.textContent = pending;
}

// Display tasks
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        if (task.completed) {
            taskText.classList.add("completed");
        }

        // Complete or uncomplete a task
        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        // Delete task
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter(item => item.id !== task.id);
            saveTasks();
            renderTasks();
        });

        li.append(checkbox, taskText, deleteButton);
        taskList.appendChild(li);
    });

    updateCounts();
}

// Add a new task
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    renderTasks();
}

// Button click
addButton.addEventListener("click", addTask);

// Press Enter to add a task
taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

// Initial display
renderTasks();
// LIVE CLOCK

function updateClock() {
    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString();

    document.getElementById("date").textContent =
        now.toLocaleDateString();
}

updateClock();

setInterval(updateClock, 1000);
// STUDY TRACKER

const subjectInput = document.getElementById("study-subject");
const minutesInput = document.getElementById("study-minutes");
const addSessionButton = document.getElementById("add-session");
const studyList = document.getElementById("study-list");

const studyToday = new Date().toLocaleDateString("en-CA");

let allStudySessions = JSON.parse(localStorage.getItem("noir-study")) || [];
console.log("All sessions:", allStudySessions);
console.log("Today's date:", studyToday);
console.log("Today's sessions:", allStudySessions.filter(
    session => session.date === studyToday
));


localStorage.setItem("noir-study", JSON.stringify(allStudySessions));
let studySessions = allStudySessions.filter(
    session => session.date === studyToday
);
function saveStudySessions() {
    allStudySessions = allStudySessions.filter(
        session => session.date !== studyToday
    );

    const todaysSessions = studySessions.map(session => ({
        ...session,
        date: studyToday
    }));

    allStudySessions.push(...todaysSessions);

    localStorage.setItem(
        "noir-study",
        JSON.stringify(allStudySessions)
    );
}

function updateStudyStats() {
    const totalMinutes = studySessions.reduce(
        (sum, session) => sum + session.minutes, 0
    );

    document.getElementById("total-time").textContent =
    Math.floor(totalMinutes / 60) + "h " + (totalMinutes % 60) + "m";
    document.getElementById("session-count").textContent =
        studySessions.length;
}

function renderStudySessions() {
    studyList.innerHTML = "";

    studySessions.forEach(session => {
        const li = document.createElement("li");
        li.textContent = session.subject + " — " + session.minutes + " minutes";
        studyList.appendChild(li);
    });

    updateStudyStats();
}

addSessionButton.addEventListener("click", () => {
    const subject = subjectInput.value;
    const minutes = Number(minutesInput.value);

    if (!minutes || minutes < 1) {
        alert("Please enter a valid duration.");
        return;
    }

    studySessions.push({ subject, minutes });

    saveStudySessions();
    renderStudySessions();

    minutesInput.value = "";
});

renderStudySessions();
// NOIR NOTES

const noteTitle = document.getElementById("note-title");
const noteContent = document.getElementById("note-content");
const saveNoteButton = document.getElementById("save-note");
const notesContainer = document.getElementById("notes-container");

let notes = JSON.parse(localStorage.getItem("noir-notes")) || [];

function saveNotes() {
    localStorage.setItem("noir-notes", JSON.stringify(notes));
}

function renderNotes() {
    notesContainer.innerHTML = "";

    notes.forEach((note, index) => {
        const li = document.createElement("li");

        const title = document.createElement("h3");
        title.textContent = note.title;

        const content = document.createElement("p");
        content.textContent = note.content;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            notes.splice(index, 1);
            saveNotes();
            renderNotes();
        });

        li.appendChild(title);
        li.appendChild(content);
        li.appendChild(deleteButton);

        notesContainer.appendChild(li);
    });
}

saveNoteButton.addEventListener("click", () => {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    if (!title || !content) {
        alert("Please enter a title and note.");
        return;
    }

    notes.push({ title, content });

    saveNotes();
    renderNotes();

    noteTitle.value = "";
    noteContent.value = "";
});

renderNotes();
// NOIR STATISTICS

function updateStatistics() {
    const tasks = JSON.parse(localStorage.getItem("noir-tasks")) || [];
    const sessions = JSON.parse(localStorage.getItem("noir-study")) || [];
    const notes = JSON.parse(localStorage.getItem("noir-notes")) || [];

    const completed = tasks.filter(task => task.completed).length;
    const pending = tasks.filter(task => !task.completed).length;

    const totalMinutes = sessions.reduce(
        (sum, session) => sum + session.minutes, 0
    );

    document.getElementById("stat-completed").textContent = completed;
    document.getElementById("stat-pending").textContent = pending;

    document.getElementById("stat-study-time").textContent =
        `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`;

    document.getElementById("stat-notes").textContent = notes.length;
}

updateStatistics();
// TASK HISTORY

const historyContainer = document.getElementById("history-container");

function renderTaskHistory() {
    historyContainer.innerHTML = "";

    const previousTasks = allTasks.filter(task => task.date !== today);

    const dates = [...new Set(previousTasks.map(task => task.date))];

    dates.sort().reverse();

    dates.forEach(date => {
        const daySection = document.createElement("div");
        const heading = document.createElement("h3");

        heading.textContent = date;

        const list = document.createElement("ul");

        const dayTasks = previousTasks.filter(task => task.date === date);

        dayTasks.forEach(task => {
            const item = document.createElement("li");

            if (task.completed) {
    item.textContent = "✓ " + task.text;
} else {
    item.textContent = "○ " + task.text;
}

            list.appendChild(item);
        });

        daySection.append(heading, list);
        historyContainer.appendChild(daySection);
    });
}

renderTaskHistory();