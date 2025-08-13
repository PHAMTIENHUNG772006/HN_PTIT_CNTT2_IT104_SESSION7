"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    getPhone() {
        return this.phone;
    }
    printInfo() {
        console.log(` Name : ${this.name}, Company: ${this.company}, Phone: ${this.phone}`);
    }
}
class Manager extends Employee {
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo() {
        console.log(` Name : ${this.name}, Company: ${this.company}, Phone: ${this.getPhone()} , TeamSize: ${this.teamSize}`);
    }
}
let manager = new Manager("hung", "Rikkei", "0987654321", 3);
manager.printInfo();
//# sourceMappingURL=HN_PTIT_CNTT2_IT104_SESSION7_Bai01.js.map