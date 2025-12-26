import { warning_err } from "../../global/js/warnings";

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
    const res = await fetch(`${URL}?endpoint=auth_register&method=POST`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    console.log(res);
    const data = await res.json();
    console.log(data);

    if (!res.ok) {
      throw new Error(data.error || "Registration failed");
    }

    window.location.href = `${BASE_URL}/?page=login`;
  } catch (err) {
    console.error("Network error:", err);
    warning_err(TRANSLATION.warnings.auth.follow.register);
  }
});
