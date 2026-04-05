import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import slide1 from "../assets/carousel2.png";

const slides = [
  {
    id: 1,
    title: "Vita Classic Product",
    desc: "We know how large objects will act, We know how are objects will act, We know",
    price: "$16.48",
    img: slide1,
  },
];

function Carousel2() {
  const [index, setIndex] = useState(0);

  const prev = () => {
    setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const next = () => {
    setIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const slide = slides[index];

  return (
    <section className="w-full bg-[#2E8B73] relative overflow-hidden">
      
      {/* ARROWS */}
      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 text-white opacity-80 hover:opacity-100 z-10"
      >
        <ChevronLeft size={40} />
      </button>

      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 text-white opacity-80 hover:opacity-100 z-10"
      >
        <ChevronRight size={40} />
      </button>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6  grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
        
        {/* LEFT TEXT */}
        <div className="text-white space-y-6">
          <p className="tracking-widest text-[20px] font-normal opacity-80">
            SUMMER 2020
          </p>

          <h1 className="text-[58px] font-bold leading-20">
            Vita Classic <br /> Product
          </h1>

          <p className="text-sm font-normal md:text-lg opacity-80 max-w-md">
            {slide.desc}
          </p>

          <div className="flex items-center gap-6 pt-2">
            <span className="text-2xl font-semibold">
              {slide.price}
            </span>

            <button className="bg-[#2DC071] px-6 py-3 rounded-md font-semibold hover:opacity-90">
              ADD TO CART
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center lg:justify-end">
          <img
            src={slide.img}
            alt="product"
            className="w-full max-w-md lg:max-w-lg object-contain"
          />
        </div>
      </div>

      {/* DOTS */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`h-1 w-10 rounded-full ${
              i === index ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

export default Carousel2;