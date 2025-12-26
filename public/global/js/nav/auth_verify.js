import getQueryParam from "../utils/query_parameters.js";
import getCookie from "../utils/read_cookie.js";

const username = document.getElementById("username");
const avatar = document.getElementById("avatar");
const profile_link = document.getElementById("profile-link");
const username_create = document.getElementById("username-create");
const avatar_create = document.getElementById("avatar-create");

async function verifyAuth() {
  const token = getCookie("authToken");

  try {
    const response = await fetch(`${URL}?endpoint=auth_verify&method=GET`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();

    if (!response.ok || !data) {
      throw new Error("Request failed");
    }

    username.textContent = data.name;
    if (data.avatar)
      avatar.src = `data:${data.avatar_mime};base64,${data.avatar}`;
    profile_link.href = profile_link.href + `?page=profile&id=${data.user_id}`;

    username_create.textContent = data.name;
    if (data.avatar)
      avatar_create.src = `data:${data.avatar_mime};base64,${data.avatar}`;
  } catch (err) {
    console.error(err);
    window.location.href = `${BASE_URL}?page=login`;
  }
}

const current_page = getQueryParam("page");
if (current_page !== "register" && current_page !== "login") {
  verifyAuth();
}
