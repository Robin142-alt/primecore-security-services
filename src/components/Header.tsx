"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { COMPANY_INFO, NAVIGATION_ITEMS } from "@/data/company";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#DDE3EA] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={handleLinkClick}
          className="group flex flex-col focus-visible:rounded-sm"
          aria-label={`${COMPANY_INFO.name} — Home`}
        >
          <span className="text-lg font-bold tracking-[0.12em] text-[#193653] sm:text-xl">
            {COMPANY_INFO.shortName}
          </span>
          <span className="text-[10px] font-semibold tracking-[0.22em] text-[#71869B] transition-colors group-hover:text-[#193653]">
            {COMPANY_INFO.subName}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-7 lg:gap-8">
            {NAVIGATION_ITEMS.map((item) => {
              const isContact = item.href === "#contact";
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={
                      isContact
                        ? "inline-flex items-center justify-center rounded-md bg-[#193653] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#12283E]"
                        : "text-sm font-medium text-[#273444] transition-colors hover:text-[#193653]"
                    }
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#DDE3EA] text-[#193653] transition-colors hover:bg-[#F4F6F8] md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#DDE3EA] bg-white md:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-4 sm:px-6">
            {NAVIGATION_ITEMS.map((item) => {
              const isContact = item.href === "#contact";
              return (
                <li key={item.href} className="border-b border-[#F4F6F8] last:border-b-0">
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className={
                      isContact
                        ? "mt-3 inline-flex w-full items-center justify-center rounded-md bg-[#193653] px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-[#12283E]"
                        : "block py-3.5 text-base font-medium text-[#273444] transition-colors hover:text-[#193653]"
                    }
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
