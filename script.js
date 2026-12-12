var taskInput = document.getElementById('task-input');
var addTaskBtn = document.getElementById('add-task-btn');
var taskList = document.getElementById('task-list');
document.addEventListener('DOMContentLoaded', loadTasks);
addTaskBtn.addEventListener('click', function () {
    var taskText = taskInput.value.trim();
    if (taskText) {
        var task = {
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
    var li = document.createElement('li');
    li.className = 'task-item';
    if (task.completed)
        li.classList.add('completed');
    li.setAttribute('data-id', task.id.toString());
    var span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;
    var actions = document.createElement('div');
    actions.className = 'task-actions';
    var completeBtn = document.createElement('button');
    completeBtn.textContent = '✅';
    completeBtn.addEventListener('click', function () { return toggleComplete(task.id); });
    var deleteBtn = document.createElement('button');
    deleteBtn.textContent = '🗑️';
    deleteBtn.addEventListener('click', function () { return deleteTask(task.id); });
    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);
    li.appendChild(span);
    li.appendChild(actions);
    taskList.appendChild(li);
}
function saveTask(task) {
    var tasks = getTasksFromStorage();
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
function getTasksFromStorage() {
    var stored = localStorage.getItem('tasks');
    return stored ? JSON.parse(stored) : [];
}
function loadTasks() {
    var tasks = getTasksFromStorage();
    tasks.forEach(function (task) { return addTaskToDOM(task); });
}
function toggleComplete(taskId) {
    var tasks = getTasksFromStorage();
    var updatedTasks = tasks.map(function (task) {
        if (task.id === taskId) {
            task.completed = !task.completed;
        }
        return task;
    });
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
    refreshTaskList();
}
function deleteTask(taskId) {
    var tasks = getTasksFromStorage();
    var updatedTasks = tasks.filter(function (task) { return task.id !== taskId; });
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
    refreshTaskList();
}
function refreshTaskList() {
    taskList.innerHTML = '';
    loadTasks();
}
