// script.js

const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("sportsTasks")) || [];
let currentFilter = "all";

// Render Tasks
function renderTasks() {

  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {

    if(currentFilter === "done"){
      return task.completed;
    }

    if(currentFilter === "pending"){
      return !task.completed;
    }

    return true;
  });

  filteredTasks.forEach((task, index) => {

    const li = document.createElement("li");
    li.classList.add("task");

    if(task.completed){
      li.classList.add("completed");
    }

    li.innerHTML = `
      <div class="task-left">

        <input type="checkbox"
          ${task.completed ? "checked" : ""}
          onchange="toggleTask(${index})"
        >

        <div class="task-content">
          <span class="task-text">${task.text}</span>
          <span class="task-date">
            <i class="fa-solid fa-calendar-days"></i>
            ${task.date || "No Date"}
          </span>
        </div>

      </div>

      <div class="task-actions">

        <button class="edit-btn" onclick="editTask(${index})">
          <i class="fa-solid fa-pen"></i>
        </button>

        <button class="delete-btn" onclick="deleteTask(${index})">
          <i class="fa-solid fa-trash"></i>
        </button>

      </div>
    `;

    taskList.appendChild(li);
  });

  localStorage.setItem("sportsTasks", JSON.stringify(tasks));
}

// Add Task
addBtn.addEventListener("click", () => {

  const text = taskInput.value.trim();
  const date = taskDate.value;

  if(text === ""){
    alert("Please enter a task!");
    return;
  }

  tasks.push({
    text,
    date,
    completed:false
  });

  taskInput.value = "";
  taskDate.value = "";

  renderTasks();
});

// Toggle Complete
function toggleTask(index){
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// Delete Task
function deleteTask(index){

  if(confirm("Delete this task?")){
    tasks.splice(index,1);
    renderTasks();
  }
}

// Edit Task
function editTask(index){

  const newTask = prompt("Edit your task:", tasks[index].text);

  if(newTask !== null && newTask.trim() !== ""){
    tasks[index].text = newTask;
    renderTasks();
  }
}

// Filter Buttons
filterBtns.forEach(btn => {

  btn.addEventListener("click", () => {

    document.querySelector(".filter-btn.active")
      .classList.remove("active");

    btn.classList.add("active");

    currentFilter = btn.dataset.filter;

    renderTasks();
  });
});

// Initial Render
renderTasks();