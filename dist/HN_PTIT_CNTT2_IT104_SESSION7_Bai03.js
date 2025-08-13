"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(this.name);
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log("Gâu Gâu");
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log("Mều Mêu");
    }
}
let hoàn = new Dog("chuppy");
hoàn.printName();
hoàn.makeNoise();
let loi = new Dog("chị Phến");
loi.printName();
loi.makeNoise();
//# sourceMappingURL=HN_PTIT_CNTT2_IT104_SESSION7_Bai03.js.map