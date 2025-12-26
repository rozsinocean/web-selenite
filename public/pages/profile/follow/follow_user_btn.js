import getCookie from "../../../global/js/utils/read_cookie.js";
import getQueryParam from "../../../global/js/utils/query_parameters.js";
import { warning_err } from "../../../global/js/warnings.js";

const follow_btn = document.getElementById("follow-btn");
const followers = document.getElementById("followers-count");
const current_page = getQueryParam("page");
const id = getQueryParam("id");

if (current_page == "profile") {
  follow_btn.addEventListener("click", async () => {
    const token = getCookie("authToken");

    if (follow_btn.classList.contains("following")) {
      try {
        const response = await fetch(
          `${URL}?endpoint=follows&id=${id}&method=DELETE`,
          {
            method: "GET",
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
          `${URL}?endpoint=follows&id=${id}&method=POST`,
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
        warning_err(TRANSLATION.warnings.profile.follow.to_follow);
      }
    }
  });
}
