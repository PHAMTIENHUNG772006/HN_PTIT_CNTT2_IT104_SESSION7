class Employee{
    public name: string;
    protected company:string;
    private phone:string;
    constructor(name:string,company:string,phone:string){
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    getPhone():string{
        return this.phone;
    }

    printInfo():void{
        console.log(` Name : ${this.name}, Company: ${this.company}, Phone: ${this.phone}`);
        
    }
}

class Manager extends Employee{
    teamSize:number;
    constructor(name:string,company:string,phone:string,teamSize:number){
        super(name,company,phone)
        this.teamSize = teamSize;
    }
    printInfo():void{
        console.log(` Name : ${this.name}, Company: ${this.company}, Phone: ${this.getPhone()} , TeamSize: ${this.teamSize}`);
    }
}


let manager = new Manager("hung", "Rikkei", "0987654321",3);
manager.printInfo();