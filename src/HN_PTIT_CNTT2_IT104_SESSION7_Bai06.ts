class Account {
    public id:number;
    public userName:string;
    private password:string;
    public isLogin:boolean;
    public role:string;

    constructor(id:number,userName:string,password:string,isLogin:boolean,role:string){
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    getPassword():string{
        return this.password;
    }

    login(): void{
        this.isLogin = false;
    }
    logout():void{
        if(this.isLogin === true){
            console.log("Đăng xuất thành công");
            this.isLogin = false;
        }
    }
}

class userAcc extends Account{
    status:string;
    constructor(id:number,userName:string,password:string,isLogin:boolean,role:string,status:string){
        super(id,userName,password,isLogin,role);
        this.status = status;
    }
    login(): void{
        if(this.status === "active"){
            this.isLogin = true;
            console.log("Đăng nhập thành công");
            
        }else if(this.status === "banned"){
           console.log("Tài Khoan đã bị khoá ");
        }
    }
}


class adminAcc extends Account{
    userAray: userAcc[] = [];
    constructor(id:number,userName:string,password:string,isLogin:boolean,role:string){
        super(id,userName,password,isLogin,role);
    }

    addUser(user:userAcc):void{
        this.userAray.push(user);
    }

    banUser(id:number):void{
        let findUser  = this.userAray.find(element => element.id === id);

        if(findUser){
            findUser.status = "banned";
            console.log("đã ban tài khoản");
        }
    }
}

let user = new userAcc(1,"hung","hung123@",false,"Giám Đốc","active");
let user1 = new userAcc(2,"hue","hue123@",false,"Chủ Tịch","active");
let user2 = new userAcc(3,"Hoàn","hoan123@",false,"nhân viên quèn","active");

let admin = new adminAcc(0,"Quang","quang123@",true,"admin" );
admin.addUser(user);
admin.addUser(user1);
admin.addUser(user2);

admin.banUser(5);



