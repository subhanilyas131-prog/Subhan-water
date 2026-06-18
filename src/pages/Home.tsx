import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Droplet, ShieldCheck, HeartPulse, Star } from 'lucide-react';
import subhanBottleImg from '@/src/assets/images/subhan_water_bottle_1781795993480.jpg';

export function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-900/20 to-black/50 z-0" />
        
        {/* Floating Water Drops Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: '-20vh', opacity: 0, scale: Math.random() * 0.5 + 0.5 }}
              animate={{ 
                y: '100vh', 
                opacity: [0, 0.5, 0],
                x: Math.sin(i) * 100
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "linear"
              }}
              className="absolute text-sky-500/30"
              style={{ left: `${Math.random() * 100}%` }}
            >
              <Droplet size={40} className="fill-current" />
            </motion.div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Text Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                <Droplet className="w-4 h-4 text-sky-400" />
                <span className="text-sm font-medium text-sky-100">Pure Hydration, Reimagined</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight tracking-tight">
                Stay Hydrated <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-sky-200">
                  Every Day.
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed">
                Premium water bottles engineered for maximum thermal retention, durability, and health. For Men, Women, and Children.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/product" className="px-8 py-4 bg-sky-500 hover:bg-sky-400 text-black font-semibold rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(14,165,233,0.3)]">
                  Shop Now
                </Link>
                <Link to="/gallery" className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-full transition-all hover:scale-105 active:scale-95 backdrop-blur-sm">
                  Explore Collection
                </Link>
              </div>
            </motion.div>

            {/* Hero Image (Floating Bottle) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative w-[300px] md:w-[400px] aspect-[3/4]">
                <div className="absolute inset-0 bg-sky-500/20 rounded-full blur-[100px] z-0" />
                <motion.img 
                  animate={{ y: [-15, 15, -15] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  src={subhanBottleImg} 
                  alt="Subhan Water Bottle"
                  className="relative z-10 w-full h-full object-cover rounded-[3rem] shadow-2xl shadow-sky-900/20 border border-white/10"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Why Choose Us</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Experience the difference of a truly premium hydration companion.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Premium Material", desc: "18/8 food-grade stainless steel that never rusts or flavors your water." },
              { icon: HeartPulse, title: "Health Focused", desc: "100% BPA and Phthalate-free construction for safe, daily hydration." },
              { icon: Droplet, title: "Vacuum Insulated", desc: "Keeps beverages cold for 24 hours or piping hot for 12 hours." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors group"
              >
                <div className="w-14 h-14 bg-sky-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-sky-400" />
                </div>
                <h3 className="text-xl font-display font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hydration Benefits Parallax-ish */}
      <section className="py-24 bg-gradient-to-b from-black to-sky-950/20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.unsplash.com/photo-1544365558-35aa4afcf11f?auto=format&fit=crop&q=80&w=800" 
                alt="Hydration Lifestyle" 
                className="rounded-[3rem] border border-white/10"
              />
            </motion.div>
            
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-display font-bold leading-tight">Elevate Your Core <br/><span className="text-sky-400">Hydration</span></h2>
              <ul className="space-y-6">
                {[
                  "Boosts energy levels and brain function naturally.",
                  "Maximizes physical performance during workouts.",
                  "Helps maintain healthy, vibrant, and glowing skin.",
                  "Aids in digestion and natural detoxification."
                ].map((benefit, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="mt-1 p-1 bg-sky-500/20 rounded-full">
                      <Droplet className="w-4 h-4 text-sky-400" />
                    </div>
                    <span className="text-gray-300 text-lg">{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-24 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Loved by Thousands</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Sarah J.", review: "Absolutely love the thermal retention. My water stays ice-cold all day even in the summer heat.", rating: 5 },
              { name: "Michael T.", review: "The build quality is incredible. Dropped it twice at the gym and there's not a single dent.", rating: 5 },
              { name: "Emily R.", review: "Bought the kids collection for my son. The leak-proof design actually works. Highly recommend!", rating: 5 }
            ].map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-sky-400 text-sky-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">"{review.review}"</p>
                <div className="font-medium text-sky-400">{review.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
