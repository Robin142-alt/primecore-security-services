import Image from "next/image";
import {
  Award,
  CheckCircle2,
  Cpu,
  HeartHandshake,
  Landmark,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { CORE_VALUES, type CoreValue } from "@/data/company";

const VALUE_ICONS: Record<CoreValue["iconName"], LucideIcon> = {
  "shield-check": ShieldCheck,
  award: Award,
  "check-circle": CheckCircle2,
  users: Users,
  cpu: Cpu,
  "heart-handshake": HeartHandshake,
  landmark: Landmark,
};

export function CoreValuesSection() {
  return (
    <section
      id="values"
      aria-labelledby="values-heading"
      className="border-y border-[#DDE3EA] bg-[#F4F6F8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#71869B]">
                Guiding Principles
              </p>
              <h2
                id="values-heading"
                className="mt-3 text-2xl font-bold tracking-tight text-[#193653] sm:text-3xl"
              >
                Our Core Values
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#273444]">
                Every aspect of our security operations in Zambia is shaped by seven foundational values that govern how we serve and protect our clients.
              </p>

              <div className="mt-8 hidden overflow-hidden rounded-lg border border-[#DDE3EA] bg-white lg:block">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/commercial-premises.jpg"
                    alt="Modern commercial premises protected by a uniformed Primecore Security Services officer near the entrance checkpoint"
                    fill
                    sizes="33vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-[#DDE3EA] overflow-hidden rounded-lg border border-[#DDE3EA] bg-white">
              {CORE_VALUES.map((value) => {
                const Icon = VALUE_ICONS[value.iconName];
                return (
                  <li
                    key={value.number}
                    className="flex flex-col gap-4 p-6 transition-colors hover:bg-[#FAFBFD] sm:flex-row sm:items-start sm:gap-6 sm:p-7"
                  >
                    <div className="flex items-center gap-3.5 sm:shrink-0">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#DDE3EA] bg-[#F4F6F8] text-[#193653]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold tracking-[0.16em] text-[#71869B] sm:hidden">
                        {value.number}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-3">
                        <span className="hidden text-xs font-semibold tracking-[0.16em] text-[#71869B] sm:inline">
                          {value.number}
                        </span>
                        <h3 className="text-lg font-semibold text-[#193653]">
                          {value.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-base leading-relaxed text-[#273444]">
                        {value.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
