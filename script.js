document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');

  let todos = JSON.parse(localStorage.getItem('todos') || '[]');

  function save() {
    localStorage.setItem('todos', JSON.stringify(todos));
  }

  function render() {
    list.innerHTML = '';
    todos.forEach(todo => {
      const li = document.createElement('li');
      li.className = 'todo-item';

      const left = document.createElement('div');
      left.style.display = 'flex';
      left.style.alignItems = 'center';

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
        todos = todos.filter(t => t.id !== todo.id);
        save();
        render();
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

  render();
});
