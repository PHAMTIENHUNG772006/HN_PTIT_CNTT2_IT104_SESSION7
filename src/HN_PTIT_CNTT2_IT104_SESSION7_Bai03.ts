abstract class Animal {
    name:string;
    constructor(name:string){
        this.name = name;
    } 

    abstract makeNoise():void;
    printName():void{
        console.log(this.name);
    }
}

class Dog extends Animal{
    makeNoise():void{
        console.log("Gâu Gâu");  
    }
}

class Cat extends Animal{
    makeNoise():void{
        console.log("Mều Mêu");  
    }
}

let hoàn = new Dog("chuppy");

hoàn.printName();
hoàn.makeNoise();

let loi = new Dog("chị Phến");

loi.printName();
loi.makeNoise();