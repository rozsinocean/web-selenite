document.getElementById("logout-btn").addEventListener("click", () => {
  localStorage.removeItem("authToken");
  document.cookie = "authToken=; path=/; max-age=0";
  window.location.href = `${BASE_URL}/login`;
});
