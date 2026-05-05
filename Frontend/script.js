async function addTask() {
  const input = document.getElementById("taskInput").value;

  await fetch("http://localhost:5000/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: input })
  });

  loadTasks();
}

async function loadTasks() {
  const res = await fetch("http://localhost:5000/tasks");
  const data = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  data.forEach(task => {
    const li = document.createElement("li");
    li.innerText = task.title;

    // delete button
    const btn = document.createElement("button");
    btn.innerText = "Delete";
    btn.onclick = () => deleteTask(task._id);

    li.appendChild(btn);
    list.appendChild(li);
  });
}

async function deleteTask(id) {
  await fetch(`http://localhost:5000/tasks/${id}`, {
    method: "DELETE"
  });

  loadTasks();
}

// auto load
loadTasks();