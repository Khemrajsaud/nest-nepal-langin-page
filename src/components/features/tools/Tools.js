import React from 'react';
import Image from 'next/image';

const Tools = () => {
  // Data for the Google Workspace icons
  const workspaceIcons = [
    { src: '/images/gmail.png' },
    { src: '/images/drive.png' },
    { src: '/images/meet.png' },
    { src: '/images/calender.png' },
    { src: '/images/chat.png' },
    { src: '/images/gemini.png' },
    { src: '/images/docs.png' },
    { src: '/images/sheets.png' },
    { src: '/images/slides.png' },
    { src: '/images/video.png' },
    { src: '/images/keep.png' },
    { src: '/images/sites.png' },
    { src: '/images/forms.png' },
    { src: '/images/tasks.png' },
    { src: '/images/notebooklm.png' },
    { src: '/images/appsheet.png' },
  ];
  return (
   <section className="py-16 bg-white">
      <div className="max-w-[1306px] mx-auto px-6">
        
        {/* Header from the image */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2 font-helvetica">
            सबै Tools <span className="text-nest-blue">एउटै</span> Platform मा
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-nest-blue mb-10 font-helvetica">
            Google Workspace
          </h3>
          
          {/* Centered quotation button */}
          <button className="inline-flex items-center gap-2 px-8 py-3 bg-white border border-slate-300 rounded-full font-medium hover:bg-slate-50 transition-all">
            Get a quotation <span className="text-lg">↗</span>
          </button>
        </div>

        {/* Icons Grid - No Names, Just Images */}
        <div className="mt-20">
          <p className="text-center font-bold text-xl mb-10 font-helvetica">
            Google Workspace includes:
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-10">
            {workspaceIcons.map((icon, index) => (
              <div key={index} className="transition-transform hover:scale-110">
                <Image 
                  src={icon.src} 
                  alt="workspace tool" 
                  width={48} 
                  height={48} 
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Tools;