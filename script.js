document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('form');
    const textInput = document.getElementById('text');
    const amountInput = document.getElementById('amount');
    const categorySelect = document.getElementById('category');
    const transactionList = document.getElementById('transaction-list');
    const balanceElement = document.getElementById('balance');
    const incomeElement = document.getElementById('income');
    const expenseElement = document.getElementById('expense');

    let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

    // Initialize app
    function init() {
        transactionList.innerHTML = '';
        transactions.forEach(addTransactionToDOM);
        updateValues();
    }

    // Add transaction
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        if (textInput.value.trim() === '' || amountInput.value.trim() === '') {
            alert('Please add a text and amount');
            return;
        }

        const transaction = {
            id: generateID(),
            text: textInput.value,
            amount: +amountInput.value,
            category: categorySelect.value
        };

        transactions.push(transaction);
        addTransactionToDOM(transaction);
        updateValues();
        updateLocalStorage();

        textInput.value = '';
        amountInput.value = '';
    });

    // Generate random ID
    function generateID() {
        return Math.floor(Math.random() * 100000000);
    }

    // Add transactions to DOM
    function addTransactionToDOM(transaction) {
        const sign = transaction.amount < 0 ? '-' : '+';
        const item = document.createElement('li');
        item.classList.add(transaction.amount < 0 ? 'expense-item' : 'income-item');

        item.innerHTML = `
            <span>${transaction.text} <span class="category-tag">${transaction.category}</span></span>
            <span>${sign}${Math.abs(transaction.amount).toFixed(2)}</span>
            <button class="delete-btn" onclick="removeTransaction(${transaction.id})">
                <i class="fas fa-trash-alt"></i>
            </button>
        `;

        transactionList.appendChild(item);
    }

    // Update balance, income and expense
    function updateValues() {
        const amounts = transactions.map(transaction => transaction.amount);
        const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
        const income = amounts.filter(item => item > 0).reduce((acc, item) => (acc += item), 0).toFixed(2);
        const expense = (amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1).toFixed(2);

        balanceElement.innerText = `${total}`;
        incomeElement.innerText = `${income}`;
        expenseElement.innerText = `${expense}`;
    }

    // Remove transaction by ID
    window.removeTransaction = function(id) {
        transactions = transactions.filter(transaction => transaction.id !== id);
        updateLocalStorage();
        init();
    };

    // Update local storage
    function updateLocalStorage() {
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }

    // Initialize the app
    init();
});