function createPostCard(message) {
  const post = document.createElement("article");
  post.className = "post-card";

  const user = document.createElement("div");
  user.className = "post-user";
  user.textContent = "Anonymous User";

  const text = document.createElement("p");
  text.className = "post-text";
  text.textContent = message;

  const actions = document.createElement("div");
  actions.className = "post-actions";

  const like = document.createElement("button");
  like.className = "action-btn";
  like.innerHTML = "♡ <span>Like</span>";
  like.onclick = () => toggleLike(like);

  const comment = document.createElement("button");
  comment.className = "action-btn";
  comment.textContent = "◯ Comment";
  comment.onclick = () => showComment(comment);

  const commentBox = document.createElement("div");
  commentBox.className = "comment-box";

  actions.append(like, comment);
  post.append(user, text, actions, commentBox);

  return post;
}

function addPost() {
  const input = document.getElementById("whisperInput");
  const message = input.value.trim();

  if (!message) {
    alert("Please write something first!");
    return;
  }

  const posts = JSON.parse(localStorage.getItem("whispers") || "[]");

  posts.unshift(message);
  localStorage.setItem("whispers", JSON.stringify(posts));

  const feed = document.getElementById("postFeed");
  feed.prepend(createPostCard(message));

  input.value = "";
}

function loadSavedPosts() {
  const feed = document.getElementById("postFeed");

  if (!feed) return;

  const posts = JSON.parse(localStorage.getItem("whispers") || "[]");

  posts.forEach((message) => {
    feed.prepend(createPostCard(message));
  });
}

function toggleLike(button) {
  button.classList.toggle("liked");

  const liked = button.classList.contains("liked");

  button.innerHTML = liked ? "♥ <span>Liked</span>" : "♡ <span>Like</span>";
}

function showComment(button) {
  const box = button.closest(".post-card").querySelector(".comment-box");

  if (box.innerHTML !== "") return;

  const area = document.createElement("div");
  area.className = "comment-area";

  const input = document.createElement("input");
  input.placeholder = "Write a comment...";

  const send = document.createElement("button");
  send.className = "primary-btn";
  send.textContent = "Send";

  const list = document.createElement("div");
  list.className = "comment-list";

  send.onclick = function () {
    if (!input.value.trim()) return;

    const comment = document.createElement("p");
    comment.textContent = input.value.trim();

    list.appendChild(comment);
    input.value = "";
  };

  area.append(input, send);
  box.append(area, list);
}

loadSavedPosts();
function loadExplorePosts() {
  const feed = document.getElementById("exploreFeed");

  if (!feed) return;

  feed.innerHTML = "";

  const posts = JSON.parse(localStorage.getItem("whispers") || "[]");

  if (posts.length === 0) {
    feed.textContent = "No whispers yet. Be the first to post!";
    return;
  }

  posts.forEach((message) => {
    feed.appendChild(createPostCard(message));
  });
}
function loadExplorePosts() {
  const feed = document.getElementById("exploreFeed");

  if (!feed) return;

  feed.innerHTML = "";

  const posts = JSON.parse(localStorage.getItem("whispers") || "[]");

  if (posts.length === 0) {
    feed.textContent = "No whispers yet. Be the first to post!";
    return;
  }

  posts.forEach((message) => {
    feed.appendChild(createPostCard(message));
  });
}
