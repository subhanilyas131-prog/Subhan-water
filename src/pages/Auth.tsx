import { useState } from 'react';
import { Eye, EyeOff, Lock, User, Check, Facebook, Instagram } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

// Simple Google SVG Icon since it's not always in all lucide versions easily predictable
const GoogleIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

export function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md relative flex flex-col items-center">
        
        {/* Floating Animated Box */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="w-full relative z-10"
        >
          {/* Glow behind the card */}
          <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 to-sky-900 rounded-[2.5rem] blur-xl opacity-30" />
          
          <div className="relative bg-[#050505] border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
            
            <div className="text-center mb-10">
              <h1 className="text-3xl font-display font-bold mb-2">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h1>
              <p className="text-gray-400 text-sm">
                {isLogin ? 'Enter your details to access your account.' : 'Join the hydration revolution today.'}
              </p>
            </div>

            <AnimatePresence mode="wait">
              <motion.form 
                key={isLogin ? 'login' : 'signup'}
                initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                {!isLogin && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300 pl-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <input 
                        type="text" 
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all placeholder:text-gray-600"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300 pl-1">Email or Phone Number</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input 
                      type="text" 
                      placeholder="hello@example.com or +1 234 567 890"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all placeholder:text-gray-600"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300 pl-1">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input 
                      type={showPassword ? "text" : "password"} 
                      placeholder="••••••••"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-12 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all placeholder:text-gray-600"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {!isLogin && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300 pl-1">Confirm Password</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="••••••••"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all placeholder:text-gray-600"
                      />
                    </div>
                  </div>
                )}

                {isLogin && (
                  <div className="flex items-center justify-between pt-2">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <div className="w-4 h-4 rounded border border-white/20 bg-white/5 flex items-center justify-center group-hover:border-sky-500 transition-colors">
                        <Check className="w-3 h-3 text-transparent group-hover:text-sky-500 transition-colors" />
                      </div>
                      <span className="text-sm text-gray-400">Remember Me</span>
                    </label>
                    <a href="#" className="text-sm text-sky-400 hover:text-sky-300 transition-colors">Forgot Password?</a>
                  </div>
                )}

                <button 
                  type="button"
                  className="w-full py-3.5 bg-sky-500 hover:bg-sky-400 text-black font-semibold rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] mt-6 shadow-[0_0_20px_rgba(14,165,233,0.2)]"
                >
                  {isLogin ? 'Login' : 'Create Account'}
                </button>
              </motion.form>
            </AnimatePresence>

            <div className="mt-8 text-center border-t border-white/10 pt-6">
              <p className="text-gray-400 text-sm">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-sky-400 font-medium hover:text-sky-300 transition-colors"
                >
                  {isLogin ? 'Sign up' : 'Log in'}
                </button>
              </p>
            </div>

          </div>
        </motion.div>

        {/* Social Logins - Below the floating box */}
        <div className="w-full mt-10 z-0">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px bg-white/10 flex-1" />
            <span className="text-sm text-sky-400 font-medium px-4 tracking-wide uppercase">Or continue with</span>
            <div className="h-px bg-white/10 flex-1" />
          </div>
          
          <div className="flex flex-col gap-3">
            <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-sky-500/30 bg-sky-500/10 hover:bg-sky-500/20 text-white transition-all hover:-translate-y-0.5">
              <GoogleIcon className="w-5 h-5 text-sky-400" />
              <span className="font-medium text-sky-100">Continue with Google</span>
            </button>
            <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-sky-500/30 bg-sky-500/10 hover:bg-sky-500/20 text-white transition-all hover:-translate-y-0.5">
              <Facebook className="w-5 h-5 text-sky-400" />
              <span className="font-medium text-sky-100">Continue with Facebook</span>
            </button>
            <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-sky-500/30 bg-sky-500/10 hover:bg-sky-500/20 text-white transition-all hover:-translate-y-0.5">
              <Instagram className="w-5 h-5 text-sky-400" />
              <span className="font-medium text-sky-100">Continue with Instagram</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
