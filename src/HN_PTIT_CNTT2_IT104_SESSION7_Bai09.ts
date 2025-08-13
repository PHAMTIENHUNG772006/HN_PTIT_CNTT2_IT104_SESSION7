class Posts{
    public id:string;
    public content:string;
    public likes:User[]= [];
    public comments:Comment[]= [];
    public userId:string;
    constructor(content:string,userId:string,id:string){
        this.content = content;
        this.userId = userId;
        this.id = id;
    }
    addLike(userId:User):void{
        this.likes.push(userId);
    }
    addComment(comment:Comment):void{
        this.comments.push(comment);
    }
}


class Comment {
    public id:string;
    public userId:string;
    public content:string;
    public replies:Comment[] = [];
    constructor(id:string,uerId:string,content:string){
        this.id = id;
        this.userId = uerId;
        this.content = content;
    }
    addReply(reply:Comment):void{
        this.replies.push(reply);
    }
}

  
class User {
    public id:string;
    public posts : Posts[] = [];
    public followers : User[]= [];
    constructor(id:string){
        this.id = id;
    }
    createPost(content:Posts):void{
        this.posts.push(content);
    }
    comment(postId:string, commentContent:string,targetUser:User):void{
     let findPost = targetUser.posts.find(element => element.id === postId);

        if (findPost) {
            let newComment = new Comment(`cmt-${Date.now()}`, this.id, commentContent);
            findPost.addComment(newComment)
        }
    }

    follow(user: User): void {
        if (!this.followers.some(u => u.id === user.id)) {
            this.followers.push(user);
        }
    }

    likePost(postId: string, targetUser: User): void {
        let post = targetUser.posts.find(element => element.id === postId);
        if (post) {
            post.addLike(this);
        }
    }
    viewFeed():void{
        if(!this.followers) return;
        this.followers.forEach((user) =>{
            user.posts.forEach(post =>{
                console.log(` User : ${user.id} đăng : ${post.content} | Likes: ${post.likes.length}  | Comments: ${post.comments.length}`);
                
            })
        })
    }
}



// Tạo user
let user1 = new User("u1");
let user2 = new User("u2");
let user3 = new User("u3");

// User1 tạo bài post
let post1 = new Posts("Xin chào mọi người!", user1.id, "p1");
user1.createPost(post1);

// User2 và User3 follow user1
user2.follow(user1);
user3.follow(user1);

// User2 like post1 của user1
user2.likePost("p1", user1);
user3.likePost("p1", user2);

// User3 comment vào post1
user3.comment("p1", "Bài viết hay quá!", user1);
user3.comment("p1", "Nghe mà cảm động!", user1);

// User2 xem feed
console.log("Feed của User2:");
user2.viewFeed();

// User3 xem feed
console.log("Feed của User3:");
user3.viewFeed();
