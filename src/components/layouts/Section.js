import React from 'react';
const Section = ({ id, className = "", children }) => {
  return (
    <section 
      id={id} 
      // py-16 is mobile padding, md:py-24 is desktop padding from Figma
      className={`py-16 md:py-24 px-6 md:px-0 overflow-hidden ${className}`}
    >
      <div className="container mx-auto max-w-7xl w-full">
        {children}
      </div>
    </section>
  );
};

export default Section;