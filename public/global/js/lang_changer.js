const langSelect = document.getElementById("lang-select");

langSelect.addEventListener("change", function () {
  const lang = this.value;

  document.cookie = `lang=${lang}; path=/; max-age=${60 * 60 * 24 * 30}`;
  location.reload();
});
