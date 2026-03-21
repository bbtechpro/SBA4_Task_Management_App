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
    const tasksList = document.getElementById('tasksList');
    
    // Clear the tasks list (tbody)
    tasksList.innerHTML = '';

    // Check if there are no tasks
    if (tasks.length === 0) {
        tasksList.innerHTML = '<tr><td colspan="5" class="no-tasks">No tasks yet. Add one to get started!</td></tr>';
        return;
    }

    // Create table row for each task
    tasks.forEach(task => {
        const row = document.createElement('tr');
        row.className = 'task-row';
        
        row.innerHTML = `
            <td class="task-name">${task.taskName}</td>
            <td class="task-category">${task.category}</td>
            <td class="task-deadline">${formatDate(task.deadline)}</td>
            <td class="task-status">
                <select onchange="updateTaskStatus(${task.id}, this.value)" class="status-select">
                    <option value="In Progress" ${task.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                    <option value="Completed" ${task.status === 'Completed' ? 'selected' : ''}>Completed</option>
                    <option value="Pending" ${task.status === 'Pending' ? 'selected' : ''}>Pending</option>
                    <option value="On Hold" ${task.status === 'On Hold' ? 'selected' : ''}>On Hold</option>
                </select>
            </td>
            <td class="task-actions">
                <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
            </td>
        `;
        
        tasksList.appendChild(row);
    });
}

// Function to delete a task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
    console.log('Task deleted. Remaining tasks:', tasks);
}

// Function to update task status
function updateTaskStatus(id, newStatus) {
    const task = tasks.find(task => task.id === id);
    if (task) {
        task.status = newStatus;
        console.log('Task status updated:', task);
        console.log('All tasks:', tasks);
    }
}

// Function to format date for better readability
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', options);
}
