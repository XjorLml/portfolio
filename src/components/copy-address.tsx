"use client";

import { useRef, useState } from "react";
import type { RxCopyElement } from "@/reactions/elements";
import { later } from "@/reactions/vfx";

/** For browsers that refuse clipboard access: copy from a hidden field. */
function copyFromField(text: string): boolean {
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;top:0;left:0;opacity:0";
  document.body.append(field);
  field.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  field.remove();
  return ok;
}

/**
 * Copies the email address. The label says "Copied" at once, a screen reader
 * hears it too, and the reaction only decorates it. If the browser refuses,
 * the label says so and the address is selected instead. Needs scripting, so it is
 * hidden without.
 */
export function CopyAddress({ address }: { address: string }) {
  const element = useRef<HTMLElement>(null);
  const run = useRef(0);
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy(button: HTMLButtonElement) {
    const mine = ++run.current;
    let ok = false;
    try {
      await navigator.clipboard.writeText(address);
      ok = true;
    } catch {
      ok = copyFromField(address);
      button.focus();
    }
    setState(ok ? "copied" : "failed");
    // When the copy fails the address is selected, so the reader's own copy is one step away.
    const mail = element.current?.parentElement?.querySelector("a");
    if (!ok && mail) window.getSelection()?.selectAllChildren(mail);
    if (ok) (element.current as Partial<RxCopyElement> | null)?.hit?.();
    later(2000, () => {
      if (mine === run.current) setState("idle");
    });
  }

  return (
    <>
      <rx-copy ref={element} data-requires-js>
        <button type="button" className="pill copy-btn" onClick={(event) => copy(event.currentTarget)}>
          {state === "copied" ? "Copied" : state === "failed" ? "Couldn't copy" : "Copy address"}
        </button>
      </rx-copy>
      <span className="sr-only" aria-live="polite">
        {state === "copied"
          ? "Address copied"
          : state === "failed"
            ? "Couldn't copy the address. It is selected, so you can copy it yourself."
            : ""}
      </span>
    </>
  );
}
