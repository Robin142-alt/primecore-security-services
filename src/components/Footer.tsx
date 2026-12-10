"use client";

import { useSyncExternalStore } from "react";
import {
  COMPANY_INFO,
  CONTACT_PLACEHOLDERS,
  NAVIGATION_ITEMS,
} from "@/data/company";

const emptySubscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    getClientYear,
    getServerYear
  );

  return (
    <footer className="border-t border-[#DDE3EA] bg-white">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-base font-bold tracking-[0.12em] text-[#193653]">
              {COMPANY_INFO.shortName}
            </p>
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#71869B]">
              {COMPANY_INFO.subName}
            </p>
            <p className="mt-4 text-sm font-semibold text-[#193653]">
              {COMPANY_INFO.slogan}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#71869B]">
              Professional corporate and institutional security services operating in {COMPANY_INFO.location}.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#71869B]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-[#273444] transition-colors hover:text-[#193653]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#71869B]">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#273444]">
              {CONTACT_PLACEHOLDERS.map((item) => (
                <li key={item.id}>
                  <span className="font-medium text-[#193653]">{item.label}: </span>
                  <span className="text-[#71869B]">{item.placeholder}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#DDE3EA] pt-6 text-xs text-[#71869B] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>{COMPANY_INFO.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
