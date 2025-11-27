import React from 'react';
import EditableComponent from './EditableComponent';

const NameSection = () => {
  return (
    <section className="py-16 bg-blue-600 text-white text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4 opacity-90">Meet the Visionary</h2>
        <div className="max-w-2xl mx-auto">
          <EditableComponent 
            tag="h3"
            initialValue="John Doe"
            className="text-4xl md:text-5xl font-bold mb-4 inline-block border-b-2 border-transparent hover:border-white/50 transition-colors"
          />
          <EditableComponent 
            tag="p"
            initialValue="CEO & Founder"
            className="text-xl opacity-80"
          />
        </div>
      </div>
    </section>
  );
};

export default NameSection;
