import React, { useState } from "react";
import EditableText from "./EditableText";

const About = () => {
  const [aboutText, setAboutText] = useState(
    "We are a specialty manufacturer for ladies wear, offering top-quality and trendy fashion. Our focus is on producing high-quality products that are both stylish and comfortable. With a commitment to customer satisfaction, we strive to provide exceptional value in every item we create."
  );

  return (
    <section id="about" className="relative h-screen overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0 flex items-center justify-center gap-4">
        {/* Top Left - Hangers */}
        <div
          className="absolute top-0 left-0 w-full h-full bg-red-500"
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1974&auto=format&fit=crop"
            alt="Clothing Hangers"
            className="w-full h-full object-cover rounded-4xl"
          />
        </div>

        {/* Bottom Right - Guitar and Hangers */}
        <div
          className="absolute bottom-0 right-0 w-full h-full bg-red-500"
          style={{
            clipPath: "polygon(0 100%, 100% 0, 100% 100%, 0 100%)",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1556817411-31ae72fa3ea0?q=80&w=2070&auto=format&fit=crop"
            alt="Guitar and Clothing"
            className="w-full h-full object-cover rounded-4xl"
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-3 md:p-12 w-60 h-60 md:w-full md:h-auto md:max-w-2xl border border-white/30 shadow-2xl">
          <h2 className="text-lg md:text-5xl font-bold text-white mb-3 md:mb-6 text-center uppercase tracking-wide">
            About Company
          </h2>

          <EditableText
            initialText={aboutText}
            onSave={setAboutText}
            as="p"
            className="text-white/90 text-center leading-relaxed mb-3 md:mb-8 text-[10px] md:text-lg"
            inputClassName="text-white text-center w-full p-4 text-lg"
          />

          <div className="flex justify-center">
            <button className="px-8 py-3 text-white font-semibold rounded-full transition-colors shadow-lg">
              We're Hiring
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
