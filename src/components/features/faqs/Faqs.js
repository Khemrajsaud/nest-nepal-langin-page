import React from 'react'
import { FiChevronDown } from "react-icons/fi";

const Faqs = () => {
  const faqs = [
    "Is Google Workspace compatible with my current email client?",
    "Can I transfer my current Google Workspace account to Nest Nepal?",
    "Are there any fees for transferring a domain to Nest Nepal?",
    "Are there any hidden charges for Nest Nepal Customers?",
    "What all does Gsuite productivity suite include?"
  ];

  return (
    /* Changed py-24 to py-12 on mobile for better spacing */
    <section className="py-12 md:py-24 bg-white font-helvetica max-w-[1100px] mx-auto px-6 md:px-8">
      
      {/* FAQ Header - Scales text-3xl to text-5xl */}
      <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 md:mb-20 text-slate-900 leading-tight">
        Frequently Asked Questions <span className="text-[#4285F4]">(FAQs)</span>
      </h2>

      {/* Accordion List Container */}
      <div className="border-t border-slate-200">
        {faqs.map((faq, index) => (
          <div key={index} className="border-b border-slate-200">
            {/* Reduced py-10 to py-6 on mobile to match mobile fidelity */}
            <div className="flex items-center justify-between py-6 md:py-10 cursor-pointer group transition-all gap-4">
              <h3 className="text-base md:text-xl font-medium text-slate-800 group-hover:text-[#4285F4] leading-snug">
                {faq}
              </h3>
              {/* Chevron Icon remains fixed size but aligned */}
              <FiChevronDown className="flex-shrink-0 text-slate-400 text-lg md:text-xl group-hover:text-[#4285F4] transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Faqs