const logout_btn = document.getElementById("logout-btn");

if (logout_btn) {
  logout_btn.addEventListener("click", () => {
    localStorage.removeItem("authToken");
    document.cookie = "authToken=; path=/; max-age=0";
    window.location.href = `${BASE_URL}/?page=login`;
  });
}
