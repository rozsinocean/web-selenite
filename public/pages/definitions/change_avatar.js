import getCookie from "../../global/js/utils/read_cookie.js";
import { encodeImageFileAsBase64 } from "../../global/js/utils/encodeBase64.js";
import { warning_err } from "../../global/js/warnings.js";

const change_avatar_btn = document.getElementById("change-avatar");

if (change_avatar_btn) {
  change_avatar_btn.addEventListener("click", async () => {
    const token = getCookie("authToken");

    const image_avatar = document.getElementById("file-avatar");
    const image = image_avatar.files[0];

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

    if (!image) {
      throw new Error("Cannot find the image file.");
    }

    const formData = {
      avatar: imageData,
      avatar_mime: mimeType,
    };

    try {
      const response = await fetch(`${URL}?endpoint=users&method=PUT`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(posts.error || "Failed to fetch notifications");
      }
    } catch (err) {
      console.error("Error loading posts:", err);
      warning_err(TRANSLATION.warnings.definitions.avatar);
    }
  });
}
