import getCookie from "../utils/read_cookie.js";

document.addEventListener("click", async (e) => {
  if (e.target && e.target.id.startsWith("like-btn")) {
    e.preventDefault();

    const token = getCookie("authToken");
    const post_id =
      e.target.closest(".post")?.id || e.target.closest(".post-visualizer")?.id;
    const like_btn = e.target;
    const like_num = like_btn.querySelector("div");

    const formData = { post_id };

    try {
      if (like_btn.classList.contains("liked")) {
        const response = await fetch(
          `http://localhost/api-selenite/likes/${post_id}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) throw new Error("Request failed");
        await response.json();

        like_btn.classList.remove("liked");
        like_num.textContent = parseInt(like_num.textContent) - 1;
      } else {
        const response = await fetch("http://localhost/api-selenite/likes", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        });

        if (!response.ok) throw new Error("Request failed");
        await response.json();

        like_btn.classList.add("liked");
        like_num.textContent = parseInt(like_num.textContent) + 1;
      }
    } catch (err) {
      console.error("Network error:", err);
    }
  }
});
