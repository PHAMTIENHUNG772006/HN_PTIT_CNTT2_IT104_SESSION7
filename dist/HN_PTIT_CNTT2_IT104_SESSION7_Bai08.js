"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class History {
    constructor(newBalence, oldBalence) {
        this.newBalence = newBalence;
        this.oldBalence = oldBalence;
    }
}
class Account {
    constructor(accountNumber, balance, history, status) {
        this.history = [];
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = history;
        this.status = status;
    }
    deposit(money) {
        let nowBalence = this.balance;
        this.balance += money;
        this.history.push(new History(this.balance, nowBalence));
    }
    withdraw(moneyDrawn) {
        let nowBalence = this.balance;
        this.balance -= moneyDrawn;
        this.history.push(new History(this.balance, nowBalence));
    }
    showHistory() {
        this.history.forEach(element => {
            console.log(`Số tiền sau khi giao dịnh gần nhất : ${element.newBalence}`);
        });
    }
}
class SavingAccont extends Account {
    withdraw(moneyDrawn) {
        if (this.balance <= 0 || this.balance < moneyDrawn) {
            console.log("Số tiền trong tài khoản không đủ");
        }
        else {
            super.withdraw(moneyDrawn);
        }
    }
}
class CheckingAccount extends Account {
    constructor(accountNumber, balance, history, status, overdraftLimit) {
        super(accountNumber, balance, history, status);
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(moneyDrawn) {
        let available = this.balance + this.overdraftLimit;
        if (this instanceof CheckingAccount) {
            if (moneyDrawn <= available) {
                super.withdraw(moneyDrawn);
                console.log("Số tiền vừa rút " + moneyDrawn);
                if (this.balance < 0) {
                    console.log("Số tiền bạn nợ trong tài khoản " + this.balance);
                }
            }
            else
                console.log("Số tiền vượt quá giới hạn");
        }
    }
}
let account = new CheckingAccount(1, 30000, [], "active", 30000);
console.log("số tiền ban đầu và sau khi thêm");
account.deposit(300);
account.showHistory();
console.log("số tiền sau khi trừ");
account.withdraw(58800);
//# sourceMappingURL=HN_PTIT_CNTT2_IT104_SESSION7_Bai08.js.map