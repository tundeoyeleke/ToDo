const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const taskCount = document.getElementById("taskCount");
const clearCompleted = document.getElementById("clearCompleted");
const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

// --- Render Tasks ---
function renderTasks() {
  taskList.innerHTML = "";

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const searchedTasks = filteredTasks.filter((t) =>
    t.text.toLowerCase().includes(searchInput.value.toLowerCase())
  );

  searchedTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
      <span>${task.text}</span>
      <div class="task-actions">
        <button class="action" onclick="toggleComplete('${task.id}')">✔️</button>
        <button class="action" onclick="editTask('${task.id}')">✏️</button>
        <button class="action" onclick="deleteTask('${task.id}')">🗑️</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  updateCount();
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCount() {
  const remaining = tasks.filter((t) => !t.completed).length;
  taskCount.textContent = `${remaining} task${remaining !== 1 ? "s" : ""}`;
}

// --- Add Task ---
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text === "") return alert("Enter a task!");

  const newTask = {
    id: Date.now().toString(),
    text,
    completed: false,
  };

  tasks.push(newTask);
  taskInput.value = "";
  renderTasks();
});

// --- Edit Task ---
function editTask(id) {
  const task = tasks.find((t) => t.id === id);
  const newText = prompt("Edit task:", task.text);
  if (newText !== null && newText.trim() !== "") {
    task.text = newText.trim();
    renderTasks();
  }
}

// --- Delete Task ---
function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  renderTasks();
}

// --- Complete Task ---
function toggleComplete(id) {
  const task = tasks.find((t) => t.id === id);
  task.completed = !task.completed;
  renderTasks();
}

// --- Filter ---
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    filter = btn.dataset.filter;
    renderTasks();
  });
});

// --- Search ---
searchInput.addEventListener("input", renderTasks);

// --- Clear Completed ---
clearCompleted.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.completed);
  renderTasks();
});

// --- Theme Toggle ---
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";
});

// --- Initialize ---
renderTasks();
