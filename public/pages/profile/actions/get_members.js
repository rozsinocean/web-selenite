import { state } from "../../../global/js/state.js";
import getQueryParam from "../../../global/js/utils/query_parameters.js";
import getCookie from "../../../global/js/utils/read_cookie.js";
import { warning_err } from "../../../global/js/warnings.js";

const members_container = document.querySelector(".post-container");

async function getCommunitiesMembers() {
  const token = getCookie("authToken");
  const community_id = getQueryParam("id");

  try {
    const response = await fetch(
      `${URL}?endpoint=community_members&id=${community_id}&method=GET`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const members = await response.json();

    if (!response.ok) {
      throw new Error(posts.error || "Failed to fetch posts");
    }

    members_container.innerHTML = "";

    members.forEach((member) => {
      const hasAvatar = member.avatar && member.avatar.trim() !== "";

      const memberHTML = `
        <div class="flex-h">
            <a href="${BASE_URL}?page=profile&id=${
        member.user_id
      }" class="info">
              ${
                hasAvatar
                  ? `<img src="data:${member.avatar_mime};base64,${member.avatar}" alt="Member image" class="small-avatar">`
                  : `<img src="${BASE_URL}/public/global/img/avatar.svg" alt="Community image" class="small-avatar">`
              }
              <h3>${member.name || "Unknown"}</h3>
            </a>
        </div>
        <div class="hr"></div>
      `;

      members_container.innerHTML += memberHTML;
    });

    const no_more_div = document.createElement("div");
    no_more_div.classList.add("end");
    no_more_div.innerHTML = `<p>${TRANSLATION.base.anywhere}</p>`;

    members_container.appendChild(no_more_div);
  } catch (err) {
    console.error("Error loading communities:", err);
    warning_err(TRANSLATION.warnings.profile.follow.community_info);
  }
}

document.addEventListener("profileInfoReady", (e) => {
  const curr_page = getQueryParam("page");
  if (e.detail == state.current_profile.user_id && curr_page == "community") {
    e.preventDefault();

    const view_selector = document.querySelector(".view-selector");

    const view_members = document.createElement("a");
    view_members.id = "view-members";
    view_members.textContent = TRANSLATION.profile.view_likes;

    view_selector.appendChild(view_members);

    view_members.addEventListener("click", async (event) => {
      if (e.detail == state.current_profile.user_id) {
        event.preventDefault();
        getCommunitiesMembers();
      }
    });
  }
});
