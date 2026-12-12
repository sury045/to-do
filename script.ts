interface Task {
  id: number;
  text: string;
  completed: boolean;
}

const taskInput = document.getElementById('task-input') as HTMLInputElement;
const addTaskBtn = document.getElementById('add-task-btn') as HTMLButtonElement;
const taskList = document.getElementById('task-list') as HTMLUListElement;

document.addEventListener('DOMContentLoaded', loadTasks);
addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText) {
    const task: Task = {
      id: Date.now(),
      text: taskText,
      completed: false
    };
    addTaskToDOM(task);
    saveTask(task);
    taskInput.value = '';
  }
});

function addTaskToDOM(task: Task): void {
  const li = document.createElement('li');
  li.className = 'task-item';
  if (task.completed) li.classList.add('completed');
  li.setAttribute('data-id', task.id.toString());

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

function saveTask(task: Task): void {
  const tasks = getTasksFromStorage();
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function getTasksFromStorage(): Task[] {
  const stored = localStorage.getItem('tasks');
  return stored ? JSON.parse(stored) as Task[] : [];
}

function loadTasks(): void {
  const tasks = getTasksFromStorage();
  tasks.forEach(task => addTaskToDOM(task));
}

function toggleComplete(taskId: number): void {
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

function deleteTask(taskId: number): void {
  const tasks = getTasksFromStorage();
  const updatedTasks = tasks.filter(task => task.id !== taskId);
  localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  refreshTaskList();
}

function refreshTaskList(): void {
  taskList.innerHTML = '';
  loadTasks();
}
