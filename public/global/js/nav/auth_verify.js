import getCookie from "../utils/read_cookie.js";

const username = document.getElementById("username");
const avatar = document.getElementById("avatar");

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
  } catch (err) {
    console.error(err);
    window.location.href = `${BASE_URL}/login`;
  }
}

verifyAuth();
