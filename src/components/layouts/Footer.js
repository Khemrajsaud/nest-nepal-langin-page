import React from "react";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className=" relative py-10 bg-gradient-to-b from-[#0033CC] to-[#001A66] ">
      <div className="absolute inset-0 flex items-center pointer-events-none z-0 overflow-hidden">
        <h1
          className="whitespace-nowrap text-[3.5rem] md:text-[8rem] font-black text-white/5 md:tracking-[3rem] uppercase select-none leading-none
                 rotate-90 md:rotate-0 scale-[1.3] md:scale-100 transition-all duration-500
                 absolute left-[30%] md:left-auto md:relative md:w-full md:text-center"
        >
          NEST NEPAL
        </h1>
      </div>

      <div className="px-6 md:px-12 relative z-10 h-full flex flex-col justify-between flex-grow">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-0">
          <div className="flex justify-start">
            <Image
              src="/images/nest-nepal.png"
              alt="Nest Nepal Logo"
              width={180}
              height={50}
             
            />
          </div>

          <div className="text-white text-sm md:text-right space-y-1.5 opacity-80">
            <p className="font-bold text-base">Nepal</p>
            <p>Call us : +977 986-160-1174</p>
            <p>Kupondole, Lalitpur, Nepal</p>
            <p>support@nestsms.com</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-end justify-between pt-8 mt-24 md:mt-32 gap-8 md:gap-0">
          <div className="space-y-4">
            <p className="text-white ">Google Workspace</p>

            <div className="flex flex-col gap-3 text-white/70 text-sm md:hidden">
              <a href="#" className=" transition-all">
                Why google workspace?
              </a>
              <a href="#" className=" transition-all">
                Pricing
              </a>
              <a href="#" className=" transition-all">
                Testimonials
              </a>
              <a
                href="#"
                className="font-bold text-white flex items-center gap-1"
              >
                Get A Quotation ↗
              </a>
            </div>
          </div>

          <div className="hidden flex md:flex item-center  gap-8 text-white/80 text-sm">
            <a href="#" className=" transition-colors">
              Why google workspace?
            </a>
            <a href="#" className=" transition-colors">
              Pricing
            </a>
            <a href="#" className=" transition-colors">
              Testimonials
            </a>
            <a href="#">
              Get A Quotation <span className="text-lg">↗</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
