"use client";

import { PrinterIcon } from "./icons";

/** Triggers the browser's print dialog — used on the /resume page. */
export default function PrintButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={className}>
      <PrinterIcon className="h-3.5 w-3.5" />
      Print
    </button>
  );
}
