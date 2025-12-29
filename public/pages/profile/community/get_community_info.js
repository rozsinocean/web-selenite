import getCookie from "../../../global/js/utils/read_cookie.js";
import getQueryParam from "../../../global/js/utils/query_parameters.js";
import { isMember } from "../member/isMember.js";
import { numMembers } from "../member/numMembers.js";
import { warning_err } from "../../../global/js/warnings.js";

const page_is_community = getQueryParam("page");

async function getCommunityInfo() {
  const token = getCookie("authToken");

  const header_name = document.getElementById("header-name");
  const profile_name = document.getElementById("profile-name");
  const profile_avatar = document.getElementById("profile-avatar");
  const profile_background = document.getElementById("profile-background");
  const id = getQueryParam("id");

  try {
    const response = await fetch(
      `${URL}?endpoint=communities&id=${id}&method=GET`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(posts.error || "Failed to fetch posts");
    }

    header_name.innerHTML = data.name;
    profile_name.innerHTML = data.name;

    if (data.avatar) {
      profile_avatar.src = `data:${data.avatar_mime};base64,${data.avatar}`;
    }

    if (data.background) {
      profile_background.src = `data:${data.background_mime};base64,${data.background}`;
    }

    isMember();
    numMembers();

    document.dispatchEvent(
      new CustomEvent("profileInfoReady", { detail: data.user_id })
    );
  } catch (err) {
    console.error("Error loading profile:", err);
    warning_err(TRANSLATION.warnings.profile.follow.community_info);
  }
}

if (page_is_community == "community") {
  getCommunityInfo();
}
