// Application State
class ProjectManager {
    constructor() {
        this.projects = [];
        this.tasks = [];
        this.currentTaskId = 0;
        this.loadFromStorage();
    }

    addProject(name) {
        const project = {
            id: Date.now(),
            name: name,
            createdAt: new Date()
        };
        this.projects.push(project);
        this.saveToStorage();
        return project;
    }

    deleteProject(id) {
        this.projects = this.projects.filter(p => p.id !== id);
        this.tasks = this.tasks.filter(t => t.projectId !== id);
        this.saveToStorage();
    }

    addTask(task) {
        task.id = Date.now();
        task.createdAt = new Date();
        task.timeSpent = 0;
        task.comments = [];
        this.tasks.push(task);
        this.saveToStorage();
        return task;
    }

    updateTask(id, updates) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            Object.assign(task, updates);
            this.saveToStorage();
        }
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveToStorage();
    }

    getTasksByProject(projectId) {
        return this.tasks.filter(t => t.projectId === projectId);
    }

    getTasksByStatus(status) {
        return this.tasks.filter(t => t.status === status);
    }

    getStats() {
        return {
            total: this.tasks.length,
            completed: this.tasks.filter(t => t.status === 'completed').length,
            inProgress: this.tasks.filter(t => t.status === 'in-progress').length,
            overdue: this.tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed').length
        };
    }

    saveToStorage() {
        localStorage.setItem('proTaskData', JSON.stringify({
            projects: this.projects,
            tasks: this.tasks
        }));
    }

    loadFromStorage() {
        const data = localStorage.getItem('proTaskData');
        if (data) {
            const parsed = JSON.parse(data);
            this.projects = parsed.projects || [];
            this.tasks = parsed.tasks || [];
        }
    }
}

// Initialize App
const manager = new ProjectManager();
let currentSelectedTask = null;
let filteredProjects = [];
let filteredStatuses = [];

// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const syncBtn = document.getElementById('syncBtn');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskFormModal = document.getElementById('taskFormModal');
const projectModal = document.getElementById('projectModal');
const taskDetailsModal = document.getElementById('taskDetailsModal');
const closeFormBtn = document.getElementById('closeFormBtn');
const closeProjectBtn = document.getElementById('closeProjectBtn');
const closeDetailsBtn = document.getElementById('closeDetailsBtn');
const taskForm = document.getElementById('taskForm');
const searchInput = document.getElementById('searchInput');
const exportBtn = document.getElementById('exportBtn');
const clearBtn = document.getElementById('clearBtn');
const addProjectBtn = document.getElementById('addProjectBtn');
const projectName = document.getElementById('projectName');
const notification = document.getElementById('notification');

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initializeProjects();
    renderTasks();
    updateStats();
});

// Theme Toggle
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    showNotification('Theme updated', 'success');
});

// Initialize Projects
function initializeProjects() {
    if (manager.projects.length === 0) {
        manager.addProject('Personal');
        manager.addProject('Work');
        manager.addProject('Study');
    }
    updateProjectFilter();
    updateProjectSelect();
    updateProjectList();
}

function updateProjectFilter() {
    const projectFilter = document.getElementById('projectFilter');
    projectFilter.innerHTML = `<label class="filter-item active" data-filter="all">
        <input type="radio" name="project" checked>
        <span>All Projects</span>
    </label>`;
    
    manager.projects.forEach(project => {
        const label = document.createElement('label');
        label.className = 'filter-item';
        label.innerHTML = `
            <input type="radio" name="project" value="${project.id}">
            <span>${project.name}</span>
        `;
        projectFilter.appendChild(label);
    });

    document.querySelectorAll('.project-filter input').forEach(input => {
        input.addEventListener('change', () => {
            if (input.value === '' || input.value === 'on') {
                filteredProjects = [];
            } else {
                filteredProjects = [parseInt(input.value)];
            }
            renderTasks();
        });
    });
}

function updateProjectSelect() {
    const select = document.getElementById('taskProject');
    select.innerHTML = '<option value="">Select Project</option>';
    manager.projects.forEach(project => {
        const option = document.createElement('option');
        option.value = project.id;
        option.textContent = project.name;
        select.appendChild(option);
    });
}

function updateProjectList() {
    const projectList = document.getElementById('projectList');
    projectList.innerHTML = '';
    manager.projects.forEach(project => {
        const div = document.createElement('div');
        div.className = 'project-item';
        div.innerHTML = `
            <span>${project.name}</span>
            <button class="delete-project" data-id="${project.id}">Delete</button>
        `;
        projectList.appendChild(div);
    });

    document.querySelectorAll('.delete-project').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            manager.deleteProject(id);
            updateProjectFilter();
            updateProjectSelect();
            updateProjectList();
            renderTasks();
            updateStats();
            showNotification('Project deleted', 'success');
        });
    });
}

addProjectBtn.addEventListener('click', () => {
    const name = projectName.value.trim();
    if (name) {
        manager.addProject(name);
        projectName.value = '';
        updateProjectFilter();
        updateProjectSelect();
        updateProjectList();
        showNotification('Project created', 'success');
    } else {
        showNotification('Enter project name', 'error');
    }
});

// Task Form Handlers
addTaskBtn.addEventListener('click', () => {
    taskForm.reset();
    document.getElementById('detailsTitle').textContent = 'Create New Task';
    taskFormModal.classList.remove('hidden');
});

closeFormBtn.addEventListener('click', () => {
    taskFormModal.classList.add('hidden');
});

document.getElementById('cancelFormBtn').addEventListener('click', () => {
    taskFormModal.classList.add('hidden');
});

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const task = {
        title: document.getElementById('taskTitle').value,
        projectId: parseInt(document.getElementById('taskProject').value),
        priority: document.getElementById('taskPriority').value,
        status: document.getElementById('taskStatus').value,
        dueDate: document.getElementById('taskDueDate').value,
        description: document.getElementById('taskDescription').value,
        assignee: document.getElementById('taskAssignee').value,
        estimatedHours: parseFloat(document.getElementById('taskEstHours').value) || 0
    };
    manager.addTask(task);
    taskFormModal.classList.add('hidden');
    renderTasks();
    updateStats();
    showNotification('Task created successfully', 'success');
});

// Search
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const tasks = document.querySelectorAll('.task-card');
    tasks.forEach(card => {
        const title = card.querySelector('.task-title').textContent.toLowerCase();
        const desc = card.querySelector('.task-description')?.textContent.toLowerCase() || '';
        card.style.display = (title.includes(searchTerm) || desc.includes(searchTerm)) ? '' : 'none';
    });
});

// Render Tasks
function renderTasks() {
    const statuses = ['todo', 'in-progress', 'completed'];
    statuses.forEach(status => {
        const container = document.querySelector(`[data-status="${status}"] .tasks-list`);
        container.innerHTML = '';
        
        let tasks = manager.tasks.filter(t => t.status === status);
        
        if (filteredProjects.length > 0) {
            tasks = tasks.filter(t => filteredProjects.includes(t.projectId));
        }
        
        if (filteredStatuses.length > 0) {
            tasks = tasks.filter(t => filteredStatuses.includes(t.status));
        }
        
        tasks.forEach(task => {
            const card = createTaskCard(task);
            container.appendChild(card);
        });
        
        // Update count
        const count = container.querySelectorAll('.task-card').length;
        document.querySelector(`[data-status="${status}"] .task-count`).textContent = count;
    });
}

function createTaskCard(task) {
    const project = manager.projects.find(p => p.id === task.projectId);
    const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'completed';
    
    const card = document.createElement('div');
    card.className = `task-card ${task.priority} ${task.status}`;
    card.draggable = true;
    card.dataset.taskId = task.id;
    
    const dueDateStr = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date';
    
    card.innerHTML = `
        <div class="task-header">
            <div class="task-title">${task.title}</div>
            <span class="priority-badge ${task.priority}">${task.priority}</span>
        </div>
        ${task.description ? `<div class="task-description">${task.description}</div>` : ''}
        <div class="task-meta">
            <div class="meta-item" title="Project">
                <i class="fas fa-folder"></i>
                <span>${project?.name || 'Unknown'}</span>
            </div>
            <div class="meta-item" title="Due Date">
                <i class="fas fa-calendar"></i>
                <span>${dueDateStr}</span>
            </div>
            ${task.assignee ? `<div class="meta-item" title="Assignee"><i class="fas fa-user"></i><span>${task.assignee}</span></div>` : ''}
            ${task.estimatedHours ? `<div class="meta-item" title="Estimated Hours"><i class="fas fa-clock"></i><span>${task.estimatedHours}h</span></div>` : ''}
        </div>
        <div class="task-actions">
            <button class="task-btn edit-task" data-id="${task.id}">
                <i class="fas fa-edit"></i> View
            </button>
            <button class="task-btn delete" data-id="${task.id}">
                <i class="fas fa-trash"></i> Delete
            </button>
        </div>
    `;

    // Event listeners
    card.querySelector('.edit-task').addEventListener('click', () => showTaskDetails(task));
    card.querySelector('.delete').addEventListener('click', () => {
        manager.deleteTask(task.id);
        renderTasks();
        updateStats();
        showNotification('Task deleted', 'success');
    });

    // Drag and drop
    card.addEventListener('dragstart', (e) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('taskId', task.id);
    });

    return card;
}

// Task Details
function showTaskDetails(task) {
    currentSelectedTask = task;
    const project = manager.projects.find(p => p.id === task.projectId);
    
    const content = document.getElementById('taskDetails');
    content.innerHTML = `
        <div class="detail-row">
            <div class="detail-label">Title:</div>
            <div class="detail-value">${task.title}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Project:</div>
            <div class="detail-value">${project?.name || 'Unknown'}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Status:</div>
            <div class="detail-value"><span class="priority-badge ${task.status}">${task.status.toUpperCase()}</span></div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Priority:</div>
            <div class="detail-value"><span class="priority-badge ${task.priority}">${task.priority.toUpperCase()}</span></div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Due Date:</div>
            <div class="detail-value">${task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date set'}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Assignee:</div>
            <div class="detail-value">${task.assignee || 'Unassigned'}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Estimated Hours:</div>
            <div class="detail-value">${task.estimatedHours || 'N/A'} hours</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Description:</div>
            <div class="detail-value">${task.description || 'No description'}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Created:</div>
            <div class="detail-value">${new Date(task.createdAt).toLocaleDateString()}</div>
        </div>
    `;
    taskDetailsModal.classList.remove('hidden');
}

closeDetailsBtn.addEventListener('click', () => {
    taskDetailsModal.classList.add('hidden');
});

document.getElementById('closeDetailsActionBtn').addEventListener('click', () => {
    taskDetailsModal.classList.add('hidden');
});

document.getElementById('deleteTaskBtn').addEventListener('click', () => {
    if (currentSelectedTask) {
        manager.deleteTask(currentSelectedTask.id);
        taskDetailsModal.classList.add('hidden');
        renderTasks();
        updateStats();
        showNotification('Task deleted', 'success');
    }
});

// Drag and drop for columns
document.querySelectorAll('.tasks-list').forEach(column => {
    column.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        column.style.opacity = '0.7';
    });

    column.addEventListener('dragleave', () => {
        column.style.opacity = '1';
    });

    column.addEventListener('drop', (e) => {
        e.preventDefault();
        column.style.opacity = '1';
        const taskId = parseInt(e.dataTransfer.getData('taskId'));
        const newStatus = column.dataset.status;
        manager.updateTask(taskId, { status: newStatus });
        renderTasks();
        updateStats();
    });
});

// Update Stats
function updateStats() {
    const stats = manager.getStats();
    document.getElementById('totalTasks').textContent = stats.total;
    document.getElementById('completedTasks').textContent = stats.completed;
    document.getElementById('inProgressTasks').textContent = stats.inProgress;
    document.getElementById('overdueTasks').textContent = stats.overdue;
}

// Export Data
exportBtn.addEventListener('click', () => {
    const data = {
        projects: manager.projects,
        tasks: manager.tasks,
        exportedAt: new Date().toLocaleString()
    };
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `protask-export-${Date.now()}.json`;
    link.click();
    showNotification('Data exported successfully', 'success');
});

// Clear All
clearBtn.addEventListener('click', () => {
    if (confirm('Are you sure? This will delete all tasks and projects!')) {
        localStorage.removeItem('proTaskData');
        manager.projects = [];
        manager.tasks = [];
        initializeProjects();
        renderTasks();
        updateStats();
        showNotification('All data cleared', 'success');
    }
});

// Sync
syncBtn.addEventListener('click', () => {
    manager.saveToStorage();
    showNotification('Data synced', 'success');
});

// Notification
function showNotification(message, type = 'info') {
    notification.textContent = message;
    notification.className = `notification ${type}`;
    
    setTimeout(() => {
        notification.classList.add('hidden');
    }, 3000);
}