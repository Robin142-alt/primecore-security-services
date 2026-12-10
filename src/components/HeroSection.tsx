import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export function HeroSection() {
  return (
    <section id="home" className="bg-white py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#71869B]">
              {COMPANY_INFO.name} &middot; {COMPANY_INFO.location}
            </p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#193653] sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              {COMPANY_INFO.slogan}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#273444] sm:text-lg">
              {COMPANY_INFO.heroSupportingStatement}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#193653] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#12283E]"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-md border border-[#DDE3EA] bg-white px-6 py-3.5 text-sm font-semibold text-[#193653] transition-colors hover:border-[#71869B] hover:bg-[#F4F6F8]"
              >
                About Primecore
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#DDE3EA] bg-[#F4F6F8] sm:aspect-[5/4] lg:aspect-[8/9]">
              <Image
                src="/images/hero-security.jpg"
                alt="Uniformed Primecore Security Services officer stationed outside a modern commercial office building in daylight"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
