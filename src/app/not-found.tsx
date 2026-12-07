import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

/** Any address the site does not have. It renders inside the usual header and footer. */
export default function NotFound() {
  return (
    <div className="wrap">
      <div className="lost">
        <span className="stamp">404</span>
        <h1 className="sec-title">This page doesn&apos;t exist.</h1>
        <rx-link>
          <Link className="pill" href="/">
            Back to the start
          </Link>
        </rx-link>
      </div>
    </div>
  );
}
