"use client";

/** Opens the print dialog, where "Save as PDF" is a destination. Hidden in print and with JS off. */
export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      data-requires-js
      className="rounded-md bg-accent px-4 py-2.5 font-medium text-on-accent transition-opacity duration-150 hover:opacity-90 print:hidden"
    >
      Save as PDF
    </button>
  );
}
