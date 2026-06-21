let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (filter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (filter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">
                <button class="complete-btn">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button class="edit-btn">
                    Edit
                </button>

                <button class="delete-btn">
                    Delete
                </button>
            </div>
        `;

        li.querySelector(".complete-btn")
            .addEventListener("click", () => {
                task.completed = !task.completed;
                saveTasks();
                renderTasks(filter);
            });

        li.querySelector(".edit-btn")
            .addEventListener("click", () => {

                const updatedText = prompt(
                    "Edit Task",
                    task.text
                );

                if (
                    updatedText &&
                    updatedText.trim() !== ""
                ) {
                    task.text = updatedText;
                    saveTasks();
                    renderTasks(filter);
                }
            });

        li.querySelector(".delete-btn")
            .addEventListener("click", () => {

                tasks = tasks.filter(
                    t => t !== task
                );

                saveTasks();
                renderTasks(filter);
            });

        taskList.appendChild(li);
    });
}

addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") {
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    renderTasks();
});

allBtn.addEventListener("click", () => {
    renderTasks("all");
});

activeBtn.addEventListener("click", () => {
    renderTasks("active");
});

completedBtn.addEventListener("click", () => {
    renderTasks("completed");
});

renderTasks();