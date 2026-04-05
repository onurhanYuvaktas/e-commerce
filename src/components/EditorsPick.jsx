import React from "react";
import men from "../assets/men.jpg";
import women from "../assets/women.jpg";
import accessories from "../assets/accessories.jpg";
import kids from "../assets/kids.jpg";



function CategoryCard({ img, label }) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-gray-100">
      <img
        src={img}
        alt={label}
        className="w-full h-full object-cover"
      />

      <div className="absolute bottom-5 left-5 bg-white px-6 py-3 md:px-10 md:py-4 font-bold tracking-wide text-[#252B42] text-sm md:text-base">
        {label}
      </div>
    </div>
  );
}

function EditorsPick() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-[#252B42] tracking-wide">
            EDITOR’S PICK
          </h2>
          <p className="text-sm font-normal text-[#737373] mt-2">
            Problems trying to resolve the conflict between
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
  
          {/* MEN */}
          <div className="md:col-span-5 h-[500px] md:h-[520px]">
            <CategoryCard img={men} label="MEN" />
          </div>

          {/* WOMEN */}
          <div className="md:col-span-4 h-[500px] md:h-[520px]">
            <CategoryCard img={women} label="WOMEN" />
          </div>

          {/* RIGHT */}
          <div className="md:col-span-3 grid grid-rows-2 gap-6 h-[500px] md:h-[520px]">
            
            <div className="h-full">
              <CategoryCard img={accessories} label="ACCESSORIES" />
            </div>

            <div className="h-full">
              <CategoryCard img={kids} label="KIDS" />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default EditorsPick;