import getCookie from "../../global/js/utils/read_cookie.js";
import { state } from "./../../global/js/state.js";

const view_communities = document.getElementById("view-communities");
const post_container = document.querySelector(".post-container");

async function getCommunities() {
  const token = getCookie("authToken");

  const path = window.location.pathname;
  const segments = path.split("/").filter(Boolean);
  const id = segments[segments.length - 1];

  try {
    const response = await fetch(
      `http://localhost/api-selenite/communities/user/${id}`,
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
      const hasAvatar = post.author_avatar && post.image.trim() !== "";

      const postHTML = `
        <div class="post flex-v" id=${post.post_id}>
            <div class="info">
              ${
                hasAvatar
                  ? `<img src="data:image/png;base64,${post.author_avatar}" alt="Post image" class="small-avatar">`
                  : `<img src="${BASE_URL}/public/global/img/avatar.svg" alt="Post image" class="small-avatar">`
              }
              <h3>${post.name || "Unknown"}</h3>
            </div>
            ${hasText ? `<div>${post.category}</div>` : ""}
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

view_communities.addEventListener("click", async (e) => {
  e.preventDefault();

  if (state.profile_current_page !== "view_communities") {
    state.profile_current_page = "view_communities";
    getCommunities();
  }
});

if (state.profile_current_page == "view_communities") {
  getCommunities();
}
