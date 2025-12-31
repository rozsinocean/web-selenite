import { warning_err } from "../../global/js/warnings.js";
import getCookie from "./../../global/js/utils/read_cookie.js";
import readNotifications from "./read_notifications.js";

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
      throw new Error(notifications.error || "Failed to fetch notifications");
    }

    const notification_container = document.querySelector(
      ".notification-container"
    );

    notification_container.innerHTML = "";

    notifications.forEach((notification) => {
      const new_notification = document.createElement("div");
      new_notification.classList.add("notification", "flex-h");

      if (!notification.read_flag) {
        new_notification.classList.add("not-read");
      }

      if (notification.type === "community_post") {
        const notification_info = document.createElement("div");

        const community = document.createElement("span");
        community.textContent = notification.community_name;

        const title = document.createElement("h4");
        title.textContent = TRANSLATION.notifications.community.title;
        title.appendChild(community);

        const message = document.createElement("p");
        message.textContent = TRANSLATION.notifications.community.subtitle;

        notification_info.appendChild(title);
        notification_info.appendChild(message);
        new_notification.appendChild(notification_info);

        const time_container = document.createElement("div");
        time_container.classList.add("time");

        const parts = notification.sent_at.split(" ");
        const date_str = parts[0];
        const time_str = parts[1];

        const time_h5 = document.createElement("h5");
        time_h5.textContent = time_str;
        time_container.appendChild(time_h5);

        const date_h5 = document.createElement("h5");
        date_h5.textContent = date_str;
        time_container.appendChild(date_h5);

        new_notification.appendChild(time_container);

        new_notification.addEventListener("click", async (e) => {
          if (!notification.by_id) return;

          await readNotifications(notification.notification_id);
          window.location.href = `${BASE_URL}?page=community&id=${notification.by_id}`;
        });
      }

      notification_container.appendChild(new_notification);

      const hr = document.createElement("div");
      hr.classList.add("hr");
      notification_container.appendChild(hr);
    });

    const no_more_div = document.createElement("div");
    no_more_div.classList.add("end");
    no_more_div.innerHTML = `<p>${TRANSLATION.base.anywhere}</p>`;

    notification_container.appendChild(no_more_div);
  } catch (err) {
    console.error("Error loading posts:", err);
    warning_err(TRANSLATION.warnings.notifications.get);
  }
}

getAll();
