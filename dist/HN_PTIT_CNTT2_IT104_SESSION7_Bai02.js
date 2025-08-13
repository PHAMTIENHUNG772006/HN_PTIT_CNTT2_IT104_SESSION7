"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    speedUp() {
        this.speed += 15;
    }
    slowDown() {
        if (this.speed <= 0) {
            this.speed = 0;
        }
        this.speed -= 15;
    }
    showSpeed() {
        console.log(`ID : ${this.id} Name: ${this.name}`);
        console.log(` Tốc độ hiện tại : ${this.speed}`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    printInfo() {
        console.log(`ID : ${this.id} Name: ${this.name} ,Tốc độ hiện tại : ${this.speed}`);
        console.log(this.gear);
    }
}
let bicyle = new Bicycle("Xe dap điên", 15, 1, 150);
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
//# sourceMappingURL=HN_PTIT_CNTT2_IT104_SESSION7_Bai02.js.map