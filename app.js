let tasks = [];

function addTask() {
  const taskInput = document.getElementById("new-task");
  const taskText = taskInput.value.trim();

  if (taskText) {
    tasks.push(taskText);
    taskInput.value = "";
    renderTasks();
  }
}

function renderTasks() {
  const list = document.getElementById("task-list");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;
    list.appendChild(li);
  });
}
function updateTaskCount() {
  const count = tasks.length;
  document.title = `Collab To-Do (${count})`;
}

function renderTasks() {
  const list = document.getElementById("task-list");
  list.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = task;
    list.appendChild(li);
  });

  updateTaskCount(); // 👈 add this here
}

