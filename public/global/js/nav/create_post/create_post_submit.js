import { encodeImageFileAsBase64 } from "../../utils/encodeBase64.js";
import getCookie from "../../utils/read_cookie.js";
import { warning_err } from "../../warnings.js";
import { state } from "./../../state.js";

export default function submitPost() {
  const submit_post = document.getElementById("submit-post");
  submit_post.addEventListener("click", async (e) => {
    e.preventDefault();

    const token = getCookie("authToken");

    const community_id = document.querySelector("#selected-community-id");
    const create_post_form = document.getElementById("create-post-form");
    const text = create_post_form.write_post.value.trim();
    const image = create_post_form.file_post.files[0];

    let imageData = null;
    let mimeType = null;

    if (image) {
      const { base64, mime } = encodeImageFileAsBase64(image);
      if (!base64) {
        warning_err(TRANSLATION.warnings.image);
        throw new Error("File is bigger than 500kb");
      }
      imageData = base64;
      mimeType = mime;
    }

    if (!text && !image) {
      throw new Error("Text and image cannot be empty at the same time.");
    }

    let formData = {};
    if (community_id.value != "null") {
      formData = {
        community_id: community_id.value,
        text: text,
        image: imageData,
        mime: mimeType,
        exclusive: create_post_form.exclusive.value,
      };
    } else {
      formData = {
        text: text,
        image: imageData,
        mime: mimeType,
        exclusive: create_post_form.exclusive.value,
      };
    }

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

      location.reload();
    } catch (err) {
      console.error("Network error:", err);
      warning_err(TRANSLATION.warnings.post.create.err);
    }
  });
}
