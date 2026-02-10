import React from 'react';
import Image from 'next/image';
import { MdArrowOutward } from "react-icons/md";

const Tools = () => {
  const features = [
    {
      title: "Premium AI built-in",
      desc: "Do your best work faster with the Gemini app, NotebookLM, and Gemini in Gmail, Docs, Sheets, and more."
    },
    {
      title: "Tools born in the Cloud",
      desc: "Collaborate in real time, from any device, across tools that are always up-to-date."
    },
    {
      title: "Enterprise-grade security",
      desc: "Protect your emails, files, and meetings with AI-powered security and compliance controls."
    }
  ];

  const workspaceIcons = [
    { src: '/images/gmail.png' },
    { src: '/images/drive.png'},
    { src: '/images/meet.png' },
    { src: '/images/calender.png'},
    { src: '/images/chat.png'},
    { src: '/images/gemini.png'},
    { src: '/images/docs.png' },
    { src: '/images/sheets.png' },
    { src: '/images/slides.png'},
    { src: '/images/video.png'},
    { src: '/images/keep.png'},
    { src: '/images/sites.png'},
    { src: '/images/forms.png'},
    { src: '/images/tasks.png'},
    { src: '/images/notebooKLM.png'},
    { src: '/images/appsheet.png' },
  ];

  return (
    <section className="py-10 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl leading-tight font-bold text-slate-900">
            सबै Tools <span className="text-[#4285F4]">एउटै</span> Platform मा
          </h2>
          <h3 className="text-3xl md:text-5xl leading-tight font-bold text-[#4285F4]">
            Google Workspace
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {features.map((item, idx) => (
            <div key={idx} className="text-center">
              <h4 className="text-2xl font-bold text-slate-800 mb-4">{item.title}</h4>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center mb-24">
          <button className="flex items-center gap-2 px-10 py-3.5 bg-white border border-slate-300 rounded-full text-lg font-medium hover:bg-slate-50 transition-all group">
            Get a quotation 
           <MdArrowOutward/>
          </button>
        </div>

        <div className="text-center">
          <p className="font-bold text-2xl mb-12 text-slate-800">
            Google Workspace includes:
          </p>
          <div className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-16 gap-y-8 gap-x-2 items-end">
            {workspaceIcons.map((icon, index) => (
              <div key={index} className="flex flex-col items-center gap-3">
                <div className="relative w-10 h-10 md:w-12 md:h-12">
                  <Image 
                    src={icon.src} 
                 alt={icon.name}
                    fill
                    className="object-contain"
                  />
                </div>
                
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Tools;