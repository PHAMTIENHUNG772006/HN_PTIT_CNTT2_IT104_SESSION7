"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    constructor(name) {
        this.name = name;
    }
    displayInfo() {
        console.log("Name :" + this.name);
    }
}
class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(`ID : ${this.id}, Name: ${this.name}`);
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Name: ${this.name} , Subject ${this.subject}`);
    }
}
let student = new Student("B24TSCN346", "hung");
let teacher = new Student("Phạm Tiến Hưng", "Imfomation Technology");
student.displayInfo();
teacher.displayInfo();
//# sourceMappingURL=HN_PTIT_CNTT2_IT104_SESSION7_Bai04.js.map