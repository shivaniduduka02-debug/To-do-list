const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks from Local Storage
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
    if (taskInput.value === "") {
        alert("Please enter a task");
        return;
    }

    createTask(taskInput.value);
    saveTask(taskInput.value);
    taskInput.value = "";
}

function createTask(taskText, completed = false) {
    const li = document.createElement("li");
    li.textContent = taskText;

    if (completed) li.classList.add("completed");

    li.addEventListener("click", () => {
        li.classList.toggle("completed");
        updateStorage();
    });

    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "✖";
    deleteBtn.onclick = () => {
        li.remove();
        updateStorage();
    };

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

function saveTask(task) {
    let tasks = getTasks();
    tasks.push({ text: task, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = getTasks();
    tasks.forEach(task => {
        createTask(task.text, task.completed);
    });
}

function updateStorage() {
    let tasks = [];
    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getTasks() {
    return localStorage.getItem("tasks")
        ? JSON.parse(localStorage.getItem("tasks"))
        : [];
}