(() => {
  const root = document.documentElement;
  const key = "theme";
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  let stored = null;
  try {
    stored = localStorage.getItem(key);
  } catch {}
  if (stored === "light" || stored === "dark") root.dataset.theme = stored;

  const current = () => root.dataset.theme || (media.matches ? "dark" : "light");

  const sync = (button) => {
    const next = current() === "dark" ? "light" : "dark";
    button.setAttribute("aria-label", `Switch to ${next} theme`);
  };

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    if (!button) return;
    button.hidden = false;
    sync(button);
    button.addEventListener("click", () => {
      const next = current() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem(key, next);
      } catch {}
      sync(button);
    });
    media.addEventListener("change", () => sync(button));
  });
})();
