import Link from "next/link";
import type { ReactNode } from "react";

export function Logo() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <rect
        x="2.5"
        y="2.5"
        width="95"
        height="95"
        rx="25.5"
        fill="#EB5EA0"
        stroke="#111111"
        strokeWidth="5"
      />

      <path
        d="M22 25H78V61H49L34 74V61H22Z"
        fill="#111111"
        strokeLinejoin="round"
      />

      <circle cx="37" cy="43" r="4" fill="#FFFFFF" />
      <circle cx="50" cy="43" r="4" fill="#FFFFFF" />
      <circle cx="63" cy="43" r="4" fill="#FFFFFF" />
    </svg>
  );
}

export default function SiteNav({
  children,
}: {
  children?: ReactNode;
}) {
  return (
    <nav className="l-nav" aria-label="Main">
      <Link
        href="/"
        className="l-logo"
        aria-label="Lumee Huddle home"
      >
        <Logo />
        <span>
          <span style={{ color: "#EB5EA0" }}>Lumee</span>
          {" "}Huddle.
        </span>
      </Link>

      {children ? (
        <div className="l-nav-right">
          {children}
        </div>
      ) : null}
    </nav>
  );
}
