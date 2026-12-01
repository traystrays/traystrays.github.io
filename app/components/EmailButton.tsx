"use client";

import { MailIcon } from "./Icons";

// The address is assembled only when clicked, so it never appears in the page
// source where scrapers could pick it up.
const parts = ["tracy_sun", "outlook.com"];

export function EmailButton() {
  return (
    <a
      className="button"
      href="#contact"
      onClick={(event) => {
        event.preventDefault();
        window.location.href = `mailto:${parts[0]}@${parts[1]}`;
      }}
    >
      <MailIcon />
      <span className="button-label">Email</span>
    </a>
  );
}
