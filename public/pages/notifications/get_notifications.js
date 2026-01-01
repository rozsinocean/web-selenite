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

      const isCommunity = notification.type === "community_post";
      const name = isCommunity
        ? notification.community_name
        : notification.user_name;
      const translation = isCommunity
        ? TRANSLATION.notifications.community
        : TRANSLATION.notifications.user;

      const notification_info = document.createElement("div");
      notification_info.classList.add("flex-h");

      {
        // AVATAR
        const avatar_container = document.createElement("div");
        const avatar_img = document.createElement("img");
        avatar_img.src = notification.avatar
          ? `data:${notification.avatar_mime};base64,${notification.avatar}`
          : `${BASE_URL}/public/global/img/avatar.svg`;
        avatar_img.alt = "Avatar";

        avatar_container.appendChild(avatar_img);
        notification_info.appendChild(avatar_container);
      }
      {
        // INFO
        const text_content = document.createElement("div");
        const span_name = document.createElement("span");
        span_name.textContent = name;

        const title = document.createElement("h4");
        title.textContent = translation.title;
        title.appendChild(span_name);

        const message = document.createElement("p");
        message.textContent = translation.subtitle;

        text_content.appendChild(title);
        text_content.appendChild(message);

        notification_info.appendChild(text_content);
        new_notification.appendChild(notification_info);
      }
      {
        // TIME
        const time_container = document.createElement("div");
        time_container.classList.add("time");
        const [date_str, time_str] = notification.sent_at.split(" ");

        const time_h5 = document.createElement("h5");
        time_h5.textContent = time_str;
        const date_h5 = document.createElement("h5");
        date_h5.textContent = date_str;

        time_container.appendChild(time_h5);
        time_container.appendChild(date_h5);
        new_notification.appendChild(time_container);
      }

      new_notification.addEventListener("click", async () => {
        if (!notification.by_id) return;
        await readNotifications(notification.notification_id);
        const page = isCommunity ? "community" : "profile";
        window.location.href = `${BASE_URL}?page=${page}&id=${notification.by_id}`;
      });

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
