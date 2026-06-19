const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if(currentFilter === "active"){
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if(currentFilter === "completed"){
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = task.completed ? "task completed" : "task";

        li.dataset.id = task.id;

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="task-buttons">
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

        taskList.appendChild(li);
    });
}

addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if(text === "") return;

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
});

taskInput.addEventListener("keypress", (e) => {

    if(e.key === "Enter"){
        addBtn.click();
    }

});

taskList.addEventListener("click", (e) => {

    const item = e.target.closest(".task");

    if(!item) return;

    const id = Number(item.dataset.id);

    const task = tasks.find(t => t.id === id);

    if(e.target.classList.contains("delete-btn")){

        tasks = tasks.filter(t => t.id !== id);

    }

    if(e.target.classList.contains("complete-btn")){

        task.completed = !task.completed;

    }

    if(e.target.classList.contains("edit-btn")){

        const newText = prompt("Edit Task", task.text);

        if(newText !== null && newText.trim() !== ""){

            task.text = newText.trim();

        }
    }

    saveTasks();
    renderTasks();

});

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        filterBtns.forEach(b => b.classList.remove("active"));

        btn.classList.add("active");

        currentFilter = btn.dataset.filter;

        renderTasks();

    });

});

renderTasks();