import { getComments } from "./comment/get_comments.js";
import "./comment/create_comment.js";

document.addEventListener("click", (e) => {
  const post = e.target.closest(".post");
  const post_visualizer = document.querySelector(".post-visualizer");

  if (post) {
    // specific outside click
    if (post_visualizer && !post_visualizer.classList.contains("hidden")) {
      post_visualizer.classList.add("hidden");
      return;
    }

    if (!e.target.closest("a")) {
      const infoPost = post_visualizer.querySelector("#info-post");
      if (infoPost) {
        infoPost.innerHTML = post.innerHTML;
      }

      post_visualizer.id = post.id;
      post_visualizer.classList.remove("hidden");

      getComments(post.id);
    }
  }
});
