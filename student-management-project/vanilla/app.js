const form = document.querySelector("#studentForm");
const input = document.querySelector("#studentName");
const list = document.querySelector("#studentList");
const emptyMessage = document.querySelector("#emptyMessage");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = input.value.trim();
  if (!name) return;

  const item = document.createElement("li");
  item.textContent = name; // textContent avoids interpreting input as HTML
  list.appendChild(item);

  input.value = "";
  input.focus();
  emptyMessage.hidden = true;
});
