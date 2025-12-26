import { warning_err } from "../../global/js/warnings.js";
import getCookie from "./../../global/js/utils/read_cookie.js";

async function getAll() {
  const token = getCookie("authToken");
  try {
    const response = await fetch(`${URL}?endpoint=notifications&method=GET`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const notifications = await response.json();

    if (!response.ok) {
      throw new Error(posts.error || "Failed to fetch notifications");
    }

    const notification_container = document.querySelector(
      ".notification-container"
    );
    const notification_template = document
      .getElementById("notification-template")
      .content.cloneNode(true);

    notification_container.innerHTML = "";

    notifications.forEach((notification) => {
      notification_template.querySelector("h4").textContent = notification.type;
      notification_template.querySelector("p").textContent = notification.type;
      notification_template.querySelector("h5").textContent =
        notification.sent_at;

      notification_container.appendChild(notification_template);
      console.log(notification);
    });

    notification_container.innerHTML += `
      <div class="align-center">
        <p>There's no more here</p>
      </div>
    `;
  } catch (err) {
    console.error("Error loading posts:", err);
    warning_err(TRANSLATION.warnings.notifications.get);
  }
}

getAll();
