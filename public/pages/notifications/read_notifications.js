import getCookie from "../../global/js/utils/read_cookie.js";

export default async function readNotifications(notification_id) {
  if (!notification_id) return false;
  const token = getCookie("authToken");

  try {
    const res = await fetch(
      `${URL}?endpoint=notifications&id=${notification_id}&method=PATCH`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!res.ok) {
      return false;
    }

    return true;
  } catch (err) {
    console.error("Error updating notification:", err);
    return false;
  }
}
