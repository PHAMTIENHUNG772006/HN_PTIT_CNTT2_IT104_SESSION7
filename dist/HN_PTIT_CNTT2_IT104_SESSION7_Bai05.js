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
let user = new userAcc(1, "hung", "hung123@", false, "Giám Đốc", "active");
user.login();
user.logout();
//# sourceMappingURL=HN_PTIT_CNTT2_IT104_SESSION7_Bai05.js.map