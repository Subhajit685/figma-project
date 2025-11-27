import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, Share2, Send, ChevronLeft, ChevronRight } from "lucide-react";

const Products = () => {
  const scrollContainerRef = useRef(null);

  const products = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop",
      name: "Product 1",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=1000&auto=format&fit=crop",
      name: "Product 2",
      featured: true,
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=1000&auto=format&fit=crop",
      name: "Product 3",
    },
  ];

  // Scroll to center the featured (middle) product on load
  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const featuredIndex = products.findIndex(p => p.featured);
      if (featuredIndex !== -1) {
        // Calculate scroll position to center the featured product
        const cardWidth = window.innerWidth < 768 ? 280 : 0; // Card width on mobile
        const gap = 24; // gap-6 = 24px
        const scrollPosition = (cardWidth + gap) * featuredIndex - (window.innerWidth / 2) + (cardWidth / 2);
        
        // Scroll to the calculated position
        container.scrollTo({
          left: Math.max(0, scrollPosition),
          behavior: 'smooth'
        });
      }
    }
  }, []);

  return (
    <section
      id="products"
      className="relative min-h-screen py-20 bg-primary text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-28">
          <h2 className="text-4xl lg:text-8xl font-bold">Our Products</h2>
          <a href="#" className="flex items-center gap-2 text-lg md:text-2xl">
            <span className="text-3xl">+</span> View All
          </a>
        </div>

        <div className="relative">
          {/* Navigation Arrows */}
          <button className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-32 z-10 w-44 h-44 flex items-center justify-center text-white hover:bg-white/10 rounded-full transition-colors">
            <ChevronLeft size={100} />
          </button>
          <button className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-32 z-10 w-44 h-44 flex items-center justify-center text-white hover:bg-white/10 rounded-full transition-colors">
            <ChevronRight size={100} />
          </button>

          {/* Products Grid */}
          <div ref={scrollContainerRef} className="flex md:grid md:grid-cols-3 gap-6 items-end md:justify-center overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none pb-4 md:pb-0 px-4 md:px-0 -mx-4 md:mx-0">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`
                  relative rounded-3xl overflow-hidden group 
                  snap-center shrink-0 
                  transition-all duration-500
                  ${
                    product.featured
                      ? "w-[280px] md:w-full aspect-3/5 md:aspect-3/7 z-20 md:scale-105"
                      : "w-[240px] md:w-full aspect-3/5 md:aspect-3/5.5 opacity-80"
                  }
                `}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 overflow-hidden"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"></div>

                {/* Product Label ONLY on featured */}
                {product.featured && (
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-800 font-semibold">
                          Product
                        </span>
                        <div className="flex items-center gap-3">
                          <button className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center hover:scale-110 transition-transform">
                            <Heart
                              size={16}
                              className="text-white fill-white"
                            />
                          </button>
                          <button className="w-8 h-8 rounded-full bg-blue-400 flex items-center justify-center hover:scale-110 transition-transform">
                            <Share2 size={16} className="text-white" />
                          </button>
                          <button className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center hover:scale-110 transition-transform">
                            <Send size={16} className="text-white" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
