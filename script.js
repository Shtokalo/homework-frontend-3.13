const Transaction = {
    DEPOSIT: 'deposit',
    WITHDRAW: 'withdraw',
};

const account = {
    balance: 0,
    transactions: [],
    _id: 1,

    createTransaction(amount, type) {
        return { id: this._id++, type, amount };
    },

    deposit(amount) {
        this.balance += amount;
        this.transactions.push(this.createTransaction(amount, Transaction.DEPOSIT));
    },

    withdraw(amount) {
        if (amount > this.balance) return console.log('Недостатньо коштів');
        this.balance -= amount;
        this.transactions.push(this.createTransaction(amount, Transaction.WITHDRAW));
    },

    getBalance() {
        return this.balance;
    },

    getTransactionDetails(id) {
        return this.transactions.find(tx => tx.id === id) || null;
    },

    getTransactionTotal(type) {
        return this.transactions
            .filter(tx => tx.type === type)
            .reduce((sum, tx) => sum + tx.amount, 0);
    }
};

account.deposit(500);
account.withdraw(200);
console.log(account.getBalance());
console.log(account.getTransactionDetails(1));
console.log(account.getTransactionTotal('withdraw'));


