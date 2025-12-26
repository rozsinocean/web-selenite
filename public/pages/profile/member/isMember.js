import getCookie from "../../../global/js/utils/read_cookie.js";
import getQueryParam from "../../../global/js/utils/query_parameters.js";
import { warning_err } from "../../../global/js/warnings.js";
const follow_btn = document.getElementById("follow-btn");

export async function isMember() {
  const token = getCookie("authToken");
  const id = getQueryParam("id");

  try {
    const response = await fetch(
      `${URL}?endpoint=community_members_check&id=${id}&method=GET`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(),
      }
    );

    const value = await response.json();

    if (!response.ok) {
      throw new Error("Failed to fetch response");
    }

    if (value["is_member"]) {
      follow_btn.classList.add("following");
    }
  } catch (err) {
    console.error("Error loading data:", err);
    warning_err(TRANSLATION.warnings.profile.follow.following);
  }
}
