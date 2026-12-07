"use client";

/**
 * "Save as PDF": the Sakuga secondary button as it comes. It opens the print
 * dialog, where saving as PDF is a destination. Hidden in print and with
 * scripting off.
 */
export function PrintButton() {
  return (
    <sakuga-button variant="secondary" onClick={() => window.print()} data-requires-js>
      Save as PDF
    </sakuga-button>
  );
}
