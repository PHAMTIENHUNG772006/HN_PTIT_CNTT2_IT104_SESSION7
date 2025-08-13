class Person {
    name:string;
    constructor(name:string){
        this.name = name;
    }
    displayInfo():void{
        console.log("Name :" + this.name);
    }
}

class Student extends Person {
    id:string;
    constructor(name:string,id:string){
        super(name);
        this.id = id;
    }
    displayInfo():void{
        console.log(`ID : ${this.id}, Name: ${this.name}`);
    }
}

class Teacher extends Person {
    subject:string;
    constructor(name:string,subject:string){
        super(name);
        this.subject = subject;
    }
    displayInfo():void{
        console.log(`Name: ${this.name} , Subject ${this.subject}`);
    }
}

let student = new Student("B24TSCN346","hung");
let teacher = new Student("Phạm Tiến Hưng","Imfomation Technology");

student.displayInfo();
teacher.displayInfo();