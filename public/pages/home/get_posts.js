import getCookie from "./../../global/js/utils/read_cookie.js";

const view_all = document.getElementById("view-all");
const post_container = document.querySelector(".post-container");

let current_page = "view_all";

async function getAll() {
  const token = getCookie("authToken");
  const theme = getCookie("theme");

  try {
    const response = await fetch("http://localhost/api-selenite/posts", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const posts = await response.json();

    if (!response.ok) {
      throw new Error(posts.error || "Failed to fetch posts");
    }

    post_container.innerHTML = "";

    posts.forEach((post) => {
      const hasText = post.text && post.text.trim() !== "";
      const hasImage = post.image && post.image.trim() !== "";
      const hasAvatar = post.author_avatar && post.image.trim() !== "";

      const postHTML = `
        <div class="post flex-v">
            <div class="info">
              ${
                hasAvatar
                  ? `<img src="data:image/png;base64,${post.author_avatar}" alt="Post image" class="small-avatar">`
                  : `<img src="./public/global/img/avatar.svg" alt="Post image" class="small-avatar">`
              }
              <h3>${post.author_name || "Unknown"}</h3>
            </div>
            ${hasText ? `<div>${post.text}</div>` : ""}
            ${
              hasImage
                ? `<img src="data:image/png;base64,${post.image}" alt="Post image" class="img-content">`
                : ""
            }
            <div class="flex-h">
                <div class="flex-h">
                    <img src="./public/global/img/${
                      theme == "dark" ? "light" : "dark"
                    }/heart.png" alt="Like icon">
                    <div class="${post.is_liked ? "liked" : ""}">${
        post.likes ? post.like : 0
      }</div>
                </div>
                <div class="flex-h">
                    <img src="./public/global/img/${
                      theme == "dark" ? "light" : "dark"
                    }/comment.png" alt="Comment icon">
                    <div>${post.comment ? post.comment : 0}</div>
                </div>
            </div>
        </div>
        <div class="hr"></div>
      `;

      post_container.innerHTML += postHTML;
    });

    post_container.innerHTML += `
          <div class="align-center">
            <p>There's no more here</p>
          </div>
        `;
  } catch (err) {
    console.error("Error loading posts:", err);
    post_container.innerHTML = `<p class="align-center">Failed to load posts.</p>`;
  }
}

view_all.addEventListener("click", async (e) => {
  e.preventDefault();

  if (current_page !== "view_all") {
    current_page = "view_all";
    getAll();
  }
});

getAll();
