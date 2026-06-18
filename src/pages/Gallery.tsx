import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X } from 'lucide-react';

// Import all bottle images
import imgBottleHero from '@/src/assets/images/subhan_water_bottle_1781795993480.jpg';
import imgBottleKitchen from '@/src/assets/images/bottle_kitchen_1781796307027.jpg';
import imgBottleNature from '@/src/assets/images/bottle_nature_1781796329744.jpg';
import imgBottleDroplets from '@/src/assets/images/bottle_droplets_1781796367437.jpg';
import imgBottleOffice from '@/src/assets/images/bottle_office_1781796410145.jpg';
import imgBottleCafe from '@/src/assets/images/bottle_cafe_table_1781797259854.jpg';
import imgBottleBeach from '@/src/assets/images/bottle_beach_1781796445977.jpg';

// Import all people/lifestyle images
import imgPersonDrink from '@/src/assets/images/bottle_person_drink_1781796348012.jpg';
import imgGym from '@/src/assets/images/bottle_gym_1781796391309.jpg';
import imgHiker from '@/src/assets/images/bottle_hiker_1781796427487.jpg';
import imgChildDrink from '@/src/assets/images/bottle_child_drink_1781797157831.jpg';
import imgFamilyPicnic from '@/src/assets/images/bottle_family_picnic_1781797180151.jpg';
import imgTrainTravel from '@/src/assets/images/bottle_train_travel_1781797199868.jpg';
import imgFriends from '@/src/assets/images/bottle_friends_outdoor_1781797216986.jpg';
import imgCyclist from '@/src/assets/images/bottle_cyclist_1781797241158.jpg';
import imgKidPlaying from '@/src/assets/images/bottle_kid_playing_1781797281079.jpg';
import imgFamilyDinner from '@/src/assets/images/bottle_family_dinner_1781797298497.jpg';
import imgFamilyHiking from '@/src/assets/images/bottle_family_hiking_1781797328263.jpg';
import imgCityWoman from '@/src/assets/images/bottle_city_woman_1781797349628.jpg';
import imgChildReading from '@/src/assets/images/bottle_child_reading_1781797365754.jpg';
import imgCoupleSunset from '@/src/assets/images/bottle_couple_sunset_1781797386417.jpg';

const GALLERY_IMAGES = [
  { id: 1, url: imgBottleHero, title: "Subhan Water Bottle" },
  { id: 2, url: imgPersonDrink, title: "Enjoying the fresh taste" },
  { id: 3, url: imgFamilyPicnic, title: "Family Picnic Outdoors" },
  { id: 4, url: imgChildDrink, title: "Healthy choice for kids" },
  { id: 5, url: imgBottleNature, title: "Subhan Water in Nature" },
  { id: 6, url: imgGym, title: "Hydration at the Gym" },
  { id: 7, url: imgHiker, title: "Mountain Peak Hydration" },
  { id: 8, url: imgBottleKitchen, title: "Morning routine in the kitchen" },
  { id: 9, url: imgFriends, title: "Sharing moments with friends" },
  { id: 10, url: imgTrainTravel, title: "Travel essentials" },
  { id: 11, url: imgBottleDroplets, title: "Crisp and Cold" },
  { id: 12, url: imgCyclist, title: "Cycling Hydration Break" },
  { id: 13, url: imgKidPlaying, title: "Playing outdoors" },
  { id: 14, url: imgFamilyDinner, title: "Family Dinner Centerpiece" },
  { id: 15, url: imgBottleOffice, title: "Office Desk Companion" },
  { id: 16, url: imgFamilyHiking, title: "Family Hiking Trail" },
  { id: 17, url: imgCityWoman, title: "City Commute" },
  { id: 18, url: imgChildReading, title: "Reading in the Park" },
  { id: 19, url: imgCoupleSunset, title: "Sunset the Beach" },
  { id: 20, url: imgBottleCafe, title: "Cafe Table Display" },
  { id: 21, url: imgBottleBeach, title: "Beachside Hydration" },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="w-full pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="py-16 text-center">
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Our Design Gallery</h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">Explore our collection of premium hydration vessels designed for every lifestyle.</p>
      </div>

      {/* Masonry-ish Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {GALLERY_IMAGES.map((img) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={img.id}
              className="relative group aspect-square rounded-3xl overflow-hidden cursor-pointer"
              onClick={() => setSelectedImage(img.url)}
            >
              <img 
                src={img.url} 
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                <div className="flex flex-col items-center gap-2">
                  <span className="text-white font-medium tracking-wider uppercase text-sm border border-white/30 px-6 py-2 rounded-full">
                    View Detail
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-8 right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage} 
              alt="Preview" 
              className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Best Tips Section */}
      <div className="mt-32 p-10 lg:p-16 bg-white/5 border border-white/10 rounded-[3rem]">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-10 text-center">Best Water Drinking Tips</h2>
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
          {[
            "Drink 8 glasses (about 2 liters) daily as a baseline.",
            "Carry a reusable bottle everywhere as a visual reminder.",
            "Drink a full glass of water immediately after waking up.",
            "Drink water 30 minutes before meals to aid digestion.",
            "Stay consistently hydrated before, during, and after exercise."
          ].map((tip, i) => (
            <div key={i} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors">
              <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-sky-500/20 flex items-center justify-center">
                <Check className="w-4 h-4 text-sky-400" />
              </div>
              <p className="text-gray-300 text-lg">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
