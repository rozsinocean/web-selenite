import getCookie from "../../global/js/utils/read_cookie.js";
import { encodeImageFileAsBase64 } from "../../global/js/utils/encodeBase64.js";
import { warning_err } from "../../global/js/warnings.js";

export async function communityBtnLoaded() {
  const create_community_form = document.getElementById(
    "create-community-form"
  );
  const create_community = document.getElementById("add-community-btn");
  const submit_community = document.getElementById("submit-community");
  const close_community_creation = document.getElementById(
    "close-community-creation"
  );

  document.addEventListener("click", async (e) => {
    if (
      create_community_form.classList.value == "" &&
      !create_community_form.contains(e.target) &&
      !create_community.contains(e.target)
    ) {
      create_community_form.classList.add("hidden");
    }
  });

  if (create_community) {
    create_community.addEventListener("click", (e) => {
      e.preventDefault();
      create_community_form.classList.remove("hidden");
    });
  }

  if (close_community_creation) {
    close_community_creation.addEventListener("click", (e) => {
      e.preventDefault();
      create_community_form.classList.add("hidden");
    });
  }

  if (submit_community) {
    submit_community.addEventListener("click", async (e) => {
      e.preventDefault();

      const token = getCookie("authToken");

      const name = create_community_form.community_name.value.trim();
      const avatar = create_community_form.community_avatar.files[0];
      const background = create_community_form.community_background.files[0];

      let avatarData = null;
      let avatarMimeType = null;
      let backgroundData = null;
      let backgroundMimeType = null;

      if (avatar) {
        const { base64, mime } = await encodeImageFileAsBase64(avatar);
        if (!base64) {
          throw new Error("File is bigger than 500kb");
        }
        avatarData = base64;
        avatarMimeType = mime;
      }

      if (background) {
        const { base64, mime } = await encodeImageFileAsBase64(background);
        if (!base64) {
          throw new Error("File is bigger than 500kb");
        }
        backgroundData = base64;
        backgroundMimeType = mime;
      }

      if (!name && !avatar) {
        throw new Error("Text and avatar cannot be empty.");
      }

      const formData = {
        name: name,
        avatar: avatarData,
        avatar_mime: avatarMimeType,
        background: backgroundData,
        background_mime: backgroundMimeType,
      };

      try {
        const response = await fetch(
          `${URL}?endpoint=communities&method=POST`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(formData),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Request failed");
        }

        console.log(data);
      } catch (err) {
        console.error("Network error:", err);
        warning_err(TRANSLATION.warnings.profile.follow.create_community);
      }
    });
  }
}
