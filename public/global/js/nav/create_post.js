import getCookie from "../utils/read_cookie.js";
import { warning_err } from "../warnings.js";
import { state } from "./../state.js";
import { encodeImageFileAsBase64 } from "./../utils/encodeBase64.js";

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

    const token = getCookie("authToken");

    const text = create_post_form.write_post.value.trim();
    const image = create_post_form.file_post.files[0];

    let imageData = null;
    let mimeType = null;

    if (image) {
      const { base64, mime } = await encodeImageFileAsBase64(image);
      if (!base64) {
        throw new Error("File is bigger than 500kb");
      }
      imageData = base64;
      mimeType = mime;
    }

    if (!text && !image) {
      throw new Error("Text and image cannot be empty at the same time.");
    }

    const formData = {
      community_id: state.current_profile,
      text: text,
      image: imageData,
      mime: mimeType,
      exclusive: create_post_form.exclusive.value,
    };

    try {
      const response = await fetch(`${URL}?endpoint=posts&method=POST`, {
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
    } catch (err) {
      console.error("Network error:", err);
      warning_err(TRANSLATION.warnings.post.create.err);
    }
  });
}
