import React from "react";

export default function Navbar() {
  const items = [
    { label: "ABOUT ME", id: "about" },
    { label: "EXPERIENCE", id: "experience" },
    { label: "PROJECTS", id: "projects" },
    { label: "ACHIEVEMENTS", id: "achievements" },
    { label: "EXTRA CURRICULAR", id: "extra-curricular" },
    { label: "CONTACT", id: "contact" },
  ];
  return (
    <nav className="w-full p-6 fixed top-0 left-0 z-50 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="nav-pill flex items-center justify-between px-6 py-3 bg-transparent backdrop-blur-md">
          {/* left logo */}
          <div className="w-10 h-10 flex items-center justify-center text-white">
            <div className="w-8 h-8 rounded-full bg-transparent" />
          </div>

          {/* menu items */}
          <ul className="flex gap-6 items-center text-white text-sm font-semibold tracking-wide">
            {items.map((it) => (
              <li
                key={it.id}
                className="hidden md:block hover:underline cursor-pointer"
              >
                <a href={`#${it.id}`}>{it.label}</a>
              </li>
            ))}
          </ul>

          {/* mobile menu */}
          <div className="text-white md:hidden">
            <button aria-label="menu" className="px-3 py-2">
              ☰
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
