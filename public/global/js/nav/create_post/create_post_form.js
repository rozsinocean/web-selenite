import submitPost from "./create_post_submit.js";
import dropdown from "./dropdown.js";

const add_post_btn = document.getElementById("add-post-btn");
if (add_post_btn) {
  add_post_btn.addEventListener("click", (e) => {
    e.preventDefault();

    const create_post_template = document.getElementById(
      "create-post-template"
    );

    if (!create_post_template) return;

    const open_post_form = create_post_template.content.cloneNode(true);
    const main_container = document.querySelector("main") || document.body;

    main_container.appendChild(open_post_form);

    const background = document.createElement("div");
    background.classList.add("close-popup");
    main_container.appendChild(background);

    const active_form = main_container.querySelector("#create-post-form");
    if (!active_form) console.log("Not found");

    dropdown(active_form);
    const active_background = main_container.querySelector(".close-popup");

    active_form
      .querySelector("#close-post-form")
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

    submitPost();
  });
}
