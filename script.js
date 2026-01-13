// ===== Select elements =====
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

// ===== Load tasks from localStorage =====
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// ===== Functions =====
function renderTasks() {
  if (!taskList) return; // Only run on tasks.html
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';
    li.innerHTML = `
      <span>${task.name}</span>
      <div class="actions">
        <button class="complete-btn">${task.completed ? 'Undo' : 'Complete'}</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    // Complete task
    li.querySelector('.complete-btn').addEventListener('click', () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    });

    // Delete task
    li.querySelector('.delete-btn').addEventListener('click', () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    taskList.appendChild(li);
  });
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ===== Add Task Event =====
if (addBtn) {
  addBtn.addEventListener('click', () => {
    const taskName = taskInput.value.trim();
    if (taskName !== '') {
      tasks.push({ name: taskName, completed: false });
      saveTasks();
      taskInput.value = '';
      alert('Task added!');
    }
  });

  taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addBtn.click();
  });
}

// ===== Initial render =====
renderTasks();
