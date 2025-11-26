import getCookie from "../../../global/js/utils/read_cookie.js";
import { urlSegmentFromEnd } from "../../../global/js/utils/url_segment.js";
const follow_btn = document.getElementById("follow-btn");

export async function isMember() {
  const token = getCookie("authToken");
  const id = urlSegmentFromEnd(1);

  try {
    const response = await fetch(
      `http://localhost/api-selenite/community-members/check/${id}`,
      {
        method: "DELETE",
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
  }
}
