import { warning_err } from "../../warnings.js";
import getCookie from "./../../utils/read_cookie.js";

export default function submitComment() {
  const send_comment = document.getElementById("send-comment");
  if (send_comment) {
    send_comment.addEventListener("click", async (e) => {
      e.preventDefault();
      const token = getCookie("authToken");
      const comment_text = document.getElementById("comment").value;
      const post_id = document.querySelector(".post-visualizer").id;

      const formData = {
        post_id: post_id,
        text: comment_text,
      };

      try {
        const response = await fetch(`${URL}?endpoint=comments&method=POST`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error("Failed to create comment");
        }

        const user_comments_section = document.getElementById(
          "user-created-comments"
        );

        let commentHTML = "";

        if (user_comments_section.childElementCount) {
          commentHTML = `
            <div class="hr"></div>
            <div class="comment" id=${data.post_id}>
                ${comment_text}
            </div>
        `;
        } else {
          commentHTML = `
            <div class="hr"></div>
            <h2>Newly created</h2>
            <div class="comment" id=${data.post_id}>
                ${comment_text}
            </div>
        `;
        }

        user_comments_section.innerHTML += commentHTML;
      } catch (err) {
        console.error("Error loading comment:", err);
        warning_err(TRANSLATION.warnings.comment.create);
      }
    });
  }
}
