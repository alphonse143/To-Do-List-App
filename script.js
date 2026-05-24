// Select DOM elements
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const pendingTasksCounter = document.getElementById('pending-tasks');
const warningMsg = document.getElementById('warning-msg');

// Initialize tasks array from Local Storage or an empty array if null
let tasks = JSON.parse(localStorage.getItem('todo_tasks')) || [];

/**
 * Render all tasks to the DOM
 */
function renderTasks() {
    // Clear current list
    taskList.innerHTML = '';
    
    // Count pending tasks
    let pendingCount = 0;
    
    // Loop through tasks and create HTML elements
    tasks.forEach((task, index) => {
        if (!task.completed) {
            pendingCount++;
        }
        
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        // Use a wrapper div for content to separate from delete button
        li.innerHTML = `
            <div class="task-content" onclick="toggleTask(${index})">
                <div class="checkbox">
                    <i class="fas fa-check"></i>
                </div>
                <span class="task-text">${escapeHTML(task.text)}</span>
            </div>
            <button class="delete-btn" onclick="deleteTask(${index})" aria-label="Delete Task">
                <i class="fas fa-trash-alt"></i>
            </button>
        `;
        
        taskList.appendChild(li);
    });
    
    // Update pending tasks counter
    pendingTasksCounter.textContent = pendingCount;
    
    // Save to local storage
    saveTasks();
}

/**
 * Add a new task
 */
function addTask() {
    const text = taskInput.value.trim();
    
    // Input validation: Empty task warning
    if (text === '') {
        warningMsg.classList.remove('hidden');
        
        // Hide warning after 3 seconds
        setTimeout(() => {
            warningMsg.classList.add('hidden');
        }, 3000);
        return;
    }
    
    // Hide warning if it's currently visible
    warningMsg.classList.add('hidden');
    
    // Add to tasks array
    tasks.push({
        text: text,
        completed: false
    });
    
    // Clear input field
    taskInput.value = '';
    
    // Re-render the list
    renderTasks();
}

/**
 * Toggle task completion status
 * @param {number} index - Index of the task in the tasks array
 */
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

/**
 * Delete a task with a smooth animation
 * @param {number} index - Index of the task in the tasks array
 */
function deleteTask(index) {
    // Add slide out animation before deleting
    const taskItems = document.querySelectorAll('.task-item');
    if (taskItems[index]) {
        taskItems[index].style.animation = 'slideOut 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards';
        
        // Wait for animation to finish before removing from array and re-rendering
        setTimeout(() => {
            tasks.splice(index, 1);
            renderTasks();
        }, 300);
    }
}

/**
 * Save tasks array to Local Storage
 */
function saveTasks() {
    localStorage.setItem('todo_tasks', JSON.stringify(tasks));
}

/**
 * Helper function to escape HTML to prevent XSS attacks
 * @param {string} str - The string to escape
 * @returns {string} The escaped string
 */
function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ================= Event Listeners =================

// Click event for Add button
addBtn.addEventListener('click', addTask);

// Keyboard Enter support
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Initial render when script loads
renderTasks();
