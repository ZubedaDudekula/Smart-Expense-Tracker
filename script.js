const form = document.getElementById("expenseForm");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const transactionList = document.getElementById("transactionList");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI() {

    transactionList.innerHTML = "";

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((item, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span>${item.description} (${item.type}) - ₹${item.amount}</span>
            <button class="delete-btn" onclick="deleteTransaction(${index})">
                Delete
            </button>
        `;

        transactionList.appendChild(li);

        if(item.type === "income"){
            totalIncome += item.amount;
        }else{
            totalExpense += item.amount;
        }

    });

    income.textContent = "₹" + totalIncome;
    expense.textContent = "₹" + totalExpense;
    balance.textContent = "₹" + (totalIncome - totalExpense);

    localStorage.setItem("transactions", JSON.stringify(transactions));
}

form.addEventListener("submit", function(e){

    e.preventDefault();

    const newTransaction = {

        description: description.value,

        amount: Number(amount.value),

        type: type.value

    };

    transactions.push(newTransaction);

    updateUI();

    form.reset();

});

function deleteTransaction(index){

    transactions.splice(index,1);

    updateUI();

}

updateUI();