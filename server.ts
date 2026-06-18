import express from 'express';
import path from 'path';
import cors from 'cors';
import mongoose from 'mongoose';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// MongoDB Connection (Graceful Failure)
let dbConnected = false;
const mongoURI = process.env.MONGODB_URI;

if (mongoURI && mongoURI.startsWith('mongodb+srv://')) {
  mongoose.connect(mongoURI)
    .then(() => {
      console.log('Connected to MongoDB');
      dbConnected = true;
    })
    .catch((err) => {
      console.error('MongoDB connection failed:', err.message);
    });
} else {
  console.log('No realistic MONGODB_URI provided. Running with mock data (in-memory mode) for preview.');
}

// --- Mock Data for Preview if MongoDB is not available ---
const mockProducts = [
  { id: '1', name: 'Subhan Office Elite', capacity: '750ml', material: 'Stainless Steel', desc: 'Sleek & modern perfect for the office desk.', price: 39.99, image: '/src/assets/images/bottle_lux_office_1781798081207.jpg' },
  { id: '2', name: 'Subhan Rose Elegance', capacity: '500ml', material: 'Stainless Steel', desc: 'Slim, chic rose gold design for everyday elegant hydration.', price: 34.99, image: '/src/assets/images/bottle_lux_women_1781798101705.jpg' },
  { id: '3', name: 'Subhan Gym Titan', capacity: '1200ml', material: 'Tritan', desc: 'Rugged shaker-style, built for the toughest workouts.', price: 29.99, image: '/src/assets/images/bottle_lux_gym_1781798118115.jpg' },
  { id: '4', name: 'Subhan Travel Voyager', capacity: '1000ml', material: 'Vacuum Steel', desc: 'Premium thermos with carrying loop for globetrotters.', price: 44.99, image: '/src/assets/images/bottle_lux_travel_1781798134198.jpg' },
  { id: '5', name: 'Subhan Racing Aero', capacity: '600ml', material: 'BPA-Free Flex', desc: 'Aerodynamic athletic squeeze bottle for high-speed racing.', price: 24.99, image: '/src/assets/images/bottle_lux_racing_1781798153196.jpg' },
  { id: '6', name: 'Subhan Kids Play', capacity: '400ml', material: 'Safe Silicone', desc: 'Colorful, durable and safe hydration for active children.', price: 22.99, image: '/src/assets/images/bottle_lux_children_1781798172905.jpg' },
  { id: '7', name: 'Subhan Tactical Men', capacity: '1000ml', material: 'Carbon Steel', desc: 'Matte black rugged design for the modern tactical man.', price: 49.99, image: '/src/assets/images/bottle_lux_men_1781798190560.jpg' },
  { id: '8', name: 'Subhan Zen Glass', capacity: '600ml', material: 'Borosilicate Glass', desc: 'Luxury transparent glass with a premium bamboo wood lid.', price: 32.99, image: '/src/assets/images/bottle_lux_glass_1781798208397.jpg' },
  { id: '9', name: 'Subhan Classic Steel', capacity: '800ml', material: '18/8 Steel', desc: 'The eternal classic, simple, large, and perfectly insulated.', price: 28.99, image: '/src/assets/images/bottle_lux_steel_1781798270669.jpg' },
  { id: '10', name: 'Subhan Smart Connect', capacity: '500ml', material: 'Steel & LCD', desc: 'Features a digital temperature display top for perfect sips.', price: 69.99, image: '/src/assets/images/bottle_lux_smart_1781798292588.jpg' },
  { id: '11', name: 'Subhan Fruit Infuse', capacity: '700ml', material: 'Tritan', desc: 'Elegant clear bottle designed with an internal fruit infuser.', price: 26.99, image: '/src/assets/images/bottle_lux_infused_1781798309355.jpg' },
  { id: '12', name: 'Subhan Royal Copper', capacity: '900ml', material: '100% Copper', desc: 'Luxurious polished copper surface with Ayurvedic benefits.', price: 59.99, image: '/src/assets/images/bottle_lux_copper_1781798333639.jpg' },
  { id: '13', name: 'Subhan Pure Crystal', capacity: '500ml', material: 'Clear Poly', desc: 'An astoundingly clear classic bottle for pristine hydration.', price: 19.99, image: '/src/assets/images/subhan_water_bottle_1781795993480.jpg' },
  { id: '14', name: 'Subhan Chill Drop', capacity: '750ml', material: 'Frosted Glass', desc: 'Iced matte finish that captures a cinematic feeling of chill.', price: 35.99, image: '/src/assets/images/bottle_droplets_1781796367437.jpg' },
  { id: '15', name: 'Subhan Cafe Chic', capacity: '450ml', material: 'Ceramic/Glass', desc: 'Beautiful companion for your aesthetic cafe table reads.', price: 29.99, image: '/src/assets/images/bottle_cafe_table_1781797259854.jpg' },
];

const mockBlogs = [
  { id: '1', title: 'Why Proper Hydration Is Important', short: 'Discover the hidden benefits of keeping your body hydrated.', image: 'https://images.unsplash.com/photo-1544365558-35aa4afcf11f?auto=format&fit=crop&q=80&w=800' },
  { id: '2', title: 'Choosing The Right Water Bottle', short: 'Stainless steel vs glass vs plastic. What is best for you?', image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&q=80&w=800' },
  { id: '3', title: 'Sustainable Bottle Usage', short: 'How reusable bottles help save the ocean and reduce plastic.', image: 'https://images.unsplash.com/photo-1600021665427-0b1a0391d1e4?auto=format&fit=crop&q=80&w=800' },
];

// --- API Routes ---

app.use('/src/assets/images', express.static(path.join(process.cwd(), 'src/assets/images')));

app.get('/api/health', (req, res) => res.json({ status: 'ok', dbConnected }));

// Products API
app.get('/api/products', (req, res) => {
  res.json(mockProducts);
});

// Blog API
app.get('/api/blogs', (req, res) => {
  res.json(mockBlogs);
});

// Auth API (Mock)
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (email && password) {
    res.json({ token: 'mock_jwt_token', user: { name: 'Demo User', email } });
  } else {
    res.status(400).json({ message: 'Invalid credentials' });
  }
});

// Vite Middleware for SPA
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
