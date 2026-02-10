import React from 'react';
import Image from 'next/image';

const Services = () => {
  const solutions = [
    {
      title: "For enterprise",
      desc: "Secure collaboration tools for enterprise, with premium AI and enterprise-grade security built in for all the ways work is changing.",
      img: "/images/picture.png",
    },
    {
      title: "For small business",
      desc: "Tools for small businesses that help teams and individuals with everyday tasks like scheduling appointments and email marketing.",
      img: "/images/small-business.png",
    },
    {
      title: "For new business",
      desc: "Essentials tools for new businesses and startups, including business email domains, online file sharing and storage, and more.",
      img: "/images/new-business.png",
    },
  ];

  return (
    /* Changed mx-28 to responsive px-6 md:px-12 lg:px-28 to prevent mobile layout breakage */
    <section className="py-16 md:py-24 bg-white font-helvetica px-6 md:px-12 lg:px-28">
      <div className="max-w-[1306px] mx-auto">
        
        {/* Header Section - Text scales down on mobile */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-2 md:mb-4">
            Solutions for businesses,
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-nest-blue mb-6 md:mb-8">
            साना देखि ठूला सबैका लागि
          </h3>
          <p className="text-base md:text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed">
            No matter the size, Google Workspace ले तपाईको business को सबै needs पूरा गर्छ
          </p>
        </div>

        {/* Three Cards Grid - Stays 1 column on mobile, 3 columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {solutions.map((item, index) => ( 
            <div key={index} className="flex flex-col group">
              
              {/* Image Container with responsive border-radius */}
              <div className="relative w-full aspect-[4/3] mb-6 md:mb-8 bg-[#F8F9FA] border border-slate-200 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden transition-transform duration-300 group-hover:scale-[1.02]">
                <Image 
                  src={item.img} 
                  alt={item.title} 
                  fill 
                  className="object-cover" 
                />
              </div>

              {/* Text Content - Center aligned on all screens */}
              <div className="text-center px-2">
                <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 md:mb-4">
                  {item.title}
                </h4>
                <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;