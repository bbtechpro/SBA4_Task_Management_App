// Array to store all tasks
let tasks = [];

// Get DOM elements
const taskNameInput = document.getElementById('taskName');
const categoryInput = document.getElementById('category');
const deadlineInput = document.getElementById('deadline');
const statusSelect = document.getElementById('status');
const addTaskBtn = document.getElementById('addTaskBtn');
const tasksList = document.getElementById('tasksList');

// Event listener for Add Task button
addTaskBtn.addEventListener('click', addTask);

// Function to add a new task
function addTask() {
    // Get input values
    const taskName = taskNameInput.value.trim();
    const category = categoryInput.value.trim();
    const deadline = deadlineInput.value;
    const status = statusSelect.value;

    // Validate inputs
    if (!taskName || !category || !deadline) {
        alert('Please fill in all fields');
        return;
    }

    // Create task object
    const task = {
        id: Date.now(), // Unique identifier using timestamp
        taskName: taskName,
        category: category,
        deadline: deadline,
        status: status
    };

    // Add task to array
    tasks.push(task);

    // Clear input fields
    clearInputs();

    // Render tasks on the page
    renderTasks();

    console.log('Task added:', task);
    console.log('All tasks:', tasks);
}

// Function to clear input fields
function clearInputs() {
    taskNameInput.value = '';
    categoryInput.value = '';
    deadlineInput.value = '';
    statusSelect.value = 'In Progress';
}

// Function to render tasks on the page
function renderTasks() {
    // Clear the tasks list
    tasksList.innerHTML = '';

    // Check if there are no tasks
    if (tasks.length === 0) {
        tasksList.innerHTML = '<p class="no-tasks">No tasks yet. Add one to get started!</p>';
        return;
    }

    // Create HTML for each task
    tasks.forEach(task => {
        const taskElement = document.createElement('div');
        taskElement.className = 'task-card';
        taskElement.innerHTML = `
            <div class="task-header">
                <h3>${task.taskName}</h3>
                <span class="task-status ${task.status.toLowerCase().replace(' ', '-')}">${task.status}</span>
            </div>
            <div class="task-details">
                <p><strong>Category:</strong> ${task.category}</p>
                <p><strong>Deadline:</strong> ${formatDate(task.deadline)}</p>
            </div>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        `;
        tasksList.appendChild(taskElement);
    });
}

// Function to delete a task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
    console.log('Task deleted. Remaining tasks:', tasks);
}

// Function to format date for better readability
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', options);
}
