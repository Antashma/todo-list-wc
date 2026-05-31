// Get the main parts of the page we need
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

// Key used to store tasks in the browser's localStorage
const STORAGE_KEY = "tasks";

// Create a list item with task text and a Delete button
function createTaskItem(taskText) {
  const listItem = document.createElement("li");

  const taskSpan = document.createElement("span");
  taskSpan.textContent = taskText;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";

  // Remove only this task when Delete is clicked
  deleteButton.addEventListener("click", function () {
    listItem.remove();
    saveTasks();
  });

  listItem.appendChild(taskSpan);
  listItem.appendChild(deleteButton);

  return listItem;
}

// Read all tasks from the page and save them to localStorage
function saveTasks() {
  const tasks = [];
  const listItems = taskList.querySelectorAll("li");

  listItems.forEach(function (listItem) {
    const taskSpan = listItem.querySelector("span");
    tasks.push(taskSpan.textContent);
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Load saved tasks from localStorage and show them on the page
function loadTasks() {
  const savedTasks = localStorage.getItem(STORAGE_KEY);

  // If nothing was saved before, there is nothing to load
  if (savedTasks === null) {
    return;
  }

  const tasks = JSON.parse(savedTasks);

  tasks.forEach(function (taskText) {
    taskList.appendChild(createTaskItem(taskText));
  });
}

// Run this when the user submits the form (clicks Add Task or presses Enter)
taskForm.addEventListener("submit", function (event) {
  // Stop the form from reloading the page
  event.preventDefault();

  // Read what the user typed and remove extra spaces at the ends
  const taskText = taskInput.value.trim();

  // If the input is empty, don't add anything
  if (taskText === "") {
    return;
  }

  // Add the new task to the list on the page
  taskList.appendChild(createTaskItem(taskText));
  saveTasks();

  // Clear the input so the user can type the next task
  taskInput.value = "";
  taskInput.focus();
});

// Show saved tasks when the page first loads
loadTasks();
