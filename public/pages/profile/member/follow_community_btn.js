import getCookie from "../../../global/js/utils/read_cookie.js";
import { urlSegmentFromEnd } from "../../../global/js/utils/url_segment.js";

const follow_btn = document.getElementById("follow-btn");
const followers = document.getElementById("followers-count");
const current_page = urlSegmentFromEnd(2);
const id = urlSegmentFromEnd(1);

if (current_page == "community") {
  follow_btn.addEventListener("click", async () => {
    const token = getCookie("authToken");

    if (follow_btn.classList.contains("following")) {
      try {
        const response = await fetch(
          `http://localhost/api-selenite/community-members/${id}`,
          {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error("Failed to fetch response");
        }

        follow_btn.classList.remove("following");

        let curr = parseInt(followers.innerText, 10);
        followers.innerText = curr - 1;
      } catch (err) {
        console.error("Error loading data:", err);
      }
    } else {
      try {
        const response = await fetch(
          `http://localhost/api-selenite/community-members/${id}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error("Failed to fetch response");
        }

        follow_btn.classList.add("following");

        let curr = parseInt(followers.innerText, 10);
        followers.innerText = curr + 1;
      } catch (err) {
        console.error("Error loading data:", err);
      }
    }
  });
}
