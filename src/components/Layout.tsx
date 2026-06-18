import { Link, Outlet } from 'react-router-dom';
import { Droplet, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Product', path: '/product' },
    { name: 'Game', path: '/blog' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.1 }}
              className="p-2 bg-sky-500 rounded-xl"
            >
              <Droplet className="w-6 h-6 text-white" />
            </motion.div>
            <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-sky-400 transition-colors">
              Subhan<span className="font-light">Water</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="relative text-sm text-gray-300 hover:text-white transition-colors group px-1 py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            <Link
              to="/auth"
              className="px-6 py-2 bg-sky-500 hover:bg-sky-400 text-black font-medium rounded-full transition-all hover:scale-105 active:scale-95 ml-2"
            >
              Login / Signup
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-lg text-gray-300 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-white/10">
                <Link
                  to="/auth"
                  onClick={() => setIsOpen(false)}
                  className="inline-block px-6 py-3 w-full text-center bg-sky-500 hover:bg-sky-400 text-black font-medium rounded-xl transition-colors"
                >
                  Login / Signup
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-sky-500 rounded-xl">
                <Droplet className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-sky-400 transition-colors">
                Subhan<span className="font-light">Water</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium hydration solutions for every lifestyle. Experience the perfect balance of design and functionality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-medium text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-sky-400 transition-colors">Our Story</Link></li>
              <li><Link to="/product" className="hover:text-sky-400 transition-colors">Shop All</Link></li>
              <li><Link to="/gallery" className="hover:text-sky-400 transition-colors">Gallery</Link></li>
              <li><Link to="/blog" className="hover:text-sky-400 transition-colors">Water Game</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display font-medium text-white mb-4">Categories</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/product?category=men" className="hover:text-sky-400 transition-colors">Men's Bottles</Link></li>
              <li><Link to="/product?category=women" className="hover:text-sky-400 transition-colors">Women's Bottles</Link></li>
              <li><Link to="/product?category=gym" className="hover:text-sky-400 transition-colors">Sports & Gym</Link></li>
              <li><Link to="/product?category=kids" className="hover:text-sky-400 transition-colors">Kids Collection</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-medium text-white mb-4">Stay Hydrated</h4>
            <p className="text-sm text-gray-400 mb-4">Subscribe to our newsletter for hydration tips and exclusive offers.</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-sky-500 w-full"
              />
              <button type="submit" className="bg-sky-500 hover:bg-sky-400 px-4 py-2 rounded-lg text-black font-medium transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Subhan Water Bottle. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export function Layout() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-sky-500/30">
      <Navbar />
      <main className="flex-1 pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
