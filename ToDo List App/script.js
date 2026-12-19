
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priorityInput");
const categoryInput = document.getElementById("categoryInput");
const dateInput = document.getElementById("dateInput");
const colorInput = document.getElementById("colorInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const progressText = document.getElementById("progressText");
const progressCount = document.getElementById("progressCount");
const progressFill = document.getElementById("progressFill");

const clearBtn = document.getElementById("clearBtn");
const themeBtn = document.getElementById("themeBtn");
const filterButtons = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update statistics
function updateStats() {
    totalTasks.textContent = tasks.length;

    completedTasks.textContent =
        tasks.filter(task => task.completed).length;

    pendingTasks.textContent =
        tasks.filter(task => !task.completed).length;
}

// Update Progress Bar
function updateProgress() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    progressText.textContent = percentage + "% Completed";

    progressCount.textContent =
        completed + " / " + total + " Tasks";

    progressFill.style.width = percentage + "%";
}

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    const filteredTasks = tasks.filter(task => {

        const matchesSearch =
            task.text.toLowerCase().includes(searchText);

        const matchesFilter =
            currentFilter === "all" ||
            (currentFilter === "completed" && task.completed) ||
            (currentFilter === "pending" && !task.completed);

        return matchesSearch && matchesFilter;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.style.setProperty(
    "--task-color",
    task.color || "#2563eb"
);

        if (task.completed) {
            li.classList.add("completed");
        }

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        // Task information
        const info = document.createElement("div");
        info.className = "task-info";

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        const meta = document.createElement("div");
        meta.className = "task-meta";

        const priority = document.createElement("span");
        const taskPriority = task.priority || "Medium";

priority.className = "priority " + taskPriority.toLowerCase();
priority.textContent = taskPriority + " Priority";

        meta.appendChild(priority);
// Task Category
const category = document.createElement("span");

category.textContent = "Category: " + (task.category || "Other");

meta.appendChild(category);
        if (task.date) {
            const date = document.createElement("span");
            date.textContent = "Due: " + task.date;
            meta.appendChild(date);
        }

        info.appendChild(span);
        info.appendChild(meta);

        // Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", () => {

            const updatedTask = prompt(
                "Edit your task:",
                task.text
            );

            if (updatedTask && updatedTask.trim()) {
                task.text = updatedTask.trim();
                saveTasks();
                displayTasks();
            }
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            tasks = tasks.filter(t => t !== task);
            saveTasks();
            displayTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(info);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    updateStats();
}

// Add task
function addTask() {

    const text = taskInput.value.trim();
    console.log("Selected Color:", colorInput.value);

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        priority: priorityInput.value,
        category: categoryInput.value,
        date: dateInput.value,
        color: colorInput.value,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";
    dateInput.value = "";
    colorInput.value = "#2563eb";

    saveTasks();
    displayTasks();
}

// Add button
addBtn.addEventListener("click", addTask);

// Enter key
taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

// Search
searchInput.addEventListener("input", displayTasks);

// Filters
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTasks();
    });
});

// Clear completed tasks
clearBtn.addEventListener("click", () => {

    const completed = tasks.filter(task => task.completed).length;

    if (completed === 0) {
        alert("There are no completed tasks!");
        return;
    }

    const confirmDelete = confirm(
        "Are you sure you want to clear completed tasks?"
    );

    if (confirmDelete) {
        tasks = tasks.filter(task => !task.completed);
        saveTasks();
        displayTasks();
    }
});

// Dark mode
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeBtn.textContent = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

    localStorage.setItem("darkMode", isDark);
});

// Restore dark mode
if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️ Light Mode";
}

// Initial display
displayTasks();
