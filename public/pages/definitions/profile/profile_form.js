import dropdown from "../../../global/js/nav/create_post/dropdown.js";
import changeName from "./change_name.js";
import changeAvatar from "./change_avatar.js";
import changeBackground from "./change_background.js";

const change_profile_btn = document.getElementById("change-profile-btn");
change_profile_btn.addEventListener("click", (e) => {
  e.preventDefault();

  const create_community_template = document.getElementById(
    "change-profile-template"
  );

  if (!create_community_template) return;

  const open_profile_form = create_community_template.content.cloneNode(true);
  const main_container = document.querySelector("main") || document.body;

  main_container.appendChild(open_profile_form);

  const background = document.createElement("div");
  background.classList.add("close-popup");
  main_container.appendChild(background);

  const active_form = main_container.querySelector("#change-profile-form");
  const active_background = main_container.querySelector(".close-popup");

  dropdown(active_form);
  changeName();
  changeAvatar();
  changeBackground();

  active_form
    .querySelector("#close-profile-form")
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
});
