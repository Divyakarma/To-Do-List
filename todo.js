function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");
  li.textContent = taskText;

  // Mark completed
  li.onclick = function () {
    li.classList.toggle("completed");
  };

  // Right click to delete
  li.oncontextmenu = function () {
    li.remove();
    return false;
  };

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}
