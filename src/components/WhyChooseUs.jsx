import React, { useState } from "react";
import { motion } from "framer-motion";
import EditableText from "./EditableText";

const WhyChooseUs = () => {
  const [heading, setHeading] = useState("Why Choose us");
  const [description, setDescription] = useState(
    "Choose us, the specialty manufacturer for ladies wear, for our exceptional quality, unique designs, and attention to detail. Our commitment to customer satisfaction, competitive pricing, and timely delivery makes us the ideal choice for all your ladies wear needs."
  );

  return (
    <section className="relative min-h-screen py-20 bg-primary text-white overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-16 min-h-[80vh]">
        {/* Left: Diamond Grid Images */}
        <div className="w-full lg:w-1/2 relative  md:h-[800px] h-[500px] flex items-center justify-center">
          <div className="relative z-50 w-[420px] h-[420px] md:w-[720px] md:h-[720px]">
            {/* Diamond Border Outline */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 500 500"
            >
              {/* Outer diamond path */}
              <path
                d="M 250 20 L 470 250 L 250 480 L 30 250 Z"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeDasharray="10,5"
              />
              {/* Connection lines to corners */}
              <line
                x1="250"
                y1="20"
                x2="150"
                y2="0"
                stroke="white"
                strokeWidth="2"
              />
              <line
                x1="470"
                y1="250"
                x2="500"
                y2="200"
                stroke="white"
                strokeWidth="2"
              />
              <line
                x1="250"
                y1="480"
                x2="350"
                y2="500"
                stroke="white"
                strokeWidth="2"
              />
              <line
                x1="30"
                y1="250"
                x2="0"
                y2="300"
                stroke="white"
                strokeWidth="2"
              />

              {/* Corner dots */}
              <circle cx="150" cy="0" r="6" fill="white" />
              <circle cx="500" cy="200" r="6" fill="white" />
              <circle cx="350" cy="500" r="6" fill="white" />
              <circle cx="0" cy="300" r="6" fill="white" />
            </svg>

            {/* Top Small Diamond */}
            <motion.div
              initial={{ y: -50, opacity: 0, rotate: 45 }}
              whileInView={{ y: 0, opacity: 1, rotate: 45 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="absolute top-5 left-1/2 transform -translate-x-1/2 w-52 md:w-74 h-52 md:h-74 bg-white overflow-hidden border-2 border-white shadow-xl rounded-2xl"
              style={{ transform: "translateX(-50%) rotate(45deg)" }}
            >
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop"
                alt="Fashion 2"
                className="w-full h-full object-cover rounded-lg"
                style={{ transform: "rotate(-45deg) scale(1.4)" }}
              />
            </motion.div>

            {/* Bottom Small Diamond */}
            <motion.div
              initial={{ y: 50, opacity: 0, rotate: 45 }}
              whileInView={{ y: 0, opacity: 1, rotate: 45 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="absolute bottom-5 left-1/2 transform -translate-x-1/2 w-32 md:w-64 h-32 md:h-64 bg-white overflow-hidden border-2 border-white shadow-xl rounded-2xl"
              style={{ transform: "translateX(-50%) rotate(45deg)" }}
            >
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop"
                alt="Fashion 3"
                className="w-full h-full object-cover rounded-lg"
                style={{ transform: "rotate(-45deg) scale(1.4)" }}
              />
            </motion.div>

            {/* Left Small Diamond */}
            <motion.div
              initial={{ x: -50, opacity: 0, rotate: 45 }}
              whileInView={{ x: 0, opacity: 1, rotate: 45 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="absolute top-1/2 left-5 transform -translate-y-1/2 w-24 md:w-34 h-24 md:h-34 bg-white overflow-hidden border-2 border-white shadow-xl rounded-2xl"
              style={{ transform: "translateY(-50%) rotate(45deg)" }}
            >
              <img
                src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=1000&auto=format&fit=crop"
                alt="Fashion 4"
                className="w-full h-full object-cover rounded-lg"
                style={{ transform: "rotate(-45deg) scale(1.4)" }}
              />
            </motion.div>

            {/* Right Small Diamond */}
            <motion.div
              initial={{ x: 50, opacity: 0, rotate: 45 }}
              whileInView={{ x: 0, opacity: 1, rotate: 45 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="absolute top-1/2 right-5 transform -translate-y-1/2 w-24 md:w-34 h-24 md:h-34 bg-white overflow-hidden border-2 border-white shadow-xl rounded-2xl"
              style={{ transform: "translateY(-50%) rotate(45deg)" }}
            >
              <img
                src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop"
                alt="Fashion 5"
                className="w-full h-full object-cover rounded-lg"
                style={{ transform: "rotate(-45deg) scale(1.4)" }}
              />
            </motion.div>
          </div>
        </div>

        {/* Right: Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2"
        >
          <EditableText
            initialText={heading}
            onSave={setHeading}
            as="h2"
            className="text-5xl lg:text-8xl font-bold mb-8"
            inputClassName="text-5xl lg:text-6xl font-bold text-white bg-white/10"
          />

          <EditableText
            initialText={description}
            onSave={setDescription}
            as="p"
            className="text-white/90 leading-relaxed text-lg"
            inputClassName="text-white text-lg w-full p-4"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
