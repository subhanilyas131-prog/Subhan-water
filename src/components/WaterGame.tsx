import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, ChevronLeft, ChevronRight, Trophy, Heart } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface Drop {
  x: number;
  y: number;
  speed: number;
  size: number;
  id: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
}

export function WaterGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [gameState, setGameState] = useState<'start' | 'playing' | 'paused' | 'gameover' | 'won'>('start');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(60);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Game internal state ref to avoid closure issues in animation frame
  const stateRef = useRef({
    bottleX: 50, // percentage 0-100
    bottleWidth: 60, // px
    bottleHeight: 100, // px
    drops: [] as Drop[],
    particles: [] as Particle[],
    lastDropTime: 0,
    speedMultiplier: 1,
    dropInterval: 1000,
    isLeftPressed: false,
    isRightPressed: false,
    score: 0,
    lives: 3,
    timeLeft: 60,
    gameState: 'start' as 'start' | 'playing' | 'paused' | 'gameover' | 'won',
  });

  // Sync state with refs
  useEffect(() => { stateRef.current.score = score; }, [score]);
  useEffect(() => { stateRef.current.lives = lives; }, [lives]);
  useEffect(() => { stateRef.current.timeLeft = timeLeft; }, [timeLeft]);
  useEffect(() => { stateRef.current.gameState = gameState; }, [gameState]);

  // Load high score
  useEffect(() => {
    const saved = localStorage.getItem('subhanWaterGameHighScore');
    if (saved) setHighScore(parseInt(saved, 10));
  }, []);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('subhanWaterGameHighScore', score.toString());
    }
  }, [score, highScore]);

  // Game Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let lastTime = performance.now();

    const render = (time: number) => {
      const deltaTime = time - lastTime;
      lastTime = time;

      // Ensure canvas sizing is correct
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw background bubbles
      const timeMs = performance.now();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      for(let i = 0; i < 5; i++) {
        const x = Math.sin(timeMs * 0.001 + i) * 50 + (canvas.width / 5) * i;
        const y = canvas.height - ((timeMs * 0.05 + i * 100) % canvas.height);
        ctx.beginPath();
        ctx.arc(Math.max(20, Math.min(x, canvas.width - 20)), y, 10 + i * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (stateRef.current.gameState === 'playing') {
        const { width, height } = canvas;
        const s = stateRef.current; // Shortcut

        // Move Bottle
        const moveSpeed = 1.5;
        if (s.isLeftPressed) s.bottleX = Math.max(0, s.bottleX - moveSpeed);
        if (s.isRightPressed) s.bottleX = Math.min(100, s.bottleX + moveSpeed);

        // Update Difficulty
        const level = Math.floor(s.score / 100);
        s.speedMultiplier = 0.5 + (level * 0.15); // Start very slow at 0.5
        s.dropInterval = Math.max(300, 1500 - (level * 150)); // Start slower at 1500ms

        // Spawn Drops
        if (time - s.lastDropTime > s.dropInterval) {
          s.drops.push({
            x: Math.random() * (width - 30) + 15,
            y: -20,
            speed: (Math.random() * 1.5 + 2) * s.speedMultiplier, // Decreased base speed from 3 to 2
            size: 10 + Math.random() * 5,
            id: Math.random()
          });
          s.lastDropTime = time;
        }

        // Update & Draw Drops
        for (let i = s.drops.length - 1; i >= 0; i--) {
          const drop = s.drops[i];
          drop.y += drop.speed;

          // Collision with bottle
          const bottlePxX = (s.bottleX / 100) * (width - s.bottleWidth) + s.bottleWidth / 2;
          const bottlePxY = height - s.bottleHeight - 10;
          
          const hitX = Math.abs(drop.x - bottlePxX) < s.bottleWidth / 2 + drop.size;
          const hitY = drop.y + drop.size > bottlePxY && drop.y < bottlePxY + 20;

          if (hitX && hitY) {
            // Caught
            setScore(prev => prev + 10);
            createSplash(drop.x, drop.y, s);
            if (soundEnabled && s.gameState === 'playing') playSound(800, 'sine', 0.1);
            s.drops.splice(i, 1);
          } else if (drop.y > height) {
            // Missed
            s.lives -= 1;
            setLives(s.lives);
            if (s.lives <= 0) {
                setGameState('gameover');
                s.gameState = 'gameover';
            }
            createSplash(drop.x, height - 10, s, '#ff4444');
            if (soundEnabled && s.gameState === 'playing') playSound(200, 'sawtooth', 0.2);
            s.drops.splice(i, 1);
          } else {
            // Draw
            ctx.fillStyle = '#38bdf8'; // sky-400
            ctx.beginPath();
            ctx.arc(drop.x, drop.y, drop.size, 0, Math.PI * 2);
            ctx.fill();
            // Drop highlight
            ctx.fillStyle = 'rgba(255,255,255,0.6)';
            ctx.beginPath();
            ctx.arc(drop.x - drop.size*0.3, drop.y - drop.size*0.3, drop.size*0.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Update & Draw Particles (Splash)
        for (let i = s.particles.length - 1; i >= 0; i--) {
          const p = s.particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.2; // gravity
          p.life++;
          
          ctx.fillStyle = p.color;
          ctx.globalAlpha = 1 - (p.life / p.maxLife);
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.5, 4 - (p.life/p.maxLife)*4), 0, Math.PI*2);
          ctx.fill();
          ctx.globalAlpha = 1.0;

          if (p.life >= p.maxLife) s.particles.splice(i, 1);
        }

        // Draw Bottle
        const bx = (s.bottleX / 100) * (width - s.bottleWidth);
        const by = height - s.bottleHeight - 10;
        
        // Body
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.strokeStyle = '#0284c7'; // sky-600
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(bx, by, s.bottleWidth, s.bottleHeight, 10);
        ctx.fill();
        ctx.stroke();

        // Label
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(bx, by + 40, s.bottleWidth, 30);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px serif';
        ctx.textAlign = 'center';
        ctx.fillText('SUBHAN', bx + s.bottleWidth/2, by + 59);

        // Cap
        ctx.fillStyle = '#e0f2fe'; // sky-100
        ctx.beginPath();
        ctx.roundRect(bx + s.bottleWidth*0.2, by - 15, s.bottleWidth*0.6, 15, 3);
        ctx.fill();
        ctx.stroke();

      } else if (stateRef.current.gameState === 'gameover' || stateRef.current.gameState === 'won') {
        // Draw confetti if won
        if (stateRef.current.gameState === 'won') {
            for (let i = stateRef.current.particles.length - 1; i >= 0; i--) {
                const p = stateRef.current.particles[i];
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.1;
                
                ctx.fillStyle = p.color;
                ctx.fillRect(p.x, p.y, 6, 6);
                
                if (p.y > canvas.height) stateRef.current.particles.splice(i, 1);
            }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrameId);
  }, [soundEnabled]);

  // Timer Effect
  useEffect(() => {
    if (gameState !== 'playing') return;
    
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameState('won');
          stateRef.current.gameState = 'won';
          createConfetti();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [gameState]);

  // Keyboard Handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') stateRef.current.isLeftPressed = true;
      if (e.key === 'ArrowRight') stateRef.current.isRightPressed = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') stateRef.current.isLeftPressed = false;
      if (e.key === 'ArrowRight') stateRef.current.isRightPressed = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const createSplash = (x: number, y: number, state: any, color = '#38bdf8') => {
    for (let i = 0; i < 15; i++) {
      state.particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 1) * 8,
        life: 0,
        maxLife: 20 + Math.random() * 20,
        color
      });
    }
  };

  const createConfetti = () => {
    const colors = ['#f472b6', '#38bdf8', '#fbbf24', '#34d399', '#a78bfa'];
    if(containerRef.current) {
        const width = containerRef.current.clientWidth;
        for (let i = 0; i < 150; i++) {
        stateRef.current.particles.push({
            x: Math.random() * width,
            y: -Math.random() * 200,
            vx: (Math.random() - 0.5) * 4,
            vy: Math.random() * 2 + 2,
            life: 0,
            maxLife: 9999, // Fall until off screen
            color: colors[Math.floor(Math.random() * colors.length)]
        });
        }
    }
  };

  const playSound = (freq: number, type: OscillatorType, dur: number) => {
    try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        // fade out
        gain.gain.setValueAtTime(0.5, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + dur);
    } catch(e) {}
  };

  const startGame = () => {
    setScore(0);
    setLives(3);
    setTimeLeft(60);
    setGameState('playing');
    stateRef.current.score = 0;
    stateRef.current.lives = 3;
    stateRef.current.timeLeft = 60;
    stateRef.current.gameState = 'playing';
    stateRef.current.drops = [];
    stateRef.current.particles = [];
    stateRef.current.bottleX = 50;
  };

  return (
    <div className="w-full max-w-4xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(14,165,233,0.15)] flex flex-col mt-8">
      
      {/* Header Stats */}
      <div className="p-4 md:p-6 border-b border-white/10 flex items-center justify-between bg-sky-500/5">
        <div className="flex gap-4 md:gap-8 border border-sky-500/20 rounded-2xl px-4 md:px-6 py-2 bg-black/20">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-sky-400 font-bold">Score</span>
            <span className="text-xl md:text-2xl font-mono font-bold text-white leading-none">{score}</span>
          </div>
          <div className="w-px bg-white/10" />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1">
              <Trophy className="w-3 h-3" /> High
            </span>
            <span className="text-xl md:text-2xl font-mono font-bold text-amber-100 leading-none">{highScore}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-8">
          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Time</span>
            <span className={cn(
                "text-2xl md:text-3xl font-mono font-bold leading-none", 
                timeLeft <= 10 ? "text-red-400 animate-pulse" : "text-white"
            )}>
              0:{timeLeft.toString().padStart(2, '0')}
            </span>
          </div>
          
          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase tracking-wider text-red-400 font-bold">Lives</span>
            <div className="flex gap-1 mt-1">
              {[1, 2, 3].map((l) => (
                <Heart key={l} className={cn("w-5 h-5", l <= lives ? "fill-red-500 text-red-500" : "fill-transparent text-gray-600")} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Game Stage Area */}
      <div 
        ref={containerRef} 
        className="relative w-full h-[400px] md:h-[500px] bg-gradient-to-b from-[#050505] to-sky-950/40 overflow-hidden"
      >
        <canvas ref={canvasRef} className="absolute inset-0 z-0 touch-none pointer-events-none" />

        <AnimatePresence>
          {gameState !== 'playing' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center"
            >
              {gameState === 'start' && (
                <>
                  <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Catch The Water Drops</h3>
                  <p className="text-sky-200 mb-8 max-w-md">Move the Subhan bottle to catch falling water drops. Don't let them hit the ground!</p>
                  <button onClick={startGame} className="flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-black px-8 py-3 rounded-full font-bold transition-all hover:scale-105 shadow-[0_0_20px_rgba(14,165,233,0.4)]">
                    <Play className="w-5 h-5 fill-current" /> Start Game
                  </button>
                </>
              )}

              {gameState === 'paused' && (
                <>
                  <h3 className="text-4xl font-display font-bold text-white mb-8 tracking-widest uppercase">Paused</h3>
                  <button onClick={() => setGameState('playing')} className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-full font-bold transition-all hover:scale-105">
                    <Play className="w-5 h-5 fill-current" /> Resume
                  </button>
                </>
              )}

              {gameState === 'gameover' && (
                <>
                  <h3 className="text-4xl md:text-5xl font-display font-bold text-red-500 mb-2">Game Over</h3>
                  <p className="text-gray-300 mb-6 text-xl">You scored <span className="text-white font-bold">{score}</span> points</p>
                  <button onClick={startGame} className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-full font-bold transition-all hover:scale-105 mt-4">
                    <RotateCcw className="w-5 h-5" /> Play Again
                  </button>
                </>
              )}

              {gameState === 'won' && (
                <>
                  <h3 className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400 mb-2">You Survived!</h3>
                  <p className="text-sky-200 mb-6 text-xl">Amazing! Final Score: <span className="text-white font-bold">{score}</span></p>
                  <button onClick={startGame} className="flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-black px-8 py-3 rounded-full font-bold transition-all hover:scale-105 mt-4 shadow-[0_0_20px_rgba(14,165,233,0.4)]">
                    <RotateCcw className="w-5 h-5" /> Play Again
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls Footer */}
      <div className="p-4 border-t border-white/10 bg-black/40 flex items-center justify-between gap-4">
        
        {/* Mobile Controls */}
        <div className="flex md:hidden gap-2">
          <button 
            className="w-14 h-14 bg-white/10 active:bg-white/20 rounded-2xl flex items-center justify-center"
            onPointerDown={() => stateRef.current.isLeftPressed = true}
            onPointerUp={() => stateRef.current.isLeftPressed = false}
            onPointerLeave={() => stateRef.current.isLeftPressed = false}
            onContextMenu={(e) => e.preventDefault()}
          >
            <ChevronLeft className="w-8 h-8 text-white" />
          </button>
          <button 
            className="w-14 h-14 bg-white/10 active:bg-white/20 rounded-2xl flex items-center justify-center"
            onPointerDown={() => stateRef.current.isRightPressed = true}
            onPointerUp={() => stateRef.current.isRightPressed = false}
            onPointerLeave={() => stateRef.current.isRightPressed = false}
            onContextMenu={(e) => e.preventDefault()}
          >
            <ChevronRight className="w-8 h-8 text-white" />
          </button>
        </div>

        {/* Desktop Controls Hint */}
        <div className="hidden md:flex items-center gap-2 text-gray-500 text-sm font-medium">
          <span className="flex items-center justify-center w-8 h-8 rounded bg-white/5 border border-white/10">←</span>
          <span className="flex items-center justify-center w-8 h-8 rounded bg-white/5 border border-white/10">→</span>
          <span className="ml-2">Use arrow keys to move</span>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5 text-sky-400" /> : <VolumeX className="w-5 h-5 text-gray-500" />}
          </button>
          
          <button 
            onClick={() => setGameState(prev => prev === 'playing' ? 'paused' : prev === 'paused' ? 'playing' : prev)}
            disabled={gameState !== 'playing' && gameState !== 'paused'}
            className="w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors disabled:opacity-30 disabled:hover:bg-white/5"
          >
            {gameState === 'playing' ? <Pause className="w-5 h-5 text-amber-400 fill-current" /> : <Play className="w-5 h-5 text-sky-400 fill-current ml-1" />}
          </button>

          <button 
            onClick={startGame}
            className="w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors text-white"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

      </div>

    </div>
  );
}
