import getCookie from "../../global/js/utils/read_cookie.js";
import { state, setState } from "../../global/js/state.js";
import { warning_err } from "../../global/js/warnings.js";

const view_communities = document.getElementById("view-communities");
const community_container = document.querySelector(".post-container");

async function getCommunities() {
  const token = getCookie("authToken");

  try {
    const response = await fetch(`${URL}?endpoint=communities&method=GET`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const communities = await response.json();

    if (!response.ok) {
      throw new Error("Failed to fetch communities");
    }

    community_container.innerHTML = "";

    communities.forEach((community) => {
      const hasAvatar = community.avatar && community.avatar.trim() !== "";
      const hasCategory =
        community.category && community.category.trim() !== "";

      const communityHTML = `
        <div class="post flex-h">
            <a href="${BASE_URL}?page=community&id=${
        community.community_id
      }" class="info">
              ${
                hasAvatar
                  ? `<img src="data:${community.avatar_mime};base64,${community.avatar}" alt="Community image" class="small-avatar">`
                  : `<img src="${BASE_URL}/public/global/img/avatar.svg" alt="Community image" class="small-avatar">`
              }
              <h3>${community.name || "Unknown"}</h3>
            </a>
            ${hasCategory ? `<div>${community.category}</div>` : ``}
        </div>
        <div class="hr"></div>
      `;

      community_container.innerHTML += communityHTML;
    });
  } catch (err) {
    console.error("Error loading communities:", err);
    warning_err(TRANSLATION.warnings.home.get_communities);
  }
}

view_communities.addEventListener("click", async (e) => {
  e.preventDefault();

  if (state.home_current_page !== "view_communities") {
    state.home_current_page = "view_communities";
    setState({ home_current_page: "view_communities" });
    getCommunities();
  }
});

if (state.home_current_page == "view_communities") {
  getCommunities();
}
