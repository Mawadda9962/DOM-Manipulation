const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskContainer = document.getElementById("taskContainer");

const filterAll = document.getElementById("filterAll");
const filterActive = document.getElementById("filterActive");
const filterCompleted = document.getElementById("filterCompleted");

addBtn.addEventListener("click", addTask);

// ADD TASK
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    const task = document.createElement("div");
    task.classList.add("task-item");

    const taskText = document.createElement("span");
    taskText.textContent = text;

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "✓";
    toggleBtn.classList.add("toggle-btn");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✗";
    deleteBtn.classList.add("delete-btn");

    task.appendChild(taskText);
    task.appendChild(toggleBtn);
    task.appendChild(deleteBtn);

    taskContainer.appendChild(task);

    taskInput.value = "";

    // TOGGLE TASK
    toggleBtn.addEventListener("click", function () {
        toggleTaskStatus(task);
    });

    // DELETE TASK
    deleteBtn.addEventListener("click", function () {
        deleteTask(task);
    });
}

// TOGGLE COMPLETE
function toggleTaskStatus(taskElement) {
    taskElement.classList.toggle("completed");
}

// DELETE TASK
function deleteTask(taskElement) {
    taskElement.remove();
}

// FILTER TASKS
function filterTasks(type) {
    const tasks = document.querySelectorAll(".task-item");

    tasks.forEach(function(task) {

        if (type === "all") {
            task.style.display = "flex";
        }

        else if (type === "active") {

            if (task.classList.contains("completed")) {
                task.style.display = "none";
            } else {
                task.style.display = "flex";
            }

        }

        else if (type === "completed") {

            if (task.classList.contains("completed")) {
                task.style.display = "flex";
            } else {
                task.style.display = "none";
            }

        }

    });
}

// FILTER BUTTONS
filterAll.addEventListener("click", () => filterTasks("all"));
filterActive.addEventListener("click", () => filterTasks("active"));
filterCompleted.addEventListener("click", () => filterTasks("completed"));