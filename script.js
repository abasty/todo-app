document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');
  const themeToggle = document.getElementById('theme-toggle');

  const THEME_KEY = 'theme';
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
  }

  function initTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored || (prefersDark ? 'dark' : 'light');
    applyTheme(theme);
  }

  function toggleTheme() {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  }

  if (themeToggle) themeToggle.addEventListener('click', toggleTheme);

  let todos = JSON.parse(localStorage.getItem('todos') || '[]');

  function save() {
    localStorage.setItem('todos', JSON.stringify(todos));
  }

  function render() {
    list.innerHTML = '';
    todos.forEach(todo => {
      const li = document.createElement('li');
      li.className = 'todo-item enter';

      const left = document.createElement('div');
      left.className = 'left';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'todo-checkbox';
      checkbox.checked = !!todo.completed;
      checkbox.addEventListener('change', () => {
        todo.completed = checkbox.checked;
        save();
        render();
      });

      const p = document.createElement('p');
      p.className = 'todo-text' + (todo.completed ? ' completed' : '');
      p.textContent = todo.text;

      const btn = document.createElement('button');
      btn.className = 'delete-btn';
      btn.textContent = 'Delete';
      btn.dataset.id = todo.id;

      btn.addEventListener('click', () => {
        // play removing animation then update state
        li.classList.add('removing');
        setTimeout(() => {
          todos = todos.filter(t => t.id !== todo.id);
          save();
          render();
        }, 300);
      });

      left.appendChild(checkbox);
      left.appendChild(p);

      li.appendChild(left);
      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const todo = { id: Date.now().toString(), text, completed: false };
    todos.push(todo);
    save();
    render();
    input.value = '';
    input.focus();
  });

  initTheme();
  render();
});
