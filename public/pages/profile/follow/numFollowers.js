import getCookie from "../../../global/js/utils/read_cookie.js";
import { urlSegmentFromEnd } from "../../../global/js/utils/url_segment.js";
const followers = document.getElementById("followers-count");

export async function numFollowers() {
  const token = getCookie("authToken");
  const id = urlSegmentFromEnd(1);

  try {
    const response = await fetch(
      `http://localhost/api-selenite/follows/count/${id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(),
      }
    );

    const num = await response.json();

    if (!response.ok) {
      throw new Error("Failed to fetch response");
    }

    followers.innerText = num["followers_count"];
  } catch (err) {
    console.error("Error loading data:", err);
  }
}
