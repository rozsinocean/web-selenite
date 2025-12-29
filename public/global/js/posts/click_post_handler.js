import { getComments } from "./comment/get_comments.js";
import "./comment/create_comment.js";
import submitComment from "./comment/create_comment.js";

document.addEventListener("click", (e) => {
  const post = e.target.closest(".post");
  const post_body = e.target.closest("#post-body");

  if (post_body) {
    e.preventDefault();

    const post_visualizer_template = document.getElementById(
      "post-visualizer-template"
    );

    if (!post_visualizer_template) return;

    const open_post_visualizer_form =
      post_visualizer_template.content.cloneNode(true);
    const main_container = document.querySelector("main") || document.body;

    // Put information inside
    open_post_visualizer_form.querySelector(".post-visualizer").id = post.id;

    const post_info = open_post_visualizer_form.querySelector("#info-post");
    post_info.innerHTML = post.innerHTML;

    const close_btn = document.createElement("button");
    close_btn.id = "close-post-visualizer-form";
    close_btn.textContent = "X";

    post_info.querySelector(".post-header").appendChild(close_btn);

    main_container.appendChild(open_post_visualizer_form);

    // Background
    const background = document.createElement("div");
    background.classList.add("close-popup");
    main_container.appendChild(background);

    // Removes
    const active_form = main_container.querySelector(".post-visualizer");
    const active_background = main_container.querySelector(".close-popup");

    active_form
      .querySelector("#close-post-visualizer-form")
      .addEventListener("click", () => {
        e.preventDefault();
        active_form.remove();
        active_background.remove();
      });

    active_background.addEventListener("click", () => {
      e.preventDefault();
      active_form.remove();
      active_background.remove();
    });

    getComments(post.id);
    submitComment();
  }
});
