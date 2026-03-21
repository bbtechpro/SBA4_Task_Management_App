Challenges

The Problem:
When I modified the dropdown logic for overdue tasks, I accidentally created duplicate HTML code in the renderTasks() function. This caused a JavaScript syntax error that broke the entire function, preventing tasks from being added or displayed.
The Fix:
I removed the duplicate HTML code that was leftover from the previous version.

// This duplicate code was causing the syntax error:
<option value="Completed" ${task.status === 'Completed' ? 'selected' : ''}>Completed</option>
<option value="Pending" ${task.status === 'Pending' ? 'selected' : ''}>Pending</option>
<option value="On Hold" ${task.status === 'On Hold' ? 'selected' : ''}>On Hold</option>
<option value="Overdue" ${task.status === 'Overdue' ? 'selected' : ''} ${isOverdue ? '' : 'disabled'}>Overdue</option>

The Problem:
Date input: HTML date picker returns "YYYY-MM-DD" format
JavaScript interpretation: new Date("2026-03-22") treats this as UTC midnight
Display conversion: toLocaleDateString() converts to local timezone
Result: Dates appeared one day earlier in timezones behind UTC
The Solution:
I created a parseLocalDate() helper function that properly handles date strings as local dates instead of UTC.
New parseLocalDate() function:

Edited
app.js+12-3
Updated checkOverdueTasks(): Uses parseLocalDate() for consistent deadline comparison

Updated formatDate(): Uses parseLocalDate() for consistent date display

Given more time, I would like to have implemented the local storage option to retrieve the task list without it being claered every time it runs.