import getCookie from "./read_cookie.js";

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
  } catch (err) {
    console.error(err);
    window.location.href = `${BASE_URL}/login`;
  }
}

verifyAuth();
