import getCookie from "../utils/read_cookie.js";

const username = document.getElementById("username");
const avatar = document.getElementById("avatar");
const profile_link = document.getElementById("profile-link");

async function verifyAuth() {
  const token = getCookie("authToken");

  try {
    const response = await fetch("http://localhost/api-selenite/auth/verify", {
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
    if (data.avatar) avatar.src = data.avatar;
    profile_link.href = profile_link.href + `/${data.user_id}`;
  } catch (err) {
    console.error(err);
    window.location.href = `${BASE_URL}/login`;
  }
}

const path = window.location.pathname;
const segments = path.split("/");
const nowOn = segments[segments.length - 1];

if (!nowOn == "register" && !nowOn == "login") {
  verifyAuth();
}
