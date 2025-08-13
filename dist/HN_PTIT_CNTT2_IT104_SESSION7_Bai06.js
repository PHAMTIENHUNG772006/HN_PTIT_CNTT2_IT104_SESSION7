"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    constructor(id, userName, password, isLogin, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    getPassword() {
        return this.password;
    }
    login() {
        this.isLogin = false;
    }
    logout() {
        if (this.isLogin === true) {
            console.log("Đăng xuất thành công");
            this.isLogin = false;
        }
    }
}
class userAcc extends Account {
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login() {
        if (this.status === "active") {
            this.isLogin = true;
            console.log("Đăng nhập thành công");
        }
        else if (this.status === "banned") {
            console.log("Tài Khoan đã bị khoá ");
        }
    }
}
class adminAcc extends Account {
    constructor(id, userName, password, isLogin, role) {
        super(id, userName, password, isLogin, role);
        this.userAray = [];
    }
    addUser(user) {
        this.userAray.push(user);
    }
    banUser(id) {
        let findUser = this.userAray.find(element => element.id === id);
        if (findUser) {
            findUser.status = "banned";
            console.log("đã ban tài khoản");
        }
    }
}
let user = new userAcc(1, "hung", "hung123@", false, "Giám Đốc", "active");
let user1 = new userAcc(2, "hue", "hue123@", false, "Chủ Tịch", "active");
let user2 = new userAcc(3, "Hoàn", "hoan123@", false, "nhân viên quèn", "active");
let admin = new adminAcc(0, "Quang", "quang123@", true, "admin");
admin.addUser(user);
admin.addUser(user1);
admin.addUser(user2);
admin.banUser(5);
//# sourceMappingURL=HN_PTIT_CNTT2_IT104_SESSION7_Bai06.js.map