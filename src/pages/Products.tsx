import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

// Import images
import imgOffice from '@/src/assets/images/bottle_lux_office_1781798081207.jpg';
import imgWomen from '@/src/assets/images/bottle_lux_women_1781798101705.jpg';
import imgGym from '@/src/assets/images/bottle_lux_gym_1781798118115.jpg';
import imgTravel from '@/src/assets/images/bottle_lux_travel_1781798134198.jpg';
import imgRacing from '@/src/assets/images/bottle_lux_racing_1781798153196.jpg';
import imgChildren from '@/src/assets/images/bottle_lux_children_1781798172905.jpg';
import imgMen from '@/src/assets/images/bottle_lux_men_1781798190560.jpg';
import imgGlass from '@/src/assets/images/bottle_lux_glass_1781798208397.jpg';
import imgSteel from '@/src/assets/images/bottle_lux_steel_1781798270669.jpg';
import imgSmart from '@/src/assets/images/bottle_lux_smart_1781798292588.jpg';
import imgInfused from '@/src/assets/images/bottle_lux_infused_1781798309355.jpg';
import imgCopper from '@/src/assets/images/bottle_lux_copper_1781798333639.jpg';
import imgCrystal from '@/src/assets/images/subhan_water_bottle_1781795993480.jpg';
import imgDrops from '@/src/assets/images/bottle_droplets_1781796367437.jpg';
import imgCafe from '@/src/assets/images/bottle_cafe_table_1781797259854.jpg';

interface Product {
  id: string;
  name: string;
  capacity: string;
  material: string;
  desc: string;
  price: number;
  image: string;
}

const mockProducts: Product[] = [
  { id: '1', name: 'Subhan Office Elite', capacity: '750ml', material: 'Stainless Steel', desc: 'Sleek & modern perfect for the office desk.', price: 14.99, image: imgOffice },
  { id: '2', name: 'Subhan Rose Elegance', capacity: '500ml', material: 'Stainless Steel', desc: 'Slim, chic rose gold design for everyday elegant hydration.', price: 12.99, image: imgWomen },
  { id: '3', name: 'Subhan Gym Titan', capacity: '1200ml', material: 'Tritan', desc: 'Rugged shaker-style, built for the toughest workouts.', price: 9.99, image: imgGym },
  { id: '4', name: 'Subhan Travel Voyager', capacity: '1000ml', material: 'Vacuum Steel', desc: 'Premium thermos with carrying loop for globetrotters.', price: 16.99, image: imgTravel },
  { id: '5', name: 'Subhan Racing Aero', capacity: '600ml', material: 'BPA-Free Flex', desc: 'Aerodynamic athletic squeeze bottle for high-speed racing.', price: 8.99, image: imgRacing },
  { id: '6', name: 'Subhan Kids Play', capacity: '400ml', material: 'Safe Silicone', desc: 'Colorful, durable and safe hydration for active children.', price: 10.99, image: imgChildren },
  { id: '7', name: 'Subhan Tactical Men', capacity: '1000ml', material: 'Carbon Steel', desc: 'Matte black rugged design for the modern tactical man.', price: 18.99, image: imgMen },
  { id: '8', name: 'Subhan Zen Glass', capacity: '600ml', material: 'Borosilicate Glass', desc: 'Luxury transparent glass with a premium bamboo wood lid.', price: 15.99, image: imgGlass },
  { id: '9', name: 'Subhan Classic Steel', capacity: '800ml', material: '18/8 Steel', desc: 'The eternal classic, simple, large, and perfectly insulated.', price: 11.99, image: imgSteel },
  { id: '10', name: 'Subhan Smart Connect', capacity: '500ml', material: 'Steel & LCD', desc: 'Features a digital temperature display top for perfect sips.', price: 24.99, image: imgSmart },
  { id: '11', name: 'Subhan Fruit Infuse', capacity: '700ml', material: 'Tritan', desc: 'Elegant clear bottle designed with an internal fruit infuser.', price: 12.99, image: imgInfused },
  { id: '12', name: 'Subhan Royal Copper', capacity: '900ml', material: '100% Copper', desc: 'Luxurious polished copper surface with Ayurvedic benefits.', price: 22.99, image: imgCopper },
  { id: '13', name: 'Subhan Pure Crystal', capacity: '500ml', material: 'Clear Poly', desc: 'An astoundingly clear classic bottle for pristine hydration.', price: 7.99, image: imgCrystal },
  { id: '14', name: 'Subhan Chill Drop', capacity: '750ml', material: 'Frosted Glass', desc: 'Iced matte finish that captures a cinematic feeling of chill.', price: 14.99, image: imgDrops },
  { id: '15', name: 'Subhan Cafe Chic', capacity: '450ml', material: 'Ceramic/Glass', desc: 'Beautiful companion for your aesthetic cafe table reads.', price: 13.99, image: imgCafe },
];

export function Products() {
  const [search, setSearch] = useState("");

  const filteredProducts = mockProducts.filter(p => {
    return p.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="w-full pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
      
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Our Collection</h1>
          <p className="text-gray-400">Discover the perfect hydration companion.</p>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-sky-500 transition-colors text-sm"
            />
          </div>
          <button className="p-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors">
            <SlidersHorizontal className="w-4 h-4 text-gray-300" />
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {filteredProducts.map((product) => (
          <motion.div 
            layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              key={product.id}
              className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 transition-all duration-300 flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden bg-black/50 p-6 flex flex-col">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display font-bold text-lg">{product.name}</h3>
                  <span className="font-medium text-sky-400">${product.price.toFixed(2)}</span>
                </div>
                
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-4 font-mono">
                  <span>{product.capacity}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-600" />
                  <span>{product.material}</span>
                </div>
                
                <p className="text-sm text-gray-400 mb-6 flex-1">{product.desc}</p>
                
                <button className="w-full py-3 bg-sky-500/10 hover:bg-sky-500 text-sky-400 hover:text-black hover:shadow-[0_0_15px_rgba(14,165,233,0.4)] border border-sky-500/20 hover:border-sky-500 rounded-xl font-medium transition-all flex items-center justify-center gap-2 group/btn">
                  <ShoppingCart className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                  Add To Cart
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      {filteredProducts.length === 0 && (
        <div className="text-center py-24 text-gray-500">
          No products found matching your criteria.
        </div>
      )}

    </div>
  );
}
