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
            console.log(`Số tiền sau khi giao dịnh gần nhất : ${element.newBalence}`);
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

class CheckingAccount  extends Account{
    overdraftLimit:number;
    constructor(accountNumber: number,balance:number,history:History[],status:string,overdraftLimit:number){
        super(accountNumber,balance,history,status)
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(moneyDrawn: number): void {
        let available = this.balance + this.overdraftLimit;
        if (this instanceof CheckingAccount) {
            if(moneyDrawn <= available){
                super.withdraw(moneyDrawn);
                console.log("Số tiền vừa rút " + moneyDrawn);
                if (this.balance < 0) {
                    console.log("Số tiền bạn nợ trong tài khoản " + this.balance);
                }
            }else 
                console.log("Số tiền vượt quá giới hạn");
        }
    }
}



let account = new CheckingAccount(1,30000,[],"active",30000);

console.log("số tiền ban đầu và sau khi thêm");
account.deposit(300);
account.showHistory();

console.log("số tiền sau khi trừ");
account.withdraw(58800);
