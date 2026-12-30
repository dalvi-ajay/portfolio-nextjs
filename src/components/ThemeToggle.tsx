"use client";

import { toggleTheme } from "@/lib/theme";
import { MoonIcon, SunIcon } from "./icons";

export default function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light or dark theme"
      title="Toggle light / dark theme"
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-card text-muted transition-colors hover:border-line-strong hover:bg-card-hover hover:text-foreground"
    >
      <SunIcon className="h-4 w-4 light:hidden" />
      <MoonIcon className="hidden h-4 w-4 light:block" />
    </button>
  );
}
