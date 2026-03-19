
console.log("%c Планировщик задач запущен!", "color: green; font-size: 16px; font-weight: bold;");


const STORAGE_KEY = 'todo_app_tasks';


const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const tasksList = document.getElementById('tasksList');
const totalSpan = document.getElementById('totalTasks');
const completedSpan = document.getElementById('completedTasks');
const pendingSpan = document.getElementById('pendingTasks');
const clearBtn = document.getElementById('clearBtn');

let tasks = [];

const loadFromStorage = () => {
    try {
        const json = localStorage.getItem(STORAGE_KEY);
        if (json) {
            tasks = JSON.parse(json);
            console.log('📂 Загружено задач:', tasks.length);
        } else {
            console.log('📂 В localStorage нет сохранённых задач');
        }
    } catch (error) {
        console.error('Ошибка загрузки:', error);
        tasks = [];
    }
    renderTasks();
    updateStats();
};

const saveToStorage = () => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        console.log('💾 Сохранено задач:', tasks.length);
    } catch (error) {
        console.error('Ошибка сохранения:', error);
    }
};

const updateStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    totalSpan.textContent = total;
    completedSpan.textContent = completed;
    pendingSpan.textContent = pending;
};

const renderTasks = () => {
    console.log('🔄 Рендеринг задач:', tasks);

    if (tasks.length === 0) {
        tasksList.innerHTML = '<li class="empty-message">✨ Добавьте свою первую задачу</li>';
        return;
    }

    tasksList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'task-item';
        li.setAttribute('data-id', task.id);
        li.style.animation = `fadeIn 0.3s ease ${index * 0.05}s both`;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-check';
        checkbox.checked = task.completed;

        const textSpan = document.createElement('span');
        textSpan.className = `task-text ${task.completed ? 'completed' : ''}`;
        textSpan.textContent = task.text;

        const dateSpan = document.createElement('span');
        dateSpan.className = 'task-date';
        dateSpan.textContent = task.date;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = '×';
        deleteBtn.setAttribute('aria-label', 'Удалить задачу');

        li.append(checkbox, textSpan, dateSpan, deleteBtn);
        tasksList.appendChild(li);
    });
};

const createTask = (text) => {
    const newTask = {
        id: Date.now().toString(),
        text: text,
        completed: false,
        date: new Date().toLocaleDateString('ru-RU'),
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    renderTasks();
    updateStats();
    saveToStorage();
    console.log('✅ Задача добавлена:', newTask);
};

addBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Пожалуйста, введите текст задачи!');
        return;
    }

    createTask(taskText);
    taskInput.value = '';
    taskInput.focus();
});

taskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addBtn.click();
    }
});

tasksList.addEventListener('click', (event) => {
    const taskItem = event.target.closest('.task-item');
    if (!taskItem) return;

    const taskId = taskItem.getAttribute('data-id');
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;


    if (event.target.classList.contains('task-check')) {
        task.completed = event.target.checked;

        const textSpan = taskItem.querySelector('.task-text');
        if (textSpan) {
            textSpan.classList.toggle('completed', task.completed);
        }

        updateStats();
        saveToStorage();
        console.log(`📌 Задача "${task.text}" отмечена как ${task.completed ? 'выполненная' : 'невыполненная'}`);
    }

    if (event.target.classList.contains('delete-btn')) {
        if (confirm(`Удалить задачу "${task.text}"?`)) {
            tasks = tasks.filter(t => t.id !== taskId);
            renderTasks();
            updateStats();
            saveToStorage();
            console.log('🗑️ Задача удалена:', task);
        }
    }
});

clearBtn.addEventListener('click', () => {
    if (tasks.length === 0) {
        alert('Список задач уже пуст!');
        return;
    }

    if (confirm('Вы уверены, что хотите удалить все задачи?')) {
        tasks = [];
        renderTasks();
        updateStats();
        saveToStorage();
        console.log('🧹 Все задачи удалены');
    }
});


loadFromStorage();

console.log('%c✅ Планировщик готов к работе!', 'color: #10b981; font-weight: bold;');