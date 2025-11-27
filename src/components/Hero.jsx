import React, { useState } from "react";
import { Phone, Mail, MapPin, Printer, MessageSquare } from "lucide-react";
import EditableText from "./EditableText";

const Hero = () => {
  const [businessName, setBusinessName] = useState("Business Name");

  return (
    <section className="relative w-full h-screen overflow-hidden bg-white">
      {/* Main Container */}
      <div className="relative w-full h-full">
        {/* Angled Card with Background Image - Top Left */}
        <div
          className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-br-[100px]"
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=3271&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Clothing Store"
            className="w-full h-full object-cover"
          />
          {/* <div className="absolute inset-0 bg-linier-to-br from-black/50 to-black/20"></div> */}

          {/* Logo - Top Left Corner */}
          <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-xs p-4 rounded-lg">
            <p className="text-white text-sm font-bold">LOGO.</p>
            <p className="text-white/70 text-xs">png</p>
          </div>

          {/* Business Name - Editable, Rotated */}
          <div className="absolute z-100 top-[35%] md:top-[55%] left-3 md:left-6 lg:left-28 transform -rotate-44 md:-rotate-14">
            <EditableText
              initialText={businessName}
              onSave={setBusinessName}
              as="h2"
              className="text-[50px] md:text-[100px] font-bold text-white leading-none"
              inputClassName="text-[50px] md:text-[100px] font-bold text-white bg-black/30 border-2 border-white/50 rounded px-2"
            />
          </div>

          <div className="w-full h-full bg-linear-to-t from-black to-black/0 absolute bottom-0 z-50" />
        </div>

        {/* White Angled Ribbon - Overlapping */}
        {/* <div
          className="absolute -left-10 md:-left-10 md:top-[87%] top-[89%] w-[180vw] md:w-[110vw] h-16 md:h-20 bg-white shadow-xl flex items-center justify-center md:justify-around px-4 md:px-12 overflow-hidden -rotate-44 md:-rotate-36 lg:-rotate-36 xl:-rotate-30 2xl:-rotate-14"
          style={{
            transformOrigin: "left center",
          }}
        >
          {/* Brand Logos - Desktop */}
        {/* <div className="flex items-center gap-1 md:gap-8 lg:gap-14 text-gray-400 text-sm font-medium">
            <span className="text-sm md:text-xl lg:text-2xl font-bold">TIME</span>
            <div className="flex text-sm md:text-xl lg:text-2xl font-bold">
              <div className="w-4 h-4 bg-gray-300 rounded-sm text-center">
                B
              </div>
              <div className="w-4 h-4 bg-gray-300 rounded-sm text-center">
                B
              </div>
              <div className="w-4 h-4 bg-gray-300 rounded-sm text-center">
                C
              </div>
            </div>
            <span className="text-sm md:text-xl lg:text-2xl font-bold italic">
              The New York Times
            </span>
            <span className="text-sm md:text-xl lg:text-2xl font-bold">TIME</span>
          </div>


          <div className="flex md:hidden items-center gap-4 text-gray-400 text-sm font-medium">
            <span className="text-sm md:text-xl lg:text-2xl font-bold">TIME</span>
          </div>


          <div className="flex items-center gap-2 md:gap-3">
            <button className="px-4 md:px-8 py-2 md:py-3 bg-linear-to-r from-purple-400 to-purple-600 text-white border text-xs md:text-sm font-normal hover:bg-purple-700 transition-colors">
              Subscribed
            </button>

            <button className="px-4 md:px-8 py-2 md:py-3 bg-white border text-xs md:text-sm border-purple-600 text-purple-600 font-normal hover:bg-purple-50 transition-colors">
              Message
            </button>
          </div>
        </div> */}

        {/* Red Section - Bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[60%] bg-primary"
          style={{
            clipPath: "polygon(0 90%, 100% 0, 100% 100%, 0 100%)",
          }}
        >
          <div className="container mx-auto h-full flex items-center justify-between px-4 md:px-16 pt-16">
            {/* Large R Watermark */}
            <div className="absolute left-[25%] md:left-[66%] top-[75%] md:top-[60%] -translate-y-1/2 text-[80px] md:text-[200px] font-bold text-white/30 leading-none pointer-events-none">
              R
            </div>

            <p className="absolute left-[30%] md:left-[68%] top-[75%] md:top-[60%] -translate-y-1/2 text-white text-sm md:text-lg font-semibold mb-4">
              Reach us
            </p>

            {/* Right: Reach Us */}
            <div className="text-white relative z-10 top-20 md:top-10 space-y-3 md:space-y-4 left-[48%] md:left-[85%]">
              {/* Center: Stats */}
              <div className="flex items-center gap-6 md:gap-12 text-white relative z-10">
                <div className="text-center">
                  <p className="text-lg md:text-4xl font-bold">13.6K</p>
                  <p className="text-[10px] md:text-sm opacity-90">
                    Subscribers
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-lg md:text-4xl font-bold">256</p>
                  <p className="text-[10px] md:text-sm opacity-90">Post</p>
                </div>
              </div>

              <div className="flex items-center gap-2 md:gap-3">
                <button className="w-8 md:w-11 h-8 md:h-11 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors backdrop-blur-sm">
                  <MessageSquare
                    size={16}
                    className="text-white md:w-5 md:h-5"
                  />
                </button>
                <button className="w-8 md:w-11 h-8 md:h-11 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors backdrop-blur-sm">
                  <Phone size={16} className="text-white md:w-5 md:h-5" />
                </button>
                <button className="w-8 md:w-11 h-8 md:h-11 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors backdrop-blur-sm">
                  <Mail size={16} className="text-white md:w-5 md:h-5" />
                </button>
                <button className="w-8 md:w-11 h-8 md:h-11 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors backdrop-blur-sm">
                  <MapPin size={16} className="text-white md:w-5 md:h-5" />
                </button>
                <button className="w-8 md:w-11 h-8 md:h-11 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors backdrop-blur-sm">
                  <Printer size={16} className="text-white md:w-5 md:h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
