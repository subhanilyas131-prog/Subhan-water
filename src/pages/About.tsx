import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Droplet, Target, Zap } from 'lucide-react';

import img1 from '@/src/assets/images/bottle_kitchen_1781796307027.jpg';
import img2 from '@/src/assets/images/bottle_nature_1781796329744.jpg';
import img3 from '@/src/assets/images/bottle_person_drink_1781796348012.jpg';
import img4 from '@/src/assets/images/bottle_droplets_1781796367437.jpg';
import img5 from '@/src/assets/images/bottle_gym_1781796391309.jpg';
import img6 from '@/src/assets/images/bottle_office_1781796410145.jpg';
import img7 from '@/src/assets/images/bottle_hiker_1781796427487.jpg';
import img8 from '@/src/assets/images/bottle_beach_1781796445977.jpg';

const SLIDER_IMAGES = [
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8
];

export function About() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDER_IMAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((p) => (p + 1) % SLIDER_IMAGES.length);
  const prevSlide = () => setCurrentSlide((p) => (p - 1 + SLIDER_IMAGES.length) % SLIDER_IMAGES.length);

  return (
    <div className="w-full pb-24">
      {/* Slider Section */}
      <section className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden bg-black">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide}
            src={SLIDER_IMAGES[currentSlide]}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.5, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-bold text-white max-w-2xl leading-tight"
          >
            Crafting the Perfect <br/>
            <span className="text-sky-400">Hydration Vessel</span>
          </motion.h1>
        </div>

        {/* Controls */}
        <div className="absolute bottom-10 right-10 flex gap-4">
          <button onClick={prevSlide} className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 transition-all text-white">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button onClick={nextSlide} className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 transition-all text-white">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 space-y-32">
        
        {/* Story & Mission */}
        <section className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-sky-400 font-medium tracking-widest uppercase text-sm">Our Story</h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold">Born from a simple need.</h3>
            </div>
            <p className="text-gray-400 leading-relaxed text-lg">
              Subhan Water Bottle was founded with a single premise: existing water bottles were either beautifully designed but fragile, or durable but uninspiring. We set out to bridge that gap, creating vessels that look right at home in a boardroom or on a mountain peak.
            </p>
          </div>
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-sky-400 font-medium tracking-widest uppercase text-sm">Our Mission & Vision</h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold">Eliminate single-use plastic.</h3>
            </div>
            <p className="text-gray-400 leading-relaxed text-lg">
              Our vision is a world where single-use plastic bottles are a relic of the past. By designing reusable bottles that people actually want to carry, we're making sustainable hydration the effortless default.
            </p>
          </div>
        </section>

        {/* Info Cards */}
        <section>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold">The Science of Hydration</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 border border-white/10 p-10 rounded-3xl relative overflow-hidden group">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-sky-500/10 rounded-full blur-3xl group-hover:bg-sky-500/20 transition-all" />
              <Zap className="w-10 h-10 text-sky-400 mb-6" />
              <h3 className="text-2xl font-display font-bold mb-4">Benefits of Drinking Water</h3>
              <p className="text-gray-400 leading-relaxed">
                Water is the foundation of life. Proper hydration is essential for cellular function, regulating body temperature, delivering oxygen throughout the body, and cushioning joints. Even mild dehydration can impair energy levels and mood.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 p-10 rounded-3xl relative overflow-hidden group">
               <div className="absolute -right-10 -top-10 w-40 h-40 bg-sky-500/10 rounded-full blur-3xl group-hover:bg-sky-500/20 transition-all" />
              <Target className="w-10 h-10 text-sky-400 mb-6" />
              <h3 className="text-2xl font-display font-bold mb-4">Why Proper Hydration Is Important</h3>
              <p className="text-gray-400 leading-relaxed">
                Consistent intake prevents kidney damage, aids in digestion, and maintains blood pressure. Carrying a reusable bottle acts as a psychological nudge, profoundly increasing your daily baseline water consumption without extra effort.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
