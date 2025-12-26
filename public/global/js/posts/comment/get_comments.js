import { warning_err } from "../../warnings.js";
import getCookie from "./../../utils/read_cookie.js";

export async function getComments(post_id) {
  const token = getCookie("authToken");

  try {
    const response = await fetch(
      `${URL}?endpoint=comments&id=${post_id}&method=GET`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const comments = await response.json();

    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }

    const post_visualizer = document.querySelector(".post-visualizer");
    const comments_section = post_visualizer.querySelector("#all-comments");

    if (comments) {
      comments_section.innerHTML = "";

      comments.forEach((comment) => {
        const hasAvatar = comment.avatar && comment.avatar.trim() !== "";

        const commentHTML = `
            <div class="hr"></div>
            <div class="comment" id=${comment.post_id}>
                <a href="${BASE_URL}/?page=profile&id=${
          comment.user_id
        }" class="info">
                    ${
                      hasAvatar
                        ? `<img src="data:${comment.avatar_mime};base64,${comment.avatar}" alt="User avatar" class="small-avatar">`
                        : `<img src="${BASE_URL}/public/global/img/avatar.svg" alt="User avatar" class="small-avatar">`
                    }
                    <h4>${comment.name || "failed to get username"}</h4>
                </a>
                <div>${comment.text || "failed to get comment"}</div>
            </div>
            `;

        comments_section.innerHTML += commentHTML;
      });
    }
  } catch (err) {
    console.error("Error loading communities:", err);
    warning_err(TRANSLATION.warnings.comment.get);
  }
}
