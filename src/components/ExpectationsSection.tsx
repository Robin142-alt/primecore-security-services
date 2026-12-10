import { Check } from "lucide-react";
import { EXPECTATION_GROUPS, EXPECTATIONS_INTRO } from "@/data/company";

export function ExpectationsSection() {
  return (
    <section
      id="expectations"
      aria-labelledby="expectations-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#71869B]">
            Shared Standards
          </p>
          <h2
            id="expectations-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-[#193653] sm:text-3xl"
          >
            Our Expectations
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#273444] sm:text-lg">
            {EXPECTATIONS_INTRO}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-3 lg:gap-8">
          {EXPECTATION_GROUPS.map((group) => (
            <section
              key={group.id}
              aria-labelledby={`expectation-${group.id}`}
              className="flex flex-col rounded-lg border border-[#DDE3EA] bg-[#F4F6F8]/60 p-7"
            >
              <div className="border-b border-[#DDE3EA] pb-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#71869B]">
                  {group.audience}
                </p>
                <h3
                  id={`expectation-${group.id}`}
                  className="mt-2 text-xl font-bold text-[#193653]"
                >
                  {group.title}
                </h3>
              </div>

              <ul className="mt-5 space-y-3.5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#193653] ring-1 ring-[#DDE3EA]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm leading-relaxed text-[#273444] sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
