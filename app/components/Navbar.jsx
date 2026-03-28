"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menu = [
    "WHO WE SERVE",
    "SOLUTIONS",
    "RESOURCES",
    "ABOUT US",
    "CONTACT US",
  ];
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 flex items-center justify-between h-14 sm:h-16">
        <div className="flex-shrink-0">
          <img
            src="/demo-icon.png"
            alt="Demo Logo"
            width={50}
            height={50}
            className="object-contain"
            priority
          />
        </div>

        {/* Desktop menu */}
        <ul className="hidden lg:flex items-center gap-6 xl:gap-8 list-none m-0 p-0">
          {menu.map((l) => (
            <li key={l}>
              <a
                href="#"
                className="text-[11px] xl:text-xs font-semibold tracking-widest text-gray-700 hover:text-[#1a3fa0] transition-colors no-underline"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="hidden lg:flex items-center gap-4 text-gray-600">
          <button
            aria-label="search"
            className="hover:text-[#1a3fa0] transition-colors bg-transparent border-none cursor-pointer p-0 flex items-center"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
              />
            </svg>
          </button>
          <div className="flex items-center gap-1 text-xs font-semibold tracking-wider cursor-pointer select-none">
            IND
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5 7l5 5 5-5H5z" />
            </svg>
          </div>
          <div className="flex items-center gap-1 text-xs font-semibold tracking-wider cursor-pointer select-none">
            ENGLISH
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5 7l5 5 5-5H5z" />
            </svg>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden p-2 text-gray-700 bg-transparent border-none cursor-pointer flex flex-col justify-center"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-current mb-1.5 transition-all duration-300 origin-center ${
              open ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-current mb-1.5 transition-all duration-300 ${
              open ? "opacity-0 scale-x-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-current transition-all duration-300 origin-center ${
              open ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      <div
        className={`lg:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-4 pt-2">
          {menu.map((l) => (
            <a
              key={l}
              href="#"
              className="block py-3 text-xs font-semibold tracking-widest text-gray-700 border-b border-gray-100 hover:text-[#1a3fa0] no-underline transition-colors last:border-b-0"
            >
              {l}
            </a>
          ))}
          <div className="flex gap-5 pt-3 text-xs font-semibold tracking-wider text-gray-500">
            <span className="cursor-pointer hover:text-gray-800 transition-colors">
              IND ▾
            </span>
            <span className="cursor-pointer hover:text-gray-800 transition-colors">
              ENGLISH ▾
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
