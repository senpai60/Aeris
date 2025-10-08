import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const wordsData = {
  art: [
    "illustration",
    "concept design",
    "motion frames",
    "digital painting",
    "storyboards",
    "editorial visuals",
  ],
  print: [
    "poster design",
    "packaging",
    "layout systems",
    "brochures",
    "editorial",
    "magazines",
  ],
  product: [
    "UI/UX",
    "app prototypes",
    "3D renders",
    "mockups",
    "interaction design",
    "user testing",
  ],
  strategy: [
    "brand research",
    "positioning",
    "narrative building",
    "content planning",
    "market mapping",
    "growth playbooks",
  ],
  "social media": [
    "campaigns",
    "visual stories",
    "motion edits",
    "shorts",
    "reels",
    "content curation",
  ],
  "& more": [
    "web design",
    "animation",
    "identity",
    "photography",
    "sound design",
    "creative direction",
  ],
};

function HugeLinks() {
  useEffect(() => {
    // On mobile: trigger animation when section is in viewport center
    if (window.innerWidth < 768) {
      document.querySelectorAll(".marquee-container").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0 },
          {
            opacity: 1,
            scrollTrigger: {
              trigger: el,
              start: "top 70%",
              end: "bottom 40%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }
  }, []);

  return (
    <div className="w-full min-h-screen bg-zinc-950 text-white flex flex-col justify-center items-center py-20">
      <div className="w-[90%] md:w-3/4 flex flex-col gap-16">
        {Object.keys(wordsData).map((text, index) => (
          <div
            key={index}
            className="relative text-center group cursor-pointer select-none transition-all duration-700 bg-transparent hover:bg-white marquee-container"
          >
            {/* Base heading */}
            <h1 className="relative font-bold text-5xl sm:text-6xl md:text-8xl capitalize transition-all duration-700 group-hover:text-transparent">
              {text}
            </h1>

            {/* Marquee Layer */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="marquee flex whitespace-nowrap">
                <div className="track flex gap-8 md:gap-12">
                  {wordsData[text].map((word, i) => (
                    <span key={i} className="text-5xl sm:text-6xl md:text-8xl font-bold text-black">
                      {word}
                    </span>
                  ))}
                </div>
                <div className="track flex gap-8 md:gap-12" aria-hidden="true">
                  {wordsData[text].map((word, i) => (
                    <span key={`clone-${i}`} className="text-5xl sm:text-6xl md:text-8xl font-bold text-black">
                      {word}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HugeLinks;
