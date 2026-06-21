function updateTaskCount() {
    let total = document.querySelectorAll("#taskList li").length;
    document.getElementById("taskCount").textContent =
        "Total Tasks: " + total;
}

function saveTasks() {
    localStorage.setItem(
        "tasks",
        document.getElementById("taskList").innerHTML
    );
}

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = taskText;

    // Complete Task
    span.onclick = function () {
        span.classList.toggle("completed");
        saveTasks();
    };

    // Delete Button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function () {
        li.remove();
        updateTaskCount();
        saveTasks();
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";

    updateTaskCount();
    saveTasks();
}

// Enter key support
document
    .getElementById("taskInput")
    .addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            addTask();
        }
    });

// Load saved tasks
window.onload = function () {
    let savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        document.getElementById("taskList").innerHTML = savedTasks;
    }

    updateTaskCount();
};