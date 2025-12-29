import submitCommunity from "./create_community.js";

export default function getCommunitiesLoaded() {
  const add_community_btn = document.getElementById("add-community-btn");
  add_community_btn.addEventListener("click", (e) => {
    e.preventDefault();

    const create_community_template = document.getElementById(
      "create-community-template"
    );

    if (!create_community_template) return;

    const open_community_form =
      create_community_template.content.cloneNode(true);
    const main_container = document.querySelector("main") || document.body;

    main_container.appendChild(open_community_form);

    const background = document.createElement("div");
    background.classList.add("close-popup");
    main_container.appendChild(background);

    const active_form = main_container.querySelector("#create-community-form");
    const active_background = main_container.querySelector(".close-popup");

    active_form
      .querySelector("#close-community-form")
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

    submitCommunity();
  });
}
