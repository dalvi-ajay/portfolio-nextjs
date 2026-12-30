"use client";

type TerminalTriggerProps = {
  className?: string;
};

/** Opens the interactive terminal (same as pressing the ` key). */
export default function TerminalTrigger({
  className = "",
}: TerminalTriggerProps) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-terminal"))}
      title="Open the interactive terminal (`)"
      className={className}
    >
      <span aria-hidden="true" className="font-mono">
        &gt;_
      </span>{" "}
      terminal
    </button>
  );
}
