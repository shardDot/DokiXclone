import { posts } from "./src/data.js";
console.log(posts);

const postsEl = document.querySelector(".posts");
console.log(postsEl);

document.addEventListener("click", function (e) {
  if (e.target.dataset.like) {
    handleLikeClick(e.target.dataset.like);
  } else if (e.target.dataset.retweet) {
    handleRetweetClick(e.target.dataset.retweet);
  }
});

function handleLikeClick(postId) {
  const targetPostObj = posts.find(function (post) {
    if (post.uuid === postId) {
      return post;
    }
  });

  if (!targetPostObj.isLiked) {
    targetPostObj.likes++;
  } else {
    targetPostObj.likes--;
  }
  targetPostObj.isLiked = !targetPostObj.isLiked;
  render();
}

function handleRetweetClick(postId) {
  const targetPostObj = posts.find(function (post) {
    if (post.uuid === postId) {
      return post;
    }
  });

  if (!targetPostObj.isRetweeted) {
    targetPostObj.retweets++;
  } else {
    targetPostObj.retweets--;
  }
  targetPostObj.isRetweeted = !targetPostObj.isRetweeted;

  render();
}

function render() {
  let postsHtml = "";

  posts.forEach(function (post) {
    let likedClasses = "fa-regular";
    let retweetClass = "";
    if (post.isLiked) {
      likedClasses = "fa-solid liked";
    }

    if (post.isRetweeted) {
      retweetClass = "retweeted";
    }

    postsHtml += `
    <div class="post">
      <img
        id="handler-pfp"
        src="${post.profilePic}"
        alt=""
      />
    
      <div class="post-info">
        <div class="top-info">
          <p>
            <strong>${post.handle}</strong> ·
            <span id="timeAgo">${post.timeAgo}</span>
          </p>
        </div>
        <p id="post-text">
          ${post.tweetText}
        </p>
    
        <div class="interact-section">
          <span class="post-details">
            <i class="fa-sharp fa-regular fa-comment" data-reply"${post.uuid}"></i>
            ${post.replies}
          </span>
    
          <span class="post-details">
            <i class="fa-sharp fa-heart ${likedClasses}" data-like="${post.uuid}"></i> ${post.likes}
          </span>
    
          <span class="post-details">
            <i class="fa-sharp fa-solid fa-retweet ${retweetClass}" data-retweet="${post.uuid}"></i>
            ${post.retweets}
          </span>
        </div>
      </div>
    </div>
    `;
  });

  postsEl.innerHTML = postsHtml;
}

render();
