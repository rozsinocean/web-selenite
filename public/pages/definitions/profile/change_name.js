import getCookie from "../../../global/js/utils/read_cookie.js";
import { warning_err } from "../../../global/js/warnings.js";

export default function changeName() {
  const change_name_btn = document.getElementById("change-name");
  change_name_btn.addEventListener("click", async (e) => {
    e.preventDefault();

    const token = getCookie("authToken");

    const input_name = document.getElementById("input-name").value;
    const community_id = document.getElementById("selected-community-id");
    const formData = {
      community_id: community_id.value != "null" ? community_id.value : null,
      name: input_name,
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

      warning_success(TRANSLATION.definitions.profile.name.success);
    } catch (err) {
      console.error("Error loading posts:", err);
      warning_err(TRANSLATION.warnings.definitions.name);
    }
  });
}
