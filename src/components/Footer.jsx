import React from "react";

const Footer = () => {
  return (
    <footer className="bg-primary py-28 text-white text-center px-4 md:px-0 overflow-hidden">
      <div className="max-w-6xl mx-auto ">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
          alt="Footer Banner"
          className="w-full h-96 object-cover rounded-2xl mb-24 shadow-2xl"
        />
        <h2 className="text-4xl md:text-5xl font-serif italic mb-24">Thank you ! Visit Again</h2>
      </div>
    </footer>
  );
};

export default Footer;
