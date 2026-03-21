// Array to store all tasks
let tasks = [];

// Get DOM elements
const taskNameInput = document.getElementById('taskName');
const categoryInput = document.getElementById('category');
const deadlineInput = document.getElementById('deadline');
const statusSelect = document.getElementById('status');
const addTaskBtn = document.getElementById('addTaskBtn');
const tasksList = document.getElementById('tasksList');
const categoryFilter = document.getElementById('categoryFilter');
const statusFilter = document.getElementById('statusFilter');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');

let currentCategoryFilter = 'All';
let currentStatusFilter = 'All';

// Event listener for Add Task button
addTaskBtn.addEventListener('click', addTask);

// Event listeners for filters
categoryFilter.addEventListener('change', () => {
    currentCategoryFilter = categoryFilter.value;
    renderTasks();
});

statusFilter.addEventListener('change', () => {
    currentStatusFilter = statusFilter.value;
    renderTasks();
});

clearFiltersBtn.addEventListener('click', () => {
    currentCategoryFilter = 'All';
    currentStatusFilter = 'All';
    categoryFilter.value = 'All';
    statusFilter.value = 'All';
    renderTasks();
});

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

// Update category filter options from existing tasks
function updateCategoryFilterOptions() {
    const categories = ['All', ...new Set(tasks.map(task => task.category).filter(Boolean))];
    categoryFilter.innerHTML = categories
        .map(cat => `<option value="${cat}" ${cat === currentCategoryFilter ? 'selected' : ''}>${cat}</option>`)
        .join('');
}

// Function to render tasks on the page
function renderTasks() {
    const tasksList = document.getElementById('tasksList');
    
    // Check for overdue tasks before rendering
    checkOverdueTasks();

    // Refresh category filter options
    updateCategoryFilterOptions();
    
    // Clear the tasks list (tbody)
    tasksList.innerHTML = '';

    // Apply filters
    const filteredTasks = tasks.filter(task => {
        const categoryMatch = currentCategoryFilter === 'All' || task.category === currentCategoryFilter;
        const statusMatch = currentStatusFilter === 'All' || task.status === currentStatusFilter;
        return categoryMatch && statusMatch;
    });

    if (filteredTasks.length === 0) {
        const emptyMessage = tasks.length === 0
            ? 'No tasks yet. Add one to get started!'
            : 'No tasks match selected filter.';
        tasksList.innerHTML = `<tr><td colspan="5" class="no-tasks">${emptyMessage}</td></tr>`;
        return;
    }

    // Create table row for each task
    filteredTasks.forEach(task => {
        const row = document.createElement('tr');
        row.className = 'task-row';
        
        // Determine if status dropdown should be disabled (only for overdue tasks, but allow changing to Completed)
        const isOverdue = task.status === 'Overdue';
        
        // Add overdue class to row for styling
        if (isOverdue) {
            row.classList.add('overdue-row');
        }
        
        row.innerHTML = `
            <td class="task-name">${task.taskName}</td>
            <td class="task-category">${task.category}</td>
            <td class="task-deadline ${isOverdue ? 'overdue-deadline' : ''}">${formatDate(task.deadline)}</td>
            <td class="task-status">
                <select onchange="updateTaskStatus(${task.id}, this.value)" class="status-select">
                    <option value="In Progress" ${task.status === 'In Progress' ? 'selected' : ''} ${isOverdue ? 'disabled' : ''}>In Progress</option>
                    <option value="Completed" ${task.status === 'Completed' ? 'selected' : ''}>Completed</option>
                    <option value="Pending" ${task.status === 'Pending' ? 'selected' : ''} ${isOverdue ? 'disabled' : ''}>Pending</option>
                    <option value="On Hold" ${task.status === 'On Hold' ? 'selected' : ''} ${isOverdue ? 'disabled' : ''}>On Hold</option>
                    <option value="Overdue" ${task.status === 'Overdue' ? 'selected' : ''} disabled>Overdue</option>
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
        // Don't allow manual status changes for overdue tasks
        if (task.status === 'Overdue' && newStatus !== 'Completed') {
            alert('Cannot change status of overdue tasks. Mark as Completed to resolve.');
            return;
        }
        task.status = newStatus;
        renderTasks(); // Re-render to update display
        console.log('Task status updated:', task);
        console.log('All tasks:', tasks);
    }
}

// Function to check and update overdue tasks
function checkOverdueTasks() {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Set to start of day for accurate comparison
    
    tasks.forEach(task => {
        // Parse date string as local date to avoid timezone issues
        const deadline = parseLocalDate(task.deadline);
        
        // Mark as overdue if deadline has passed and task is not completed
        if (deadline < today && task.status !== 'Completed' && task.status !== 'Overdue') {
            task.status = 'Overdue';
            console.log('Task marked as overdue:', task.taskName);
        }
    });
}

// Function to format date for better readability
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = parseLocalDate(dateString);
    return date.toLocaleDateString('en-US', options);
}

// Helper function to parse date string as local date (avoid timezone issues)
function parseLocalDate(dateString) {
    // Split the date string (YYYY-MM-DD) and create local date
    const [year, month, day] = dateString.split('-').map(Number);
    // Note: month is 0-indexed in JavaScript Date constructor
    const date = new Date(year, month - 1, day);
    return date;
}

// Initialize the app - check for overdue tasks on page load
document.addEventListener('DOMContentLoaded', function() {
    checkOverdueTasks();
    renderTasks();
    
    // Check for overdue tasks every 5 minutes (300,000 milliseconds)
    setInterval(function() {
        checkOverdueTasks();
        renderTasks();
    }, 300000);
});
