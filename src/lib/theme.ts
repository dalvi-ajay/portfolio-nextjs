export type Theme = "dark" | "light";

export function getTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

export function setTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("light", theme === "light");
  try {
    window.localStorage.setItem("theme", theme);
  } catch {
    // Storage can be blocked in private mode — the theme still changes for this visit.
  }
}

export function toggleTheme() {
  setTheme(getTheme() === "light" ? "dark" : "light");
}
