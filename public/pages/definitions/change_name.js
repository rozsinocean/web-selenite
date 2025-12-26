import getCookie from "../../global/js/utils/read_cookie.js";
import { warning_err } from "../../global/js/warnings.js";

const change_name_btn = document.getElementById("change-name");

if (change_name_btn) {
  change_name_btn.addEventListener("click", async () => {
    const token = getCookie("authToken");

    const input_name = document.getElementById("input-name").value;

    const formData = {
      name: input_name,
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
      warning_err(TRANSLATION.warnings.definitions.name);
    }
  });
}
