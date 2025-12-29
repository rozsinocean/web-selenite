import getCookie from "../../../global/js/utils/read_cookie.js";
import getQueryParam from "../../../global/js/utils/query_parameters.js";
import { warning_err } from "../../../global/js/warnings.js";
import post_template from "../../../global/js/posts/post_template.js";

const view_all = document.getElementById("view-all");
const post_container = document.querySelector(".post-container");

const page_is_profile = getQueryParam("page");
const id_user = getQueryParam("id");

async function getAll() {
  const token = getCookie("authToken");

  try {
    const response = await fetch(
      `${URL}?endpoint=posts_author&id=${id_user}&method=GET`,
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
    post_template(posts, post_container);
  } catch (err) {
    console.error("Error loading posts:", err);
    warning_err(TRANSLATION.warnings.profile.user_posts);
  }
}

view_all.addEventListener("click", async (e) => {
  e.preventDefault();

  if (page_is_profile == "profile") {
    getAll();
  }
});

if (page_is_profile == "profile") {
  getAll();
}
