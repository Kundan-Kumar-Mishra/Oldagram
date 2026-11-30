
const main = document.querySelector("main");

const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
    {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

let htmlElement = "";
for (let i = 0; i < posts.length; i++) {
     const {avatar, name, location, post, likes, username, comment} = posts[i];
     htmlElement += `<section>
                <div class="other-user-info">
                    <img class="user-avatar" src=${avatar} alt="Avatar of Vincent van Goghm">
                    <p class="user-full-name">${name}</p>
                    <p class="user-location">${location}</p>
                </div>
                <img class="post" src=${post} alt="post of vangogh">
                <div class="icons">
                    <img class="icon like-btn" src="images/icon-heart.png" alt="heart-icon">
                    <img class="icon" src="images/icon-comment.png" alt="comment-icon">
                    <img class="icon" src="images/icon-dm.png" alt="dm-icon">
                </div>
                <p class="likes-count">
                   <span class="likes-num">${likes}</span> likes
                </p>
                <p class="comment"><span>${username}</span>,  ${comment}</p>

            </section>`;

    

}

main.innerHTML = htmlElement;

const likeBtns = document.querySelectorAll(".like-btn");

likeBtns.forEach(function(btn) {

    btn.addEventListener("click", (e) => {
        let filledHeartSrc = "images/filled_heart.png";

        if(btn.src.includes(filledHeartSrc)){
            btn.src = "images/icon-heart.png";
        } else{
            btn.src = filledHeartSrc;
        }

    })
    
})