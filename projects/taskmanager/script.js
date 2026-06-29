// Tasks array
var tasks = [];
var currentFilter = 'all';

// Load from localStorage
function loadTasks() {
    var saved = localStorage.getItem('tasks');
    if (saved) {
        tasks = JSON.parse(saved);
    } else {
        tasks = [];
    }
}

// Add task
function addTask() {
    var input = document.getElementById('taskInput');
    var prioritySelect = document.getElementById('prioritySelect');
    
    if (!input || !prioritySelect) {
        return;
    }
    
    var title = input.value.trim();
    var priority = prioritySelect.value;
    
    if (!title) {
        alert('Please enter a task!');
        return;
    }
    
    var task = {
        id: Date.now(),
        title: title,
        completed: false,
        priority: priority,
        createdAt: new Date().toISOString()
    };
    
    tasks.unshift(task);
    saveTasks();
    input.value = '';
    input.focus();
    renderTasks();
}

// Handle Enter key
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        addTask();
    }
}

// Toggle task completion
function toggleTask(id) {
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {
            tasks[i].completed = !tasks[i].completed;
            break;
        }
    }
    saveTasks();
    renderTasks();
}

// Delete task
function deleteTask(id) {
    if (confirm('Delete this task?')) {
        var newTasks = [];
        for (var i = 0; i < tasks.length; i++) {
            if (tasks[i].id !== id) {
                newTasks.push(tasks[i]);
            }
        }
        tasks = newTasks;
        saveTasks();
        renderTasks();
    }
}

// Filter tasks
function filterTasks(filter, element) {
    currentFilter = filter;
    
    var buttons = document.querySelectorAll('.filter-btn');
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
    }
    if (element) {
        element.classList.add('active');
    }
    
    renderTasks();
}

// Save to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    updateStats();
}

// Update statistics
function updateStats() {
    var totalEl = document.getElementById('totalTasks');
    var completedEl = document.getElementById('completedTasks');
    var pendingEl = document.getElementById('pendingTasks');
    
    if (!totalEl || !completedEl || !pendingEl) {
        return;
    }
    
    var completed = 0;
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].completed) {
            completed++;
        }
    }
    
    totalEl.textContent = tasks.length;
    completedEl.textContent = completed;
    pendingEl.textContent = tasks.length - completed;
}

// Render tasks
function renderTasks() {
    var list = document.getElementById('tasksList');
    
    if (!list) {
        return;
    }
    
    var filteredTasks = [];
    
    for (var i = 0; i < tasks.length; i++) {
        if (currentFilter === 'all') {
            filteredTasks.push(tasks[i]);
        } else if (currentFilter === 'completed' && tasks[i].completed) {
            filteredTasks.push(tasks[i]);
        } else if (currentFilter === 'pending' && !tasks[i].completed) {
            filteredTasks.push(tasks[i]);
        }
    }
    
    if (filteredTasks.length === 0) {
        list.innerHTML = '<p class="empty-state">No tasks found!</p>';
        updateStats();
        return;
    }
    
    var html = '';
    
    for (var j = 0; j < filteredTasks.length; j++) {
        var task = filteredTasks[j];
        var checked = task.completed ? 'checked' : '';
        var completedClass = task.completed ? 'completed' : '';
        var date = new Date(task.createdAt).toLocaleDateString();
        
        html += '<div class="task-item">';
        html += '<input type="checkbox" class="task-checkbox" ' + checked + ' onchange="toggleTask(' + task.id + ')">';
        html += '<div class="task-content">';
        html += '<div class="task-title ' + completedClass + '">' + task.title + '</div>';
        html += '<div class="task-time">' + date + '</div>';
        html += '</div>';
        html += '<span class="priority-badge priority-' + task.priority + '">' + task.priority + '</span>';
        html += '<button class="delete-btn" onclick="deleteTask(' + task.id + ')">';
        html += '<i class="fas fa-trash"></i>';
        html += '</button>';
        html += '</div>';
    }
    
    list.innerHTML = html;
    updateStats();
}

// Initialize
window.onload = function() {
    loadTasks();
    renderTasks();
    console.log('Task manager loaded successfully!');
};