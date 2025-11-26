import getCookie from "../../global/js/utils/read_cookie.js";
import { urlSegmentFromEnd } from "../../global/js/utils/url_segment.js";
import { isMember } from "./member/isMember.js";
import { numMembers } from "./member/numMembers.js";

const page_is_community = urlSegmentFromEnd(2);

async function getCommunityInfo() {
  const token = getCookie("authToken");

  const profile_name = document.getElementById("profile-name");
  const profile_avatar = document.getElementById("profile-avatar");
  const profile_background = document.getElementById("profile-background");
  const id = urlSegmentFromEnd(1);

  try {
    const response = await fetch(
      `http://localhost/api-selenite/communities/${id}`,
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
  }
}

if (page_is_community == "community") {
  getCommunityInfo();
}
