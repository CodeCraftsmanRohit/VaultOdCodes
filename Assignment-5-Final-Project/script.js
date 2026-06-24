// Task Manager Application
class TaskManager {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        this.currentView = 'all';
        this.currentFilter = 'all';
        this.currentSort = 'date';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderTasks();
        this.updateCounts();
        this.updateStats();
    }

    setupEventListeners() {
        // Form submission
        document.getElementById('taskForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask();
        });

        // Navigation
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.changeView(e.currentTarget.dataset.view);
            });
        });

        // Search
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchTasks(e.target.value);
        });

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // View layout
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.changeLayout(e.currentTarget.dataset.layout);
            });
        });

        // Sort and filter buttons
        document.getElementById('sortBtn').addEventListener('click', (e) => {
            this.toggleDropdown('sortMenu', e.currentTarget);
        });

        document.getElementById('filterBtn').addEventListener('click', (e) => {
            this.toggleDropdown('filterMenu', e.currentTarget);
        });

        // Sort options
        document.querySelectorAll('#sortMenu button').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.sortTasks(e.target.dataset.sort);
                document.getElementById('sortMenu').style.display = 'none';
            });
        });

        // Filter options
        document.querySelectorAll('#filterMenu button').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterTasks(e.target.dataset.filter);
                document.getElementById('filterMenu').style.display = 'none';
            });
        });

        // Category filtering
        document.querySelectorAll('.category-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const category = e.currentTarget.dataset.category;
                this.filterByCategory(category);
            });
        });

        // Close dropdowns on outside click
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.filter-btn')) {
                document.querySelectorAll('.dropdown-menu').forEach(menu => {
                    menu.style.display = 'none';
                });
            }
        });
    }

    addTask() {
        const title = document.getElementById('taskInput').value.trim();
        const date = document.getElementById('taskDate').value;
        const category = document.getElementById('taskCategory').value;
        const priority = document.getElementById('taskPriority').value;

        if (!title) return;

        const task = {
            id: Date.now(),
            title,
            date: date || new Date().toISOString().split('T')[0],
            category,
            priority,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.unshift(task);
        this.saveTasks();
        this.renderTasks();
        this.updateCounts();
        this.updateStats();

        // Reset form
        document.getElementById('taskForm').reset();
        document.getElementById('taskInput').focus();

        // Show success notification
        this.showNotification('Task added successfully!', 'success');
    }

    deleteTask(id) {
        if (confirm('Are you sure you want to delete this task?')) {
            this.tasks = this.tasks.filter(task => task.id !== id);
            this.saveTasks();
            this.renderTasks();
            this.updateCounts();
            this.updateStats();
            this.showNotification('Task deleted!', 'error');
        }
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.renderTasks();
            this.updateCounts();
            this.updateStats();
        }
    }

    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            const newTitle = prompt('Edit task:', task.title);
            if (newTitle && newTitle.trim()) {
                task.title = newTitle.trim();
                this.saveTasks();
                this.renderTasks();
                this.showNotification('Task updated!', 'success');
            }
        }
    }

    changeView(view) {
        this.currentView = view;
        
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${view}"]`).classList.add('active');

        const titles = {
            all: 'All Tasks',
            today: 'Today\'s Tasks',
            upcoming: 'Upcoming Tasks',
            completed: 'Completed Tasks'
        };
        document.getElementById('viewTitle').textContent = titles[view];

        this.renderTasks();
    }

    getFilteredTasks() {
        let filtered = [...this.tasks];
        const today = new Date().toISOString().split('T')[0];

        // Filter by view
        switch (this.currentView) {
            case 'today':
                filtered = filtered.filter(task => task.date === today);
                break;
            case 'upcoming':
                filtered = filtered.filter(task => task.date > today);
                break;
            case 'completed':
                filtered = filtered.filter(task => task.completed);
                break;
        }

        // Filter by priority
        if (this.currentFilter !== 'all') {
            filtered = filtered.filter(task => task.priority === this.currentFilter);
        }

        return filtered;
    }

    renderTasks() {
        const taskList = document.getElementById('taskList');
        const emptyState = document.getElementById('emptyState');
        const tasks = this.getFilteredTasks();

        if (tasks.length === 0) {
            taskList.innerHTML = '';
            emptyState.classList.remove('hidden');
            return;
        }

        emptyState.classList.add('hidden');
        
        taskList.innerHTML = tasks.map(task => `
            <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                <div class="task-checkbox ${task.completed ? 'checked' : ''}" onclick="taskManager.toggleTask(${task.id})"></div>
                <div class="task-content">
                    <div class="task-title">${this.escapeHtml(task.title)}</div>
                    <div class="task-meta">
                        <span><i class="fas fa-calendar"></i> ${this.formatDate(task.date)}</span>
                        <span class="priority-badge priority-${task.priority}">${task.priority}</span>
                        <span class="category-badge" style="background: ${this.getCategoryColor(task.category)}20; color: ${this.getCategoryColor(task.category)}">
                            ${task.category}
                        </span>
                    </div>
                </div>
                <div class="task-actions">
                    <button class="task-action-btn" onclick="taskManager.editTask(${task.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="task-action-btn delete" onclick="taskManager.deleteTask(${task.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    searchTasks(query) {
        const taskList = document.getElementById('taskList');
        const tasks = this.getFilteredTasks();
        
        if (!query) {
            this.renderTasks();
            return;
        }

        const filtered = tasks.filter(task => 
            task.title.toLowerCase().includes(query.toLowerCase())
        );

        taskList.innerHTML = filtered.map(task => `
            <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                <div class="task-checkbox ${task.completed ? 'checked' : ''}" onclick="taskManager.toggleTask(${task.id})"></div>
                <div class="task-content">
                    <div class="task-title">${this.escapeHtml(task.title)}</div>
                    <div class="task-meta">
                        <span><i class="fas fa-calendar"></i> ${this.formatDate(task.date)}</span>
                        <span class="priority-badge priority-${task.priority}">${task.priority}</span>
                        <span class="category-badge" style="background: ${this.getCategoryColor(task.category)}20; color: ${this.getCategoryColor(task.category)}">
                            ${task.category}
                        </span>
                    </div>
                </div>
                <div class="task-actions">
                    <button class="task-action-btn" onclick="taskManager.editTask(${task.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="task-action-btn delete" onclick="taskManager.deleteTask(${task.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    sortTasks(sortBy) {
        this.currentSort = sortBy;
        
        this.tasks.sort((a, b) => {
            switch (sortBy) {
                case 'date':
                    return new Date(b.date) - new Date(a.date);
                case 'priority':
                    const priorityOrder = { high: 3, medium: 2, low: 1 };
                    return priorityOrder[b.priority] - priorityOrder[a.priority];
                case 'category':
                    return a.category.localeCompare(b.category);
                case 'name':
                    return a.title.localeCompare(b.title);
                default:
                    return 0;
            }
        });

        this.renderTasks();
        this.showNotification(`Sorted by ${sortBy}`, 'info');
    }

    filterTasks(priority) {
        this.currentFilter = priority;
        this.renderTasks();
        this.showNotification(`Filtered by ${priority} priority`, 'info');
    }

    filterByCategory(category) {
        this.currentView = 'all';
        const filtered = this.tasks.filter(task => task.category === category);
        const taskList = document.getElementById('taskList');
        
        document.getElementById('viewTitle').textContent = `${category.charAt(0).toUpperCase() + category.slice(1)} Tasks`;
        
        taskList.innerHTML = filtered.map(task => `
            <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                <div class="task-checkbox ${task.completed ? 'checked' : ''}" onclick="taskManager.toggleTask(${task.id})"></div>
                <div class="task-content">
                    <div class="task-title">${this.escapeHtml(task.title)}</div>
                    <div class="task-meta">
                        <span><i class="fas fa-calendar"></i> ${this.formatDate(task.date)}</span>
                        <span class="priority-badge priority-${task.priority}">${task.priority}</span>
                    </div>
                </div>
                <div class="task-actions">
                    <button class="task-action-btn" onclick="taskManager.editTask(${task.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="task-action-btn delete" onclick="taskManager.deleteTask(${task.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    changeLayout(layout) {
        const taskList = document.getElementById('taskList');
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-layout="${layout}"]`).classList.add('active');
        
        if (layout === 'grid') {
            taskList.classList.add('grid-view');
        } else {
            taskList.classList.remove('grid-view');
        }
    }

    toggleDropdown(menuId, button) {
        const menu = document.getElementById(menuId);
        const isVisible = menu.style.display === 'block';
        
        document.querySelectorAll('.dropdown-menu').forEach(m => {
            m.style.display = 'none';
        });
        
        if (!isVisible) {
            menu.style.display = 'block';
            const rect = button.getBoundingClientRect();
            menu.style.position = 'fixed';
            menu.style.top = rect.bottom + 5 + 'px';
            menu.style.left = rect.left + 'px';
        }
    }

    updateCounts() {
        const today = new Date().toISOString().split('T')[0];
        
        document.getElementById('allCount').textContent = this.tasks.length;
        document.getElementById('todayCount').textContent = 
            this.tasks.filter(t => t.date === today).length;
        document.getElementById('upcomingCount').textContent = 
            this.tasks.filter(t => t.date > today).length;
        document.getElementById('completedCount').textContent = 
            this.tasks.filter(t => t.completed).length;
    }

    updateStats() {
        const completed = this.tasks.filter(t => t.completed).length;
        const total = this.tasks.length;
        const productivity = total > 0 ? Math.round((completed / total) * 100) : 0;
        
        document.getElementById('statsCompleted').textContent = completed;
        document.getElementById('statsProductivity').textContent = productivity + '%';
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        const icon = document.querySelector('#themeToggle i');
        icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    getCategoryColor(category) {
        const colors = {
            work: '#ff6b6b',
            personal: '#4ecdc4',
            shopping: '#ffd93d',
            health: '#6bcf7f'
        };
        return colors[category] || '#6366f1';
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        if (dateString === today.toISOString().split('T')[0]) {
            return 'Today';
        } else if (dateString === tomorrow.toISOString().split('T')[0]) {
            return 'Tomorrow';
        } else {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
}

// Initialize app
let taskManager;
document.addEventListener('DOMContentLoaded', () => {
    // Load theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    const icon = document.querySelector('#themeToggle i');
    icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    
    // Initialize task manager
    taskManager = new TaskManager();
});

console.log('TaskMaster Pro initialized successfully!');
