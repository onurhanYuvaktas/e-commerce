import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import slider1 from "../assets/slider1.jpg";

const slides = [
  {
    id: 1,
    kicker: "SUMMER 2020",
    title: "NEW COLLECTION",
    desc: "We know how large objects will act, but things on a small scale.",
    cta: "SHOP NOW",
    bg: slider1,
  },
  {
    id: 2,
    kicker: "WINTER 2020",
    title: "NEW ARRIVALS",
    desc: "Discover fresh styles and timeless essentials for your wardrobe.",
    cta: "SHOP NOW",
    bg: slider1,
  },
];

function Carousel() {
  const [index, setIndex] = useState(0);
  const active = useMemo(() => slides[index], [index]);

  const prev = () => setIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === slides.length - 1 ? 0 : i + 1));

  return (
    <section className="w-full">
      <div className="relative w-full min-h-[520px] sm:min-h-[620px] lg:min-h-[780px] bg-cover bg-no-repeat 
             bg-position-[30%_center] lg:bg-center"
        style={{
        backgroundImage: `url(${active.bg})`,
      }}
    >
        {/* Content */}
        <div className="relative z-10 mx-auto flex min-h-[520px] sm:min-h-[620px] lg:min-h-[780px] max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex w-full items-center justify-center lg:justify-start py-10 sm:py-14 lg:py-20">
            <div className="max-w-[250px] sm:max-w-[420px] lg:max-w-[560px] text-white text-center lg:text-left mx-auto lg:mx-0">
              <p className="mb-4 text-sm sm:text-base font-bold tracking-[0.1px]">
                {active.kicker}
              </p>

              <h1 className="mb-4 sm:mb-5 lg:mb-6 text-4xl sm:text-5xl lg:text-[58px] leading-tight lg:leading-20 font-bold tracking-[0.2px]">
                {active.title}
              </h1>

              <p className="mb-6 sm:mb-8 text-lg sm:text-xl lg:text-[20px] leading-8 lg:leading-[30px] font-normal max-w-[250px] sm:max-w-[360px] lg:max-w-[376px] mx-auto lg:mx-0">
                {active.desc}
              </p>

              <div className="flex justify-center lg:justify-start">
                <button className="bg-[#2DC071] hover:opacity-90 text-white font-bold text-base sm:text-xl lg:text-[24px] leading-6 lg:leading-8 px-8 sm:px-10 py-4 rounded-[5px] transition-opacity">
                  {active.cta}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Arrows */}
        <button
          onClick={prev}
          className="absolute left-3 sm:left-4 lg:left-10 top-1/2 -translate-y-1/2 text-white z-20"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-10 w-10 sm:h-12 sm:w-12" strokeWidth={1.75} />
        </button>

        <button
          onClick={next}
          className="absolute right-3 sm:right-4 lg:right-10 top-1/2 -translate-y-1/2 text-white z-20"
          aria-label="Next slide"
        >
          <ChevronRight className="h-10 w-10 sm:h-12 sm:w-12" strokeWidth={1.75} />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-5 sm:bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {slides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 sm:h-2 transition-all ${
                i === index ? "w-10 sm:w-[62px] bg-white" : "w-5 sm:w-[31px] bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Carousel;