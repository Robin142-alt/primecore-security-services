import Image from "next/image";
import { ABOUT_CONTENT } from "@/data/company";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-y border-[#DDE3EA] bg-[#F4F6F8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#DDE3EA] bg-white lg:aspect-[4/5]">
              <Image
                src="/images/about-access-control.jpg"
                alt="Security officer in smart navy uniform overseeing a modern corporate reception and access control environment"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#71869B]">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-[#193653] sm:text-3xl lg:leading-tight"
            >
              {ABOUT_CONTENT.heading}
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#273444]">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
