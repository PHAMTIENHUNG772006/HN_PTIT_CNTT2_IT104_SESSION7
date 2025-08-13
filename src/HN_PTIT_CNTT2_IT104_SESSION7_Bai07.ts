class History {
    newBalence:number;
    oldBalence: number;
    constructor(newBalence:number,oldBalence:number){
        this.newBalence = newBalence;
        this.oldBalence = oldBalence
    }
}


class Account {
    public accountNumber: number;
    protected balance:number;
    protected history: History[] = [];
    protected status:string;
    constructor(accountNumber: number,balance:number,history:History[],status:string){
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = history;
        this.status = status;
    }
    deposit(money:number):void{
        let nowBalence  = this.balance;
       this.balance += money;
       this.history.push(new History(this.balance,nowBalence))
    }
    withdraw(moneyDrawn:number):void{
        let nowBalence  = this.balance;
        this.balance -= moneyDrawn;
        this.history.push(new History(this.balance,nowBalence))
    }

    showHistory():void{
        this.history.forEach(element => {
            console.log(` Tiền hiện tại ${element.oldBalence}, Số tiền sau khi giao dịnh : ${element.newBalence}`);
        })
    }
        
}

class SavingAccont extends Account {
    withdraw(moneyDrawn: number): void {
        if(this.balance <= 0 || this.balance < moneyDrawn){
            console.log("Số tiền trong tài khoản không đủ");
        }else{
            super.withdraw(moneyDrawn);
        }
    }
}



let account = new SavingAccont(1,30000,[],"active");
console.log("số tiền ban đầu");
account.showHistory();

console.log("số tiền sau khi thêm");
account.deposit(300);
account.showHistory();

console.log("số tiền sau khi trừ");
account.withdraw(30300);
account.showHistory();