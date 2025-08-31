function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskValue = taskInput.value.trim();

  if (taskValue === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");

  // Task text
  let span = document.createElement("span");
  span.textContent = taskValue;

  // Mark as complete on click
  span.onclick = function () {
    li.classList.toggle("completed");
  };

  // Delete button
  let removeBtn = document.createElement("button");
  removeBtn.textContent = "X";
  removeBtn.classList.add("delete-btn");
  removeBtn.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(removeBtn);
  document.getElementById("taskList").appendChild(li);

  taskInput.value = "";
}
