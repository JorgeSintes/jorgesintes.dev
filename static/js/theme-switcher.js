// The theme is set before the first paint by the inline script in <head>; this only handles the toggle.
document.querySelector("[data-theme-toggle]").addEventListener("click", () => {
  const root = document.documentElement;
  const scheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = scheme;
  localStorage.setItem("preferredColorScheme", scheme);
});
