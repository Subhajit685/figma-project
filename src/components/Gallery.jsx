import React from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle } from "lucide-react";

const Gallery = () => {
  const galleryItems = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
      user: "Jenny Wilson",
      username: "@jennywil",
      caption: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      likes: 26,
      comments: 8,
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop",
      user: "Jenny Wilson",
      username: "@jennywil",
      likes: 0,
      comments: 0,
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop",
      user: "Jenny Wilson",
      username: "@jennywil",
      likes: 0,
      comments: 0,
    },
  ];

  return (
    <section
      id="gallery"
      className="relative min-h-screen py-20 bg-primary text-white"
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-28">
          <h2 className="text-4xl lg:text-8xl font-bold">Our Gallery</h2>
          <a href="#" className="text-lg md:text-2xl">
            View All
          </a>
        </div>

        <div className="grid grid-cols-4 md:grid-cols-3 gap-2 md:gap-8">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`relative rounded-3xl overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 shadow-xl hover:shadow-2xl transition-shadow w-full ${index === 0 ? "col-span-4 h-[50vh]" : "col-span-2 h-[30vh] md:h-[50vh]"} lg:col-span-1`}
            >
              {/* Image MUST be below overlays */}
              <img
                src={item.image}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110 relative z-10"
              />

              {/* User Info Header */}
              <div className="absolute top-0 left-0 z-20 p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-linear-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white font-bold">
                  {item.user.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm text-white">
                    {item.user}
                  </p>
                  <p className="text-xs text-white/60">{item.username}</p>
                </div>
              </div>

              {/* Caption Footer */}
              {item.caption && (
                <div className="absolute bottom-0 left-0 p-4 z-20 w-full bg-black/10 backdrop-blur-sm">
                  <p className="text-lg text-white mb-1">{item.caption}</p>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Heart
                        size={18}
                        className="text-pink-400 fill-pink-400"
                      />
                      <span className="text-sm">{item.likes}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <MessageCircle size={18} className="text-blue-400" />
                      <span className="text-sm">{item.comments}</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
