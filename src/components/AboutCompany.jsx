import React from 'react';
import EditableComponent from './EditableComponent';

const AboutCompany = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              About Company
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="prose prose-lg mx-auto text-gray-600">
            <EditableComponent 
              tag="p"
              initialValue="We are a team of passionate designers and developers dedicated to building the web of tomorrow. With years of experience and a commitment to excellence, we deliver solutions that drive results."
              className="text-lg leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            <div className="p-6 bg-gray-50 rounded-xl">
              <h3 className="text-4xl font-bold text-blue-600 mb-2">500+</h3>
              <p className="text-gray-600 font-medium">Projects Completed</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl">
              <h3 className="text-4xl font-bold text-blue-600 mb-2">50+</h3>
              <p className="text-gray-600 font-medium">Team Members</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl">
              <h3 className="text-4xl font-bold text-blue-600 mb-2">10+</h3>
              <p className="text-gray-600 font-medium">Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCompany;
