// ======================
// ELEMENTS
// ======================

const themeToggle =
  document.getElementById("themeToggle");

const modal =
  document.getElementById("taskModal");

const newTaskBtn =
  document.getElementById("newTaskBtn");

const taskForm =
  document.getElementById("taskForm");

const todoColumn =
  document.getElementById("todo");

const progressColumn =
  document.getElementById("progress");

const doneColumn =
  document.getElementById("done");

const boardWrapper =
  document.getElementById("boardWrapper");

const searchInput =
  document.getElementById("searchInput");

const categoryFilter =
  document.getElementById("categoryFilter");

const totalTasks =
  document.getElementById("totalTasks");

const completedTasks =
  document.getElementById("completedTasks");

const pendingTasks =
  document.getElementById("pendingTasks");

// ======================
// THEME TOGGLE
// ======================

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  const theme =
    document.body.classList.contains("dark")
      ? "dark"
      : "light";

  localStorage.setItem(
    "theme",
    theme
  );

});

// ======================
// OPEN MODAL
// ======================

newTaskBtn.addEventListener("click", () => {

  modal.classList.remove("hidden");

});

// ======================
// CLOSE MODAL
// ======================

window.addEventListener("click", (e) => {

  if(e.target === modal){

    modal.classList.add("hidden");

  }

});

// ======================
// CREATE TASK
// ======================

taskForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const title =
    document.getElementById("taskTitle").value;

  const category =
    document.getElementById("taskCategory").value;

  const priority =
    document.getElementById("taskPriority").value;

  createTask(
    title,
    category,
    priority,
    "todo"
  );

  taskForm.reset();

  modal.classList.add("hidden");

  saveTasks();

  updateAnalytics();

});

// ======================
// CREATE TASK FUNCTION
// ======================

function createTask(
  title,
  category,
  priority,
  column
){

  const taskCard =
    document.createElement("div");

  taskCard.classList.add(
    "task-card",
    priority
  );

  taskCard.dataset.category =
    category;

  taskCard.dataset.priority =
    priority;

  taskCard.innerHTML = `
    <h3 class="task-title">
      ${title}
    </h3>

    <p>
      Category:
      ${category}
    </p>

    <p>
      Priority:
      ${priority}
    </p>

    <div class="task-actions">

      <button class="move-btn">
        Move
      </button>

      <button class="delete-btn">
        Delete
      </button>

    </div>
  `;

  if(column === "todo"){

    todoColumn.appendChild(taskCard);

  }else if(column === "progress"){

    progressColumn.appendChild(taskCard);

  }else{

    doneColumn.appendChild(taskCard);

  }

}

// ======================
// EVENT DELEGATION
// ======================

boardWrapper.addEventListener("click", (e) => {

  // DELETE TASK

  if(
    e.target.classList.contains(
      "delete-btn"
    )
  ){

    const card =
      e.target.closest(".task-card");

    card.remove();

    saveTasks();

    updateAnalytics();

  }

  // EDIT TITLE

  if(
    e.target.classList.contains(
      "task-title"
    )
  ){

    const currentTitle =
      e.target.textContent;

    const newTitle =
      prompt(
        "Edit task title",
        currentTitle
      );

    if(
      newTitle &&
      newTitle.trim() !== ""
    ){

      e.target.textContent =
        newTitle;

      saveTasks();

    }

  }

  // MOVE TASK

  if(
    e.target.classList.contains(
      "move-btn"
    )
  ){

    const card =
      e.target.closest(".task-card");

    const parent =
      card.parentElement;

    if(parent.id === "todo"){

      progressColumn.appendChild(card);

    }
    else if(parent.id === "progress"){

      doneColumn.appendChild(card);

    }
    else{

      todoColumn.appendChild(card);

    }

    saveTasks();

    updateAnalytics();

  }

});

// ======================
// SEARCH FILTER
// ======================

searchInput.addEventListener("input", () => {

  const value =
    searchInput.value.toLowerCase();

  const cards =
    document.querySelectorAll(".task-card");

  cards.forEach((card) => {

    const text =
      card.textContent.toLowerCase();

    if(
      text.includes(value)
    ){

      card.classList.remove("hidden");

    }else{

      card.classList.add("hidden");

    }

  });

});

// ======================
// CATEGORY FILTER
// ======================

categoryFilter.addEventListener("change", () => {

  const value =
    categoryFilter.value;

  const cards =
    document.querySelectorAll(".task-card");

  cards.forEach((card) => {

    if(
      value === "all" ||
      card.dataset.category === value
    ){

      card.classList.remove("hidden");

    }else{

      card.classList.add("hidden");

    }

  });

});

// ======================
// SAVE TASKS
// ======================

function saveTasks(){

  const tasks = [];

  document
    .querySelectorAll(".task-card")
    .forEach((card) => {

      tasks.push({

        title:
          card.querySelector(
            ".task-title"
          ).textContent,

        category:
          card.dataset.category,

        priority:
          card.dataset.priority,

        column:
          card.parentElement.id

      });

    });

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

}

// ======================
// LOAD TASKS
// ======================

function loadTasks(){

  const savedTasks =
    JSON.parse(
      localStorage.getItem("tasks")
    ) || [];

  savedTasks.forEach((task) => {

    createTask(
      task.title,
      task.category,
      task.priority,
      task.column
    );

  });

}

// ======================
// ANALYTICS
// ======================

function updateAnalytics(){

  const allTasks =
    document.querySelectorAll(
      ".task-card"
    );

  totalTasks.textContent =
    allTasks.length;

  completedTasks.textContent =
    doneColumn.children.length;

  pendingTasks.textContent =
    todoColumn.children.length +
    progressColumn.children.length;

}

// ======================
// INITIALIZATION
// ======================

window.addEventListener(
  "DOMContentLoaded",
  () => {

    // THEME

    const savedTheme =
      localStorage.getItem("theme");

    if(savedTheme === "dark"){

      document.body.classList.add(
        "dark"
      );

    }

    // TASKS

    loadTasks();

    // ANALYTICS

    updateAnalytics();

  }
);