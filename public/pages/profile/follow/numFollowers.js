import getCookie from "../../../global/js/utils/read_cookie.js";
import getQueryParam from "../../../global/js/utils/query_parameters.js";
const followers = document.getElementById("followers-count");

export async function numFollowers() {
  const token = getCookie("authToken");
  const id = getQueryParam("id");

  try {
    const response = await fetch(`${URL}?endpoint=follows_count&id=${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(),
    });

    const num = await response.json();

    if (!response.ok) {
      throw new Error("Failed to fetch response");
    }

    followers.innerText = num["followers_count"];
  } catch (err) {
    console.error("Error loading data:", err);
  }
}
