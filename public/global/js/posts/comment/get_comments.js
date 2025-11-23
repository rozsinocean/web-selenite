import getCookie from "./../../utils/read_cookie.js";

export async function getComments(post_id) {
  const token = getCookie("authToken");

  try {
    const response = await fetch(
      `http://localhost/api-selenite/comments/${post_id}`,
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
        const hasAvatar = comment.avatar && community.avatar.trim() !== "";

        const commentHTML = `
            <div class="hr"></div>
            <div class="comment" id=${comment.post_id}>
                <a href="${BASE_URL}/profile/${comment.user_id}" class="info">
                    ${
                      hasAvatar
                        ? `<img src="data:${comment.avatar_mime};base64,${comment.author_avatar}" alt="User avatar" class="small-avatar">`
                        : `<img src="${BASE_URL}/public/global/img/avatar.svg" alt="User avatar" class="small-avatar">`
                    }
                    <h3>${comment.name || "failed to get username"}</h3>
                </a>
                <div>${comment.text || "failed to get comment"}</div>
            </div>
            `;

        comments_section.innerHTML += commentHTML;
      });
    }
  } catch (err) {
    console.error("Error loading communities:", err);
    community_container.innerHTML = `<p class="align-center">Failed to load communities.</p>`;
  }
}
