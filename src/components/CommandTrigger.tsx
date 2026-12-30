"use client";

import { SearchIcon } from "./icons";

export default function CommandTrigger() {
  const openPalette = () => {
    window.dispatchEvent(new Event("open-command-palette"));
  };

  return (
    <>
      <button
        type="button"
        onClick={openPalette}
        aria-label="Open quick navigation (Ctrl+K)"
        className="hidden items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-xs text-muted transition-colors hover:border-line-strong hover:bg-card-hover hover:text-foreground lg:inline-flex"
      >
        <SearchIcon className="h-3.5 w-3.5" />
        <span>Quick nav</span>
        <kbd className="rounded border border-line bg-card-hover px-1.5 py-0.5 font-mono text-[10px] leading-none text-subtle">
          Ctrl K
        </kbd>
      </button>

      <button
        type="button"
        onClick={openPalette}
        aria-label="Open quick navigation"
        title="Quick navigation (Ctrl+K)"
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-card text-muted transition-colors hover:border-line-strong hover:bg-card-hover hover:text-foreground lg:hidden"
      >
        <SearchIcon className="h-4 w-4" />
      </button>
    </>
  );
}
