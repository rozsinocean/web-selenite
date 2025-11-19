const themeSelect = document.getElementById("theme-select");
const mainTheme = document.getElementById("main-theme");
const baseTheme = document.getElementById("base-theme");

if (themeSelect) {
  themeSelect.addEventListener("change", function () {
    const theme = this.value;

    document.cookie = `theme=${theme}; path=/; max-age=${60 * 60 * 24 * 30}`;

    const cacheBuster = `?v=${Date.now()}`;

    const newMainHref = mainTheme
      .getAttribute("href")
      .replace(/(light|dark)\.css(\?.*)?$/, `${theme}.css${cacheBuster}`);
    mainTheme.setAttribute("href", newMainHref);

    const newBaseHref = baseTheme
      .getAttribute("href")
      .replace(/(light|dark)\.css(\?.*)?$/, `${theme}.css${cacheBuster}`);
    baseTheme.setAttribute("href", newBaseHref);
  });
}
