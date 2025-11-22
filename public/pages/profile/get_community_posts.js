import getCookie from "../../global/js/utils/read_cookie.js";
import { state, setState } from "../../global/js/state.js";
import { urlSegmentFromEnd } from "../../global/js/utils/url_segment.js";

const view_all = document.getElementById("view-all");
const post_container = document.querySelector(".post-container");

const page_is_community = urlSegmentFromEnd(2);
const id_community = urlSegmentFromEnd(1);

async function getAll() {
  const token = getCookie("authToken");
  const theme = getCookie("theme");

  try {
    const response = await fetch(
      `http://localhost/api-selenite/posts/community/${id_community}`,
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
      const hasAvatar = post.author_avatar && post.author_avatar.trim() !== "";
      const hasCommunity = post.community_id && post.community_id.trim() !== "";

      const postHTML = `
        <div class="post flex-v" id=${post.post_id}>
          ${
            hasCommunity
              ? `<a href="${BASE_URL}/profile/${
                  post.community_id
                }" class="info">
                ${
                  hasAvatar
                    ? `<img src="data:${post.community_mime};base64,${post.community_avatar}" alt="Community avatar" class="small-avatar">`
                    : `<img src="${BASE_URL}./public/global/img/avatar.svg" alt="Community avatar" class="small-avatar">`
                }
                <h3>${post.name || "Unknown"}</h3>
              </a>`
              : `<a href="${BASE_URL}/profile/${post.author_id}" class="info">
                ${
                  hasAvatar
                    ? `<img src="data:${post.avatar_mime};base64,${post.author_avatar}" alt="User avatar" class="small-avatar">`
                    : `<img src="${BASE_URL}/public/global/img/avatar.svg" alt="User avatar" class="small-avatar">`
                }
                <h3>${post.name || "Unknown"}</h3>
              </a>`
          }
          ${hasText ? `<div>${post.text}</div>` : ""}
          ${
            hasImage
              ? `<img src="data:${post.mime};base64,${post.image}" alt="Post image" class="img-content">`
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
                  <div>${post.comments ? post.comments : 0}</div>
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

  if (
    state.profile_current_page !== "view_all" &&
    page_is_community == "community"
  ) {
    console.log("inside community posts");
    setState({ profile_current_page: "view_all" });
    getAll();
  }
});

if (
  state.profile_current_page == "view_all" &&
  page_is_community == "community"
) {
  getAll();
}
