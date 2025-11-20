import getCookie from "../../global/js/utils/read_cookie.js";
import { state } from "./../../global/js/state.js";

const view_all = document.getElementById("view-all");
const post_container = document.querySelector(".post-container");

async function getAll() {
  const token = getCookie("authToken");
  const theme = getCookie("theme");

  const path = window.location.pathname;
  const segments = path.split("/").filter(Boolean);
  const id = segments[segments.length - 1];

  try {
    const response = await fetch(
      `http://localhost/api-selenite/posts/author/${id}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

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
        <div class="post flex-v" id=${post.post_id}>
            <div class="info">
              ${
                hasAvatar
                  ? `<img src="data:image/png;base64,${post.author_avatar}" alt="Post image" class="small-avatar">`
                  : `<img src="${BASE_URL}/public/global/img/avatar.svg" alt="Post image" class="small-avatar">`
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
                <a class="flex-h ${post.is_liked ? "liked" : ""}" id="like-btn">
                    <img src="${BASE_URL}/public/global/img/${
        theme == "dark" ? "light" : "dark"
      }/heart.png" alt="Like icon">
                    <div>${post.likes ? post.likes : 0}</div>
                </a>
                <a class="flex-h" id="comment-btn">
                    <img src="${BASE_URL}/public/global/img/${
        theme == "dark" ? "light" : "dark"
      }/comment.png" alt="Comment icon">
                    <div>${post.comment ? post.comment : 0}</div>
                </a>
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

  if (state.profile_current_page !== "view_all") {
    state.profile_current_page = "view_all";
    getAll();
  }
});

if (state.profile_current_page == "view_all") {
  getAll();
}
