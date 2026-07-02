const balanceEl = document.getElementById("balance")
const incomeAmountEl = document.getElementById("income-balance")
const expenseAmountEl = document.getElementById("expense-balance")
const transactionlistEl = document.getElementById("transaction-list")
const transactionFormEl = document.getElementById("transaction-form")
const descriptionEl = document.getElementById("description")
const amountEl = document.getElementById("amount")


let transaction = JSON.parse(localStorage.getItem("transactions")) || [];

transactionFormEl.addEventListener("submit",addTransactions);

function addTransactions(e){
  // Why? After refresh data is shown inside the form input
   e.preventDefault();

  //  get form values
  const description = descriptionEl.value.trim();
  const amount = parseFloat(amountEl.value);  

  transaction.push({
    id:Date.now(),
    description,
    amount
  })

  localStorage.setItem("transaction",JSON.stringify(transaction));
  
  updateTransactionList();
  updateSummary()

  transactionFormEl.reset();
}

function updateTransactionList(){
  transactionlistEl.innerHTML ="";
  const sortedTransactions = [...transaction].reverse();

  sortedTransactions.forEach((transaction)=>{
    const transactionEl = createTransactionElement(transaction);
    transactionlistEl.appendChild(transactionEl);
  })
}


function createTransactionElement(transaction){
  const li = document.createElement("li");
  li.classList.add("transaction");
  li.classList.add(transaction.amount > 0 ? "income" : "expense");

//  todo: update the amount formatting
  li.innerHTML = `
    <span>${transaction.description}</span>
    <span>${transaction.amount}
     <button class="delete-btn" onClick="removeTransaction(${transaction.id})">x</button>
    </span>
  `;
  return li;
}

function removeTransaction(id){
  // filter the one we wanted to be delete
  transaction = transaction.filter(transaction => transaction.id !== id);
  localStorage.setItem("transaction",JSON.stringify(transaction));
  updateTransactionList();
  updateSummary();
}

function updateSummary(){
  // 100, -50, 200, -200 => when using reduce so like this, 0+100+ (-50) + 200 + (-200) = 50
  const balance = transaction.reduce((acc,transaction)=>acc+transaction.amount,0); // acc = 0;

  const income = transaction.filter((transaction)=>transaction.amount>0).
  reduce((acc,transaction)=>acc+transaction.amount,0);

  const expense = transaction.filter((transaction)=>transaction.amount<0).
  reduce((acc,transaction)=>acc+transaction.amount,0);

  // update the ui
  balanceEl.textContent = formatCurrency(balance);
  incomeAmountEl.textContent = formatCurrency(income);
  expenseAmountEl.textContent = formatCurrency(expense);
}

function formatCurrency(number){
  return new Intl.NumberFormat("en-US",{
     style:"currency",
     currency:"USD"    
  }).format(number);
}

updateTransactionList();
updateSummary();