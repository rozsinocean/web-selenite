const form = document.getElementById("register-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (form.password.value !== form.password_confirmation.value) {
    throw new Error("Password need's to be the same.");
  }

  const formData = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    password: form.password.value,
    birth: `${form.year.value}-${form.month.value}-${form.day.value}`,
  };

  try {
    const res = await fetch("http://localhost/api-selenite/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Registration failed");
    }

    window.location.href = `${BASE_URL}/login`;
  } catch (err) {
    console.error("Network error:", err);
  }
});
