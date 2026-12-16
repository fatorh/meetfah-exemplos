const KEY = 'todo-list';
let tasks = JSON.parse(localStorage.getItem(KEY) ?? '[]');
const list = document.querySelector('#list');

function save() {
  localStorage.setItem(KEY, JSON.stringify(tasks));
  draw();
}

function row(task) {
  const li = document.createElement('li');
  li.className = task.done ? 'done' : '';
  const box = Object.assign(document.createElement('input'), { type: 'checkbox', checked: task.done, ariaLabel: `Done: ${task.text}` });
  box.onchange = () => { task.done = box.checked; save(); };
  const text = Object.assign(document.createElement('span'), { textContent: task.text });
  const remove = Object.assign(document.createElement('button'), { textContent: 'Remove', ariaLabel: `Remove: ${task.text}` });
  remove.onclick = () => { tasks = tasks.filter((t) => t !== task); save(); };
  li.append(box, text, remove);
  return li;
}

function draw() {
  list.replaceChildren(...tasks.map(row));
  document.querySelector('#left').textContent = `${tasks.filter((t) => !t.done).length} left`;
}

document.querySelector('#form').onsubmit = (e) => {
  e.preventDefault();
  const input = document.querySelector('#text');
  tasks.push({ text: input.value.trim(), done: false });
  input.value = '';
  save();
};
draw();
