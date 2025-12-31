import { state } from "../../state.js";
import getCookie from "../../utils/read_cookie.js";

export default async function dropdown(active_form) {
  const token = getCookie("authToken");

  const user_selector = active_form.querySelector("#user-selector");
  const dropdown_list = active_form.querySelector("#dropdown-list");
  const hidden_input = active_form.querySelector("#selected-community-id");
  const current_avatar = active_form.querySelector("#avatar-create");
  const current_name = active_form.querySelector("#username-create");

  current_avatar.src =
    state.current_profile.avatar_mime == null
      ? `./public/global/img/avatar.svg`
      : `data:${state.current_profile.avatar_mime};base64,${state.current_profile.avatar}`;
  current_name.textContent = state.current_profile.name;

  user_selector.addEventListener("click", (event) => {
    event.stopPropagation();
    dropdown_list.classList.toggle("show");
  });

  try {
    const response = await fetch(
      `${URL}?endpoint=communities_user&id=${state.current_profile.user_id}&method=GET`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    const communities = await response.json();
    communities.push(state.current_profile);
    dropdown_list.innerHTML = "";

    communities.forEach((community) => {
      const item = document.createElement("div");
      item.className = "option-item";

      const imgSrc = community.avatar
        ? `data:${community.avatar_mime};base64,${community.avatar}`
        : "./public/global/img/avatar.svg";

      item.innerHTML = `
                <img src="${imgSrc}">
                <span>${community.name}</span>
            `;

      item.addEventListener("click", (e) => {
        e.stopPropagation();

        current_avatar.src = imgSrc;
        current_name.textContent = community.name;
        hidden_input.value = community.community_id;
        dropdown_list.classList.remove("show");
      });

      dropdown_list.appendChild(item);
    });
  } catch (err) {
    console.error("Erro ao carregar membros:", err);
  }
}
