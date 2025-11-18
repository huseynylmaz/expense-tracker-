 /* ================== EXPENSE TRACKER ================== */
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("list");
const totalEl = document.getElementById("total");
const expenseFilter = document.getElementById("filter");

function renderExpenses() {
  expenseList.innerHTML = "";
  let sum = 0;
  const filtered = expenses.filter(e => expenseFilter.value === "All" ? true : e.category === expenseFilter.value);
  filtered.forEach((e, i) => {
    sum += e.amount;
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      ${e.desc} - ${e.amount}$ 
      <span class="badge bg-secondary">${e.category}</span>
      <button class="btn btn-sm btn-danger" onclick="removeExpense(${i})">Delete</button>
    `;
    expenseList.appendChild(li);
  });
  totalEl.textContent = sum.toFixed(2);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  renderBudget(); // Update budget
}

expenseForm.addEventListener("submit", e => {
  e.preventDefault();
  const desc = document.getElementById("desc").value.trim();
  const amount = parseFloat(document.getElementById("amount").value);
  const category = document.getElementById("category").value;
  if(!desc || amount <= 0) return alert("Please enter a valid description and an amount greater than 0");
  expenses.push({desc, amount, category});
  expenseForm.reset();
  renderExpenses();
});

expenseFilter.addEventListener("change", renderExpenses);

function removeExpense(index) { 
  expenses.splice(index, 1); 
  renderExpenses(); 
}


/* ================== TASKS ================== */
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const taskDesc = document.getElementById("taskDesc");
const taskPriority = document.getElementById("taskPriority");
const taskDue = document.getElementById("taskDue");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskFilter = document.getElementById("taskFilter");
const sortDueBtn = document.getElementById("sortDue");

function renderTasks() {
  taskList.innerHTML = "";
  let filtered = tasks.filter(t => {
    if(taskFilter.value === "completed") return t.completed;
    if(taskFilter.value === "pending") return !t.completed;
    return true;
  });
  const priorityOrder = { High: 1, Medium: 2, Low: 3 };
  filtered.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  filtered.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      <div>
        <input type="checkbox" onchange="toggleTask(${i})" ${t.completed ? "checked" : ""}>
        <span class="${t.completed ? 'completed' : ''}">
          ${t.desc} - <span class="priority-${t.priority}">${t.priority}</span> | ${t.due || 'Not set'}
        </span>
      </div>
      <button class="btn btn-sm btn-danger" onclick="deleteTask(${i})">Delete</button>
    `;
    taskList.appendChild(li);
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  if(!taskDesc.value.trim()) return alert("Please enter a task description");
  tasks.push({desc: taskDesc.value, priority: taskPriority.value, due: taskDue.value, completed: false});
  taskDesc.value = "";
  taskDue.value = "";
  renderTasks();
}

function toggleTask(i) { 
  tasks[i].completed = !tasks[i].completed; 
  renderTasks(); 
}

function deleteTask(i) { 
  tasks.splice(i, 1); 
  renderTasks(); 
}

addTaskBtn.addEventListener("click", addTask);
taskFilter.addEventListener("change", renderTasks);
sortDueBtn.addEventListener("click", () => {
  tasks.sort((a, b) => new Date(a.due || "2100-01-01") - new Date(b.due || "2100-01-01"));
  renderTasks();
});


/* ================== NOTES ================== */
let notes = JSON.parse(localStorage.getItem("notes")) || [];
const notesInput = document.getElementById("noteInput");
const notesListEl = document.getElementById("notesList");

function renderNotes() {
  notesListEl.innerHTML = "";
  notes.forEach((n, i) => {
    const div = document.createElement("div");
    div.className = "d-flex justify-content-between mb-2 p-2 bg-light rounded";
    div.innerHTML = `${n} <button class="btn btn-sm btn-danger" onclick="deleteNote(${i})">Delete</button>`;
    notesListEl.appendChild(div);
  });
  localStorage.setItem("notes", JSON.stringify(notes));
}

function addNote() { 
  const n = notesInput.value.trim(); 
  if(!n) return alert("Please write a note"); 
  notes.push(n); 
  notesInput.value = ""; 
  renderNotes(); 
}

function deleteNote(i) { 
  notes.splice(i, 1); 
  renderNotes(); 
}


/* ================== EVENTS ================== */
let events = JSON.parse(localStorage.getItem("events")) || [];
const eventTitle = document.getElementById("eventTitle");
const eventDate = document.getElementById("eventDate");
const eventsListEl = document.getElementById("eventsList");

function renderEvents() {
  eventsListEl.innerHTML = "";
  events.forEach((e, i) => {
    const div = document.createElement("div");
    div.className = "d-flex justify-content-between mb-2 p-2 bg-light rounded";
    div.innerHTML = `${e.title} - ${e.date} <button class="btn btn-sm btn-danger" onclick="deleteEvent(${i})">Delete</button>`;
    eventsListEl.appendChild(div);
  });
  localStorage.setItem("events", JSON.stringify(events));
}

function addEvent() { 
  const title = eventTitle.value.trim(); 
  const date = eventDate.value; 
  if(!title || !date) return alert("Please enter a title and date"); 
  events.push({title,date}); 
  eventTitle.value=""; 
  eventDate.value=""; 
  renderEvents(); 
}

function deleteEvent(i) { 
  events.splice(i,1); 
  renderEvents(); 
}


/* ================== SHOPPING ================== */
let shopping = JSON.parse(localStorage.getItem("shopping")) || [];
const itemName = document.getElementById("itemName");
const itemQty = document.getElementById("itemQty");
const itemPrice = document.getElementById("itemPrice");
const itemsListEl = document.getElementById("itemsList");
const totalCostEl = document.getElementById("totalCost");

function renderItems() {
  itemsListEl.innerHTML = "";
  let total = 0;
  shopping.forEach((item, i) => {
    const cost = item.qty * item.price;
    total += cost;
    const div = document.createElement("div");
    div.className = "d-flex justify-content-between mb-2 p-2 bg-light rounded";
    div.innerHTML = `${item.name} | ${item.qty} × ${item.price}$ = ${cost}$ <button class="btn btn-sm btn-danger" onclick="deleteItem(${i})">Delete</button>`;
    itemsListEl.appendChild(div);
  });
  totalCostEl.textContent = total.toFixed(2);
  localStorage.setItem("shopping", JSON.stringify(shopping));
}

function addItem() {
  const name = itemName.value.trim();
  const qty = parseFloat(itemQty.value);
  const price = parseFloat(itemPrice.value);
  if(!name || qty <= 0 || price <= 0) return alert("Please enter valid values");
  shopping.push({name, qty, price});
  itemName.value = ""; 
  itemQty.value = ""; 
  itemPrice.value = "";
  renderItems();
}

function deleteItem(i) { 
  shopping.splice(i, 1); 
  renderItems(); 
}


/* ================== QUIZ ================== */
const quizQuestions = [
  {question:"What is the capital of Turkey?", options:["Istanbul","Ankara","Izmir","Bursa"], answer:"Ankara"},
  {question:"Which of these languages is used for web development?", options:["Python","HTML","C#","Java"], answer:"HTML"},
  {question:"What is the highest mountain in the world?", options:["Everest","Kenia","Aconcagua","Atlas"], answer:"Everest"},
  {question:"Which chemical element is represented by O?", options:["Gold","Oxygen","Iron","Hydrogen"], answer:"Oxygen"},
  {question:"Which is the largest country by area?", options:["Russia","China","USA","Canada"], answer:"Russia"}
];

let currentQuestion = 0, score = 0;
const questionText = document.getElementById("questionText");
const optionsList = document.getElementById("optionsList");
const resultEl = document.getElementById("result");

function showQuestion() {
  optionsList.innerHTML = "";
  const q = quizQuestions[currentQuestion];
  questionText.textContent = q.question;
  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.className = "btn btn-outline-primary d-block mb-2 quiz-btn";
    btn.textContent = option;
    btn.onclick = () => selectAnswer(option);
    optionsList.appendChild(btn);
  });
}

function selectAnswer(selected) {
  const correct = quizQuestions[currentQuestion].answer;
  Array.from(optionsList.children).forEach(btn => {
    if(btn.textContent === correct) btn.classList.add("btn-success");
    else if(btn.textContent === selected) btn.classList.add("btn-danger");
    btn.disabled = true;
  });
  if(selected === correct) score++;
  setTimeout(() => {
    currentQuestion++;
    if(currentQuestion < quizQuestions.length) showQuestion();
    else showResult();
  }, 1200);
}

function showResult() {
  optionsList.innerHTML = "";
  questionText.textContent = "";
  resultEl.innerHTML = `<h4> 🥳 You scored ${score} out of ${quizQuestions.length}!</h4>
    <button class="btn btn-primary mt-2" onclick="restartQuiz()">Restart Quiz</button>`;
}

function restartQuiz() { 
  currentQuestion=0; 
  score=0; 
  resultEl.innerHTML=""; 
  showQuestion(); 
}


/* ================== BUDGET ================== */
let budget = parseFloat(localStorage.getItem("budget")) || 0;
let budgetExpenses = JSON.parse(localStorage.getItem("budgetExpenses")) || [];
const budgetAmountEl = document.getElementById("budgetAmount");
const totalExpensesEl = document.getElementById("totalExpenses");
const remainingBudgetEl = document.getElementById("remainingBudget");
const monthlyBudgetInput = document.getElementById("monthlyBudget");
const setBudgetBtnEl = document.getElementById("setBudgetBtn");
const expenseDescInput = document.getElementById("expenseDesc");
const expenseAmountInput = document.getElementById("expenseAmount");
const expenseCategorySelect = document.getElementById("expenseCategory");
const addBudgetExpenseBtn = document.getElementById("addExpenseBtn");
const budgetListEl = document.getElementById("expenseList");

function renderBudget() {
  budgetAmountEl.textContent = budget.toFixed(2);
  let total = budgetExpenses.reduce((sum, e) => sum + e.amount, 0);
  totalExpensesEl.textContent = total.toFixed(2);
  let remaining = budget - total;
  remainingBudgetEl.textContent = remaining.toFixed(2);
  remainingBudgetEl.style.color = remaining < 0 ? "red" : "green";
  budgetListEl.innerHTML = "";
  budgetExpenses.forEach((e, i) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `<div>${e.desc} - ${e.amount}$ <span class="badge bg-secondary">${e.category}</span></div>
      <button class="btn btn-sm btn-danger" onclick="deleteBudgetExpense(${i})">Delete</button>`;
    budgetListEl.appendChild(li);
  });
  localStorage.setItem("budget", budget);
  localStorage.setItem("budgetExpenses", JSON.stringify(budgetExpenses));
}

setBudgetBtnEl.addEventListener("click", () => {
  const value = parseFloat(monthlyBudgetInput.value);
  if(value <= 0) return alert("Please enter a valid value");
  budget = value;
  monthlyBudgetInput.value = "";
  renderBudget();
});

addBudgetExpenseBtn.addEventListener("click", () => {
  const desc = expenseDescInput.value.trim();
  const amount = parseFloat(expenseAmountInput.value);
  const category = expenseCategorySelect.value;
  if(!desc || amount <= 0) return alert("Please enter valid description and amount");
  budgetExpenses.push({desc, amount, category});
  expenseDescInput.value = "";
  expenseAmountInput.value = "";
  renderBudget();
});

function deleteBudgetExpense(i) { 
  budgetExpenses.splice(i,1); 
  renderBudget(); 
}


/* ================== INITIAL RENDER ================== */
renderExpenses();
renderTasks();
renderNotes();
renderEvents();
renderItems();
showQuestion();
renderBudget();