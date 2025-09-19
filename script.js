const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
document.addEventListener('DOMContentLoaded', loadTasks);
addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText) {
    const task = {
      id: Date.now(),
      text: taskText,
      completed: false
    };
    addTaskToDOM(task);
    saveTask(task);
    taskInput.value = '';
  }
});
function addTaskToDOM(task) {
  const li = document.createElement('li');
  li.className = 'task-item';
  if (task.completed) li.classList.add('completed');
  li.setAttribute('data-id', task.id);

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = task.text;

  const actions = document.createElement('div');
  actions.className = 'task-actions';

  const completeBtn = document.createElement('button');
  completeBtn.textContent = '✅';
  completeBtn.addEventListener('click', () => toggleComplete(task.id));

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑️';
  deleteBtn.addEventListener('click', () => deleteTask(task.id));

  actions.appendChild(completeBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(actions);
  taskList.appendChild(li);
}

function saveTask(task) {
  const tasks = getTasksFromStorage();
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}
function getTasksFromStorage() {
  return JSON.parse(localStorage.getItem('tasks')) || [];
}
function loadTasks() {
  const tasks = getTasksFromStorage();
  tasks.forEach(task => addTaskToDOM(task));
}

function toggleComplete(taskId) {
  const tasks = getTasksFromStorage();
  const updatedTasks = tasks.map(task => {
    if (task.id === taskId) {
      task.completed = !task.completed;
    }
    return task;
  });
  localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  refreshTaskList();
}

function deleteTask(taskId) {
  const tasks = getTasksFromStorage();
  const updatedTasks = tasks.filter(task => task.id !== taskId);
  localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  refreshTaskList();
}

function refreshTaskList() {
  taskList.innerHTML = '';
  loadTasks();
}
