"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Posts {
    constructor(content, userId, id) {
        this.likes = [];
        this.comments = [];
        this.content = content;
        this.userId = userId;
        this.id = id;
    }
    addLike(userId) {
        this.likes.push(userId);
    }
    addComment(comment) {
        this.comments.push(comment);
    }
}
class Comment {
    constructor(id, uerId, content) {
        this.replies = [];
        this.id = id;
        this.userId = uerId;
        this.content = content;
    }
    addReply(reply) {
        this.replies.push(reply);
    }
}
class User {
    constructor(id) {
        this.posts = [];
        this.followers = [];
        this.id = id;
    }
    createPost(content) {
        this.posts.push(content);
    }
    comment(postId, commentContent, targetUser) {
        let findPost = targetUser.posts.find(element => element.id === postId);
        if (findPost) {
            let newComment = new Comment(`cmt-${Date.now()}`, this.id, commentContent);
            findPost.addComment(newComment);
        }
    }
    follow(user) {
        if (!this.followers.some(u => u.id === user.id)) {
            this.followers.push(user);
        }
    }
    likePost(postId, targetUser) {
        let post = targetUser.posts.find(element => element.id === postId);
        if (post) {
            post.addLike(this);
        }
    }
    viewFeed() {
        if (!this.followers)
            return;
        this.followers.forEach((user) => {
            user.posts.forEach(post => {
                console.log(` User : ${user.id} đăng : ${post.content} | Likes: ${post.likes.length}  | Comments: ${post.comments.length}`);
            });
        });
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
//# sourceMappingURL=HN_PTIT_CNTT2_IT104_SESSION7_Bai09.js.map