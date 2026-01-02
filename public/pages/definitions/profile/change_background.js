import getCookie from "../../../global/js/utils/read_cookie.js";
import { encodeImageFileAsBase64 } from "../../../global/js/utils/encodeBase64.js";
import { warning_err } from "../../../global/js/warnings.js";

export default function changeBackground() {
  const change_background_btn = document.getElementById("change-background");
  change_background_btn.addEventListener("click", async (e) => {
    e.preventDefault();

    const token = getCookie("authToken");

    const image_background = document.getElementById("file-background");
    const image = image_background.files[0];

    let imageData = null;
    let mimeType = null;

    if (image) {
      const { base64, mime } = await encodeImageFileAsBase64(image);
      if (!base64) {
        warning_err(TRANSLATION.warnings.image);
        throw new Error("File is bigger than 500kb");
      }
      imageData = base64;
      mimeType = mime;
    }

    if (!image) {
      throw new Error("Cannot find the image file.");
    }

    const community_id = document.getElementById("selected-community-id");
    const formData = {
      community_id: community_id.value != "null" ? community_id.value : null,
      background: imageData,
      background_mime: mimeType,
    };

    let var_url = "";
    if (community_id.value != "null") {
      var_url = `${URL}?endpoint=communities&method=PATCH`;
    } else {
      var_url = `${URL}?endpoint=users&method=PUT`;
    }

    try {
      const response = await fetch(`${var_url}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch notifications");
      }

      warning_success(TRANSLATION.definitions.profile.background.success);
    } catch (err) {
      console.error("Error loading posts:", err);
      warning_err(TRANSLATION.warnings.definitions.background);
    }
  });
}
