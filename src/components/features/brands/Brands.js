import React from 'react';
import Image from 'next/image';

const Brands = () => {
  const features = [
    {
      title: "Your files, all in one place",
      desc: "Edit and organize Google Docs, Sheets, Slides, Microsoft Office files, and PDFs in real-time. Plus, access over 100 other file types!",
      active: true,
    },
    { title: "Annotate PDFs", active: false },
    { title: "AI-powered search", active: false },
    { title: "Activity view", active: false },
  ];

  return (
    /* Added responsive vertical padding */
    <section className="py-16 md:py-24 bg-white font-helvetica overflow-hidden">
      <div className="max-w-[1306px] mx-auto px-6 lg:px-28">
        
        {/* Header Section - Text scales for mobile fidelity */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-2 md:mb-4">
            Brands using Google Workspace to
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 md:mb-8">
            succeed online, <span className="text-nest-blue">कसरी?</span>
          </h3>
          <p className="text-base md:text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed px-4">
            कसरी teams Google Workspace सँग productivity बढाउँछन् र समय बचत गर्छन्
          </p>
        </div>

        {/* Content Grid - flex-col for mobile, flex-row for desktop */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-16">
          
          {/* Left: Circular Graphic Container */}
          <div className="relative w-full md:w-1/2 aspect-square max-w-[400px] md:max-w-[500px]">
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="relative w-full h-full p-4 md:p-10">
                  <Image 
                    src="/images/Container.png" 
                    alt="Storage hub" 
                    fill 
                    className="object-contain"
                    priority
                  />
               </div>
            </div>
          </div>

          {/* Right: Vertical Feature List */}
          <div className="w-full md:w-1/2 space-y-6 md:space-y-8">
            {features.map((feature, index) => (
              <div key={index} className="group cursor-pointer">
                {/* Responsive border and padding */}
                <div className={`flex items-start gap-4 md:gap-6 border-l-4 pl-4 md:pl-6 transition-all ${
                  feature.active ? 'border-nest-blue' : 'border-slate-100 group-hover:border-slate-300'
                }`}>
                  <div className="py-1">
                    <h4 className={`text-xl md:text-2xl font-bold mb-2 md:mb-3 ${
                      feature.active ? 'text-slate-900' : 'text-slate-400 group-hover:text-slate-600'
                    }`}>
                      {feature.title}
                    </h4>
                    {feature.active && (
                      <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-md">
                        {feature.desc}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Brands;