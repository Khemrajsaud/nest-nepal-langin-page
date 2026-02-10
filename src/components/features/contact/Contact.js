import React from 'react';
import Image from 'next/image';
import { FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="px-6 md:px-12 lg:px-28 py-10 font-helvetica">
      <div className="max-w-[1306px] mx-auto bg-[#F8F9FA] rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row items-center justify-between border border-slate-100 shadow-sm">
        
        <div className="w-full md:w-1/2 p-8 md:p-16 space-y-6 md:space-y-8 z-10 text-center md:text-left">
          <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4">
            <Image src="/images/gmail.png" alt="Gmail" width={32} height={32} />
            <Image src="/images/drive.png" alt="Drive" width={32} height={32}  />
            <Image src="/images/meet.png" alt="Meet" width={32} height={32} />
            <Image src="/images/chat.png" alt="Chat" width={32} height={32} />
            <Image src="/images/gemini.png" alt="Gemini" width={32} height={32} />
            <Image src="/images/docs.png" alt="Docs" width={32} height={32}  />
          </div>

          {/* Added whitespace-nowrap for lg screens to keep heading on one line */}
          <h2 className="text-2xl md:text-3xl lg:whitespace-nowrap font-bold text-slate-900 leading-tight">
            Prefer to talk to sales directly?
          </h2>

          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl mx-auto md:mx-0">
            तपाईको company को unique requirements अनुसार तयार गरिएको solution सँग efficiency र collaboration maximize गर्नुहोस्
          </p>

          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 pt-2">
            {/* Added whitespace-nowrap and flex-shrink-0 to prevent double-line text */}
            <button className="w-full md:w-auto flex items-center justify-center gap-3 bg-[#FFEBF0] border border-[#F25277]/20 px-5 py-2.5 rounded-2xl hover:bg-[#FFD6E0] transition-all whitespace-nowrap">
               <div className="bg-[#F25277] p-1.5 rounded-full text-white flex-shrink-0">
                <FaWhatsapp size={18} />
              </div>
              <span className="text-[#F25277] font-bold text-sm md:text-base">Message On WhatsApp</span>
            </button>

            <div className="hidden md:block h-10 w-[1px] bg-slate-200" />

            {/* Added whitespace-nowrap to phone number for consistency */}
            <p className="text-slate-900 font-bold whitespace-nowrap">
              Call: <span className="ml-1 text-slate-700">+977 9864333517</span>
            </p>
          </div>
        </div>

        <div className="relative w-full md:w-1/2 flex justify-center md:justify-end items-end h-[350px] md:h-[500px] mt-4 md:mt-0">
          <div className="absolute bottom-0 right-0 w-full h-[90%] md:h-full z-0 pointer-events-none">
            <Image 
              src="/images/rainbowbg 1.png" 
              alt='rainbow background' 
              fill 
              className="object-contain object-bottom md:object-right-bottom" 
            />
          </div>

          <div className="relative z-10 w-[80%] md:w-[90%] md:mr-6">
            <Image 
              src="/images/girl.png" 
              width={500} 
              height={500} 
              alt='Contact sales representative' 
              className="object-contain object-bottom"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;