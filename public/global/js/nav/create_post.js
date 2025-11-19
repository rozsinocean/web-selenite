import { CURRENT_PROFILE } from "./../main.js";

const create_post_form = document.getElementById("create-post-form");
const create_post = document.getElementById("add-post-btn");
const submit_post = document.getElementById("submit-post");
const close_post_creation = document.getElementById("close-post-creation");

if (create_post) {
  create_post.addEventListener("click", (e) => {
    e.preventDefault();
    create_post_form.classList.remove("hidden");
  });
}

if (close_post_creation) {
  close_post_creation.addEventListener("click", (e) => {
    e.preventDefault();
    create_post_form.classList.add("hidden");
  });
}

if (submit_post) {
  submit_post.addEventListener("click", async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("authToken");

    const text = create_post_form.write_post.value.trim();
    const image = create_post_form.file_post.value.trim();

    if (!text && !image) {
      throw new Error("Text and image cannot be empty at the same time.");
    }

    const formData = {
      community_id: CURRENT_PROFILE,
      text: text,
      image: image,
      exclusive: create_post_form.exclusive.value,
    };

    try {
      const response = await fetch("http://localhost/api-selenite/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }

      console.log(data);
    } catch (err) {
      console.error("Network error:", err);
    }
  });
}
