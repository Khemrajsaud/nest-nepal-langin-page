import React from "react";
import Image from "next/image";

const Hero = () => {
  return (
   
    <div className="max-w-[1306px] mx-auto px-6 md:px-10 lg:px-28 pt-10 font-helvetica overflow-hidden">
      <div>
        <h1 className="text-center text-nest-blue text-3xl md:text-5xl font-medium">
          Google Workspace
        </h1>
        <div className="my-5">
          <Image
            src="/images/googleimage.png"
            alt="line"
            width={170}
            height={170}
            className="mx-auto pt-4"
          />
        </div>

        <div className="space-y-4 md:space-y-6 ">
       
          <h1 className="text-3xl md:text-4xl font-medium text-center leading-tight">
            <span className="text-nest-blue">किन केही</span> Businesses efficiently{" "}
            <span className="text-nest-blue">चल्छन्, र केही </span>
          </h1>
          <h1 className="text-3xl md:text-4xl font-medium text-center leading-tight">
            daily operations मै struggle{" "}
            <span className="text-nest-blue">गर्छन्?</span>
          </h1>
          
          <p className="text-center text-slate-600 text-sm md:text-base max-w-2xl mx-auto">
            Reason luck, ads वा team size होइन. Reason हो right partner with right tools.
          </p>

          <Image
            src="/images/discount.png"
            alt="line"
            width={150}
            height={150}
            className="mx-auto pt-4"
          />

          <div className="text-center text-sm md:text-base">
            <p>Everything Your Business Needs to Work Smarter. A complete Google </p>
            <p>Workspace setup done right by Nest Nepal.</p>
          </div>

    
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <button className="w-full sm:w-auto rounded-full bg-nest-pink px-8 py-2.5 text-white font-medium hover:opacity-90 transition-all">
              15 min · Free Demo
            </button>
            <button className="w-full sm:w-auto rounded-full border border-gray-400 px-8 py-2.5 hover:bg-gray-50 transition-all">
              Get a quotation
            </button>
          </div>
        </div>
      </div>

      <div className="mt-16 md:mt-24">
    
        <div className="relative w-full aspect-video md:aspect-[16/7]">
          <Image 
            src="/images/demo.png" 
            alt="hero" 
            fill
            className="object-contain mx-auto"
            priority
          />
        </div>
        <p className="text-center pt-8 font-medium text-sm md:text-base text-slate-800">
          Get A Free 15 Min Demo · See if it fits your business
        </p>
      </div>
    </div>
  );
};

export default Hero;