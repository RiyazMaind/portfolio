"use client";

import { useState } from "react";
import LiquidGlass from "./LiquidGlass";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

const linkClass =
  "flex min-h-11 items-center rounded-full px-4 font-medium no-underline transition-colors duration-200 hover:bg-white/20";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 top-4 z-50 mx-auto w-[calc(100%-2rem)] max-w-[760px] text-small"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <LiquidGlass radius={32} bend={50} rim={12} blur={7} className="flex items-center justify-between p-2">
        <a href="#top" className={`${linkClass} font-bold`}>
          Riyaz Maind
        </a>
        <div className="hidden md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </a>
          ))}
        </div>
        <button
          type="button"
          className={`${linkClass} md:hidden`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </LiquidGlass>

      <div
        id="mobile-menu"
        hidden={!open}
        className="glass mt-2 rounded-[2rem] p-3 md:hidden"
        style={{ backgroundColor: "rgb(3 13 38 / 0.6)" }}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`${linkClass} text-body`}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
