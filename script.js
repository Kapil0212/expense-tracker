const form = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");

window.addEventListener("DOMContentLoaded", () => {
    const expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    expenses.forEach((expense) => {
        showExpense(expense);
        addDescription(expense.description);
    });
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const amount = document.getElementById("amount").value;
    const description = document.getElementById("description").value;
    const category = document.getElementById("category").value;

    const expense = {
        id: Date.now(),
        amount,
        description,
        category
    };

    saveExpense(expense);
    showExpense(expense);
    addDescription(description);

    form.reset();
});

function saveExpense(expense) {
    const expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    expenses.push(expense);

    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function showExpense(expense) {

    const li = document.createElement("li");

    li.textContent =
        `${expense.amount} - ${expense.category} - ${expense.description} `;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete Expense";

    deleteBtn.onclick = function () {
        deleteExpense(expense.id);
        li.remove();
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit Expense";

    editBtn.onclick = function () {

        document.getElementById("amount").value = expense.amount;
        document.getElementById("description").value = expense.description;
        document.getElementById("category").value = expense.category;

        deleteExpense(expense.id);

        li.remove();
    };

    li.appendChild(deleteBtn);
    li.appendChild(editBtn);

    expenseList.appendChild(li);
}

function deleteExpense(id) {

    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    expenses = expenses.filter((expense) => expense.id !== id);

    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function addDescription(description) {

    const dataList = document.getElementById("descList");

    const alreadyExists = [...dataList.options].some(
        option => option.value === description
    );

    if (!alreadyExists) {
        const option = document.createElement("option");
        option.value = description;
        dataList.appendChild(option);
    }
}