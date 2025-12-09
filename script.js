class BankBalance {
    constructor(initialBalance = 0) {
        this.balance = initialBalance;
    }


    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            console.log(`${amount} deposited. New balance: ${this.balance}`);
        } else {
            console.log("Invalid amount!");
        }
    }

    withdtraw(amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            console.log(`${amount} withdrawn. New balance: ${this.balance}`);
        } else if (amount > this.balance) {
            console.log("Insufficient balance!");
        } else {
            console.log("invalid amount!");
        }
    } 

    tellBalance() {
        console.log(`Current balance: ${this.balance}`)
        return this.balance;
    }
}

const myAccount = new BankBalance(1000);

myAccount.deposit(500);
myAccount.withdtraw(300);
myAccount.withdtraw(2000);
myAccount.tellBalance();