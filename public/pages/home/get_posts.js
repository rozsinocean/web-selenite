import { state, setState } from "../../global/js/state.js";
import { warning_err } from "../../global/js/warnings.js";
import getCookie from "./../../global/js/utils/read_cookie.js";

const view_all = document.getElementById("view-all");
const post_container = document.querySelector(".post-container");

async function getAll() {
  const token = getCookie("authToken");
  const theme = getCookie("theme");

  try {
    const response = await fetch(`${URL}?endpoint=posts&method=GET`, {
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
      const template_post = document.querySelector(".post.hidden");
      const new_post = template_post.cloneNode(true);
      new_post.classList.remove("hidden");
      new_post.id = post.post_id;

      const avatar = new_post.querySelector(".small-avatar");
      if (post.community_id) {
        new_post.querySelector(
          ".info"
        ).href = `${BASE_URL}?page=community&id=${post.community_id}`;
        if (post.avatar) {
          avatar.src = `data:${post.avatar_mime};base64,${post.avatar}`;
        }
      } else {
        new_post.querySelector(
          ".info"
        ).href = `${BASE_URL}?page=profile&id=${post.author_id}`;
        if (post.avatar) {
          avatar.src = `data:${post.avatar_mime};base64,${post.avatar}`;
        }
      }

      new_post.querySelector(".name").textContent = post.name || "ERROR";

      new_post.querySelector(".text").textContent = post.text || "";

      const img = new_post.querySelector(".img-content");
      if (post.image) {
        img.src = `data:${post.mime};base64,${post.image}`;
      } else {
        img.remove();
      }

      new_post.querySelector(".likes-count").textContent = post.likes || 0;
      const like = new_post.querySelector(".like-btn");
      if (post.is_liked) {
        like.classList.add("liked");
      }

      new_post.querySelector(".comments-count").textContent =
        post.comments || 0;

      post_container.appendChild(new_post);
      post_container.innerHTML += `<div class="hr"></div>`;
    });

    post_container.innerHTML += `
      <div class="align-center">
        <p>There's no more here</p>
      </div>
    `;
  } catch (err) {
    console.error("Error loading posts:", err);
    warning_err(TRANSLATION.warnings.home.get_posts);
  }
}

view_all.addEventListener("click", async (e) => {
  e.preventDefault();

  if (state.home_current_page !== "view_all") {
    setState({ home_current_page: "view_all" });
    getAll();
  }
});

if (state.home_current_page == "view_all") {
  getAll();
}
