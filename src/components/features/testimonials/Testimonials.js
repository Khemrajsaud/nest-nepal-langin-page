import React from "react";
import Image from "next/image";
import { pricingData } from "@/components/data/Data";

const Testimonials = () => {
  const { plan, sections } = pricingData;
  
  return (
   
    <div className="max-w-[1306px] mx-auto px-6 md:px-10 lg:px-28 font-helvetica overflow-hidden">
      
  
      <div className="mt-16 text-center">
        <p className="text-gray-700 text-xl md:text-2xl font-medium">
          Trusted by 1,000+ Nepali businesses on their growth journey
        </p>
        <p className="text-blue-600 text-xl md:text-2xl font-medium mt-1">
          अब तपाईंको team तयार छ?
        </p>

    
        <div className="grid grid-cols-3 lg:grid-cols-8 md:grid-cols-8 gap-4 mt-10 items-center justify-items-center">
  {[1, 2, 3, 4, 5, 6, 7, 8].map((num, index) => (
    <div 
      key={num} 
      className={`${index >= 3 ? 'hidden lg:block' : 'block'}`}
    >
      <Image
        src={`/images/image ${num}.png`}
        alt="brand logo"
        width={80}
        height={50}
        className="object-contain"
      />
    </div>
  ))}
</div>
      </div>

  
      <div className="mt-24 space-y-4">
        <h1 className="text-center text-3xl md:text-5xl font-medium leading-tight">
          के <span className="text-nest-blue">Google Workspace</span> तपाईंको
        </h1>
        <h1 className="text-center text-3xl md:text-5xl font-medium leading-tight">
          business growth <span className="text-blue-600">को लागि</span> best fit <span className="text-blue-600">हो?</span>
        </h1>
        <div className="text-center text-neutral-800 text-lg md:text-2xl font-medium pt-4">
          <p>Tailored Plans तपाईंको Online Presence को हरेक पहलुलाई</p>
          <p>Elevate र Empower गर्न।</p>
        </div>
        
 
        <div className="flex justify-center mt-8">
          <Image
            src="/images/googleimage1.png"
            alt="Workspace tools"
            width={300}
            height={100}
            className="w-full max-w-[400px] object-contain"
          />
        </div>
      </div>


      <div className="mt-20 mb-20 bg-white border border-slate-100 rounded-3xl shadow-sm p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

  
          <div className="lg:col-span-4 lg:border-r border-slate-200 lg:pr-12">
            <h2 className="text-2xl font-bold mb-6">{plan.name}</h2>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-5xl font-bold text-slate-900">{plan.price}</span>
              <div className="relative">
                <span className="text-gray-400 text-2xl font-light">{plan.oldPrice}</span>
                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-red-500 rotate-[-15deg]" />
              </div>
            </div>

            <p className="text-slate-500 mb-8 leading-relaxed">
              {plan.description}
            </p>

            <button className="w-full md:w-auto flex items-center justify-center gap-3 bg-[#FFEBF0] border border-nest-pink/30 text-nest-pink px-8 py-3 rounded-2xl font-bold hover:bg-[#FFD6E0] transition-all">
              <Image src={plan.buttonIcon} width={20} height={20} alt="whatsapp" />
              {plan.buttonText}
            </button>
          </div>

   
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {sections.map((section, index) => (
              <div key={index}>
                <h4 className="font-bold text-slate-900 mb-4 tracking-wide text-sm uppercase">
                  {section.title}
                </h4>
                <ul className="space-y-4">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-slate-700">
                      <div className="w-6 flex-shrink-0">
                        <img src={item.icon} alt="icon" className="w-5 h-5 object-contain" />
                      </div>
                      <span className="text-sm md:text-base font-medium">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Testimonials;