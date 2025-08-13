class Vehicle{
    protected name:string;
    protected speed:number;
    protected id:number;
    constructor(name:string,speed:number,id:number){
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    speedUp():void{
       this.speed += 15;
    }
    slowDown():void{
        if(this.speed <= 0){
            this.speed = 0;
        }
        this.speed -= 15;
    }
    showSpeed():void{
        console.log(`ID : ${this.id} Name: ${this.name}`);
        console.log(` Tốc độ hiện tại : ${this.speed}`);
        
    }
}

class Bicycle  extends Vehicle {
    private gear:number;
     constructor(name:string,speed:number,id:number,gear:number){
        super(name,speed,id);
        this.gear = gear;
    }

    printInfo():void{
        console.log(`ID : ${this.id} Name: ${this.name} ,Tốc độ hiện tại : ${this.speed}`);
        console.log(this.gear);
    }

}

let bicyle = new Bicycle("Xe dap điên",15,1,150);
console.log("thông tin xe hiện tại :");
bicyle.showSpeed();

bicyle.speedUp();
console.log("thông tin xe hiện tại sau khi tăng tốc :");
bicyle.showSpeed();

bicyle.slowDown();
console.log("thông tin xe hiện tại sau khi giảm tốc :");
bicyle.showSpeed();

console.log("Thông tin của Phương tiện");


bicyle.printInfo();