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
            console.log(` Tiền hiện tại ${element.oldBalence}, Số tiền sau khi giao dịnh : ${element.newBalence}`);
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
let account = new SavingAccont(1, 30000, [], "active");
console.log("số tiền ban đầu");
account.showHistory();
console.log("số tiền sau khi thêm");
account.deposit(300);
account.showHistory();
console.log("số tiền sau khi trừ");
account.withdraw(30300);
account.showHistory();
//# sourceMappingURL=HN_PTIT_CNTT2_IT104_SESSION7_Bai07.js.map