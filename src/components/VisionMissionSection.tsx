import { Compass, Target } from "lucide-react";
import { MISSION_CONTENT, VISION_CONTENT } from "@/data/company";

export function VisionMissionSection() {
  return (
    <section
      aria-label="Vision and Mission"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <article
            id="vision"
            aria-labelledby="vision-heading"
            className="flex flex-col rounded-lg border border-[#DDE3EA] border-t-4 border-t-[#193653] bg-white p-7 sm:p-9"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#F4F6F8] text-[#193653]">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2
                id="vision-heading"
                className="text-2xl font-bold tracking-tight text-[#193653]"
              >
                {VISION_CONTENT.title}
              </h2>
            </div>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#273444]">
              {VISION_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>

          <article
            id="mission"
            aria-labelledby="mission-heading"
            className="flex flex-col rounded-lg border border-[#DDE3EA] border-t-4 border-t-[#71869B] bg-white p-7 sm:p-9"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#F4F6F8] text-[#193653]">
                <Target className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2
                id="mission-heading"
                className="text-2xl font-bold tracking-tight text-[#193653]"
              >
                {MISSION_CONTENT.title}
              </h2>
            </div>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#273444]">
              {MISSION_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
