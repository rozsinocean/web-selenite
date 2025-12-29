import post_template from "../../global/js/posts/post_template.js";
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
    post_template(posts, post_container);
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
