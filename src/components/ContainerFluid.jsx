import React from "react";
import heroImage from "../assets/container-fluid-asian.png";

function ContainerFluid() {
  return (
    <section className="w-full bg-white py-10 lg:py-16">
      <div className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center min-h-[500px] lg:min-h-[650px]">
          
          {/* LEFT */}
          <div className="h-full flex items-end justify-center">
            <img
              src={heroImage}
              alt="Hero"
              className="w-full h-full max-h-[650px] object-contain"
            />
          </div>

          {/* RIGHT */}
          <div className="px-6 sm:px-10 lg:px-16 xl:px-24 py-10 flex flex-col gap-6">
            <h5 className="text-[16px] tracking-[0.2em] text-[#BDBDBD] font-bold">
              SUMMER 2020
            </h5>

            <h2 className="text-[40px] font-bold text-[#252B42] leading-tight">
              Part of the Neural
              <br />
              Universe
            </h2>

            <h4 className="font-normal text-[20px] text-[#737373] max-w-md leading-8">
              We know how large objects will act, but things on a small scale.
            </h4>

            <div className="flex items-center gap-4 pt-2">
              <button className="bg-[#2DC071] text-white font-bold text-[14px] px-8 py-3 rounded-md hover:opacity-90">
                BUY NOW
              </button>
 
              <button className="border border-[#2DC071] text-[#2DC071] font-bold text-[14px] px-8 py-3 rounded-md hover:bg-[#2DC071]/10">
                READ MORE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContainerFluid;