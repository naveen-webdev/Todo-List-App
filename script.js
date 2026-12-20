
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
    let pending = tasks.filter(task => !task.completed).length;
    let completed = tasks.filter(task => task.completed).length;

    document.getElementById("pendingCount").textContent = pending;
    document.getElementById("completedCount").textContent = completed;
}

function showTasks() {
    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.style.textDecoration = "line-through";
            span.style.color = "#7d93aa";

            let status = document.createElement("small");
            status.textContent = "Completed";
            status.style.color = "#38d996";
            status.style.marginLeft = "10px";

            li.appendChild(span);
            li.appendChild(status);
        } else {
            li.appendChild(span);
        }

        span.onclick = function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            showTasks();
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = function() {
            tasks.splice(index, 1);
            saveTasks();
            showTasks();
        };

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });

    if (tasks.length === 0) {
        let message = document.createElement("p");
        message.textContent = "No tasks yet. Add your first task!";
        message.className = "empty-message";
        taskList.appendChild(message);
    }

    updateCounter();
}

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: task,
        completed: false
    });

    saveTasks();
    showTasks();

    input.value = "";
}

showTasks();
