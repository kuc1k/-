// script.js

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");
const date = document.getElementById("date");

const today = new Date();

date.innerHTML = today.toLocaleDateString("ru-RU", {
  day: "numeric",
  month: "long"
});

let currentFilter = "all";

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

function addTask() {

  const text = taskInput.value.trim();

  if (text === "") return;

  const li = document.createElement("li");

  li.classList.add("task");

  li.innerHTML = `
  
    <span>${text}</span>

    <div class="task-buttons">

      <button class="complete-btn">
        ✓
      </button>

      <button class="delete-btn">
        ✕
      </button>

    </div>
  
  `;

  const completeBtn = li.querySelector(".complete-btn");
  const deleteBtn = li.querySelector(".delete-btn");

  completeBtn.addEventListener("click", () => {

    li.classList.toggle("completed");

    applyFilters();
  });

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  taskList.prepend(li);

  taskInput.value = "";

  applyFilters();
}

filterBtns.forEach(btn => {

  btn.addEventListener("click", () => {

    filterBtns.forEach(item =>
      item.classList.remove("active")
    );

    btn.classList.add("active");

    currentFilter = btn.dataset.filter;

    applyFilters();
  });
});

function applyFilters() {

  const tasks = document.querySelectorAll(".task");

  tasks.forEach(task => {

    switch(currentFilter) {

      case "active":

        task.style.display =
          task.classList.contains("completed")
          ? "none"
          : "flex";

        break;

      case "completed":

        task.style.display =
          task.classList.contains("completed")
          ? "flex"
          : "none";

        break;

      default:
        task.style.display = "flex";
    }
  });
}