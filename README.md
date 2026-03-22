- First I had to get the DOM elements. To manipulate HTML elements, I had to find the elements by ID as in this example: const taskNameInput = document.getElementById('taskName');. These items are cached in the app.js file for use in the functions.
- I also added an event listener for the Add Task button
addTaskBtn.addEventListener('click', addTask);.
- Then I declared a function to add a task and validated the inputs.
- Then I created a task object that uses the Date.now() static method to return a number representing the timestamp, in milliseconds, of the current time.
- To add a task to the array, I used tasks.push(task); and I used a function to clear all of the values in the selector except 'in progress' and rendered the tasks on the page.
- I used the 'for each' method to format all task elements to display them in HTML and append tasks to the list.
- I added a function to delete a task and a function to format date for better readability.
------------------------
- End of the section of the first project requirements (Adding New Tasks).
------------------------
- For the second section of the project requirements (Displaying the Task List): 
- I replaced the card-based layout with an HTML table. Added table headers: Task Name, Category, Deadline, Status, Actions. Used semantic table elements (<thead>, <tbody>) for better structure.
- The renderTasks() function now creates table rows instead of div cards. Each task displays in its own table row with all required information.
- Interactive status dropdowns in each row for real-time status updates, and updateTaskStatus() function handles status changes dynamically. The table refreshes immediately when: new tasks are added, task status is updated via dropdown, and tasks are deleted.
- The app now works like this: add tasks using the form - they appear instantly in the table, update status by selecting from the dropdown in each task's row, delete tasks using the delete button in the actions column, and view organized data in a structured table format.
- Updating Task Status
Allow users to update the status of tasks (e.g., “In Progress,” “Completed”) via a dropdown or button.
Automatically check each task’s deadline and mark tasks as “Overdue” if the current date has passed the deadline.
Update the displayed task list whenever a task’s status changes.
- Filtering Tasks
Add functionality to filter tasks by category or status (e.g., show only “Completed” tasks or tasks under the “Work” category).
Provide a dropdown or set of buttons for users to choose a filter.
When a filter is selected, only display the tasks that match the selected category or status.

