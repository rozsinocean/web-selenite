async function verifyAuth() {
  const token = localStorage.getItem("authToken");

  try {
    const response = await fetch("http://localhost/api-selenite/auth/verify", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();

    if (!response.ok || !data) {
      throw new Error("Its not working man");
    }
  } catch (err) {
    console.error(err);
    window.location.href = `${BASE_URL}/login`;
  }
}

verifyAuth();
