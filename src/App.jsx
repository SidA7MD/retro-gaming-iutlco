import { Award, Code, Cpu, Crown, Flame, Gamepad2, Github, Heart, Palette, Rocket, Sparkles, Star, Target, Trophy, Zap } from 'lucide-react';
import React, { useCallback, useEffect, useRef, useState } from 'react';

// ==================== STYLES ====================
const styles = `
@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: 'Courier New', monospace;
  background: #000;
  color: #fff;
  overflow-x: hidden;
}

::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  background: #000;
}

::-webkit-scrollbar-thumb {
  background: #0f0;
  box-shadow: 0 0 10px #0f0;
}

.retro-font {
  font-family: 'Press Start 2P', cursive;
  image-rendering: pixelated;
  -webkit-font-smoothing: none;
  -moz-osx-font-smoothing: grayscale;
}

@keyframes fall {
  from { transform: translateY(-100vh); }
  to { transform: translateY(100vh); }
}

@keyframes glitch {
  0%, 100% { transform: translate(0); }
  33% { transform: translate(-3px, 3px); }
  66% { transform: translate(3px, -3px); }
}

@keyframes scan {
  from { transform: translateY(-100%); }
  to { transform: translateY(100%); }
}

@keyframes loading {
  from { width: 0%; }
  to { width: 100%; }
}

@keyframes slideIn {
  from { transform: translateX(400px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes slideInLeft {
  from { transform: translateX(-400px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes slideInRight {
  from { transform: translateX(400px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.05); }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
}

.animate-glitch { animation: glitch 0.3s infinite; }
.animate-pulse { animation: pulse 2s ease-in-out infinite; }
.animate-bounce { animation: bounce 1s ease-in-out infinite; }

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.particles-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.particle {
  position: absolute;
  background: #0ff;
  width: 3px;
  height: 3px;
  border-radius: 2px;
  opacity: 0.5;
  box-shadow: 0 0 10px currentColor;
  animation: fall linear infinite;
}

.scanlines {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 200%;
  pointer-events: none;
  z-index: 50;
  background: repeating-linear-gradient(
    0deg,
    transparent 0px,
    transparent 2px,
    rgba(0, 0, 0, 0.4) 2px,
    rgba(0, 0, 0, 0.4) 4px
  );
  animation: scan 8s linear infinite;
  opacity: 0.15;
}

.scanlines::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(ellipse at center, transparent 0%, rgba(0, 0, 0, 0.3) 100%);
  pointer-events: none;
}

.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 40;
  background: #000;
  border-bottom: 4px solid #0f0;
  box-shadow: 0 0 30px rgba(0, 255, 0, 0.3);
  padding: 15px 0;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 15px;
}

.logo {
  color: #0f0;
  font-size: 20px;
  text-shadow: 0 0 20px rgba(0, 255, 0, 0.7);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.score-display {
  color: #ff0;
  font-size: 14px;
}

.lives-container {
  display: flex;
  gap: 5px;
}

.heart {
  width: 24px;
  height: 24px;
  color: #f00;
  fill: #f00;
}

.heart.empty {
  color: #333;
  fill: none;
}

.combo {
  color: #f0f;
  font-size: 12px;
  animation: pulse 1s ease-in-out infinite;
}

section {
  position: relative;
  z-index: 10;
  padding: 80px 0;
}

.stat-box {
  background: rgba(0, 0, 0, 0.8);
  border: 3px solid;
  padding: 20px;
  transition: all 0.3s;
  box-shadow: 0 0 20px rgba(0, 255, 0, 0.2);
}

.stat-box:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 40px rgba(0, 255, 0, 0.5);
}

.hero-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding-top: 120px;
  position: relative;
}

.hero-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 50%, rgba(0, 255, 0, 0.1) 0%, transparent 70%);
  animation: pulse 4s ease-in-out infinite;
}

.hero-badge {
  display: inline-block;
  padding: 10px 20px;
  border: 2px solid #0ff;
  background: #000;
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
  margin-bottom: 30px;
  color: #0ff;
  font-size: 14px;
}

.hero-title {
  font-size: clamp(2rem, 8vw, 5rem);
  color: #0f0;
  text-shadow: 0 0 30px rgba(0, 255, 0, 0.7);
  line-height: 1.3;
  margin-bottom: 30px;
}

.hero-subtitle {
  font-size: clamp(1rem, 3vw, 1.5rem);
  color: #0ff;
  max-width: 800px;
  margin: 0 auto 50px;
  line-height: 1.6;
}

.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  margin-bottom: 30px;
}

.hero-prompt {
  color: #f0f;
  font-size: 14px;
  animation: pulse 2s ease-in-out infinite;
}

.retro-button {
  padding: 15px 30px;
  font-size: 14px;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #000;
  background: #0f0;
  border: 4px solid #000;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 0 20px rgba(0, 255, 0, 0.5), 0 4px 0 #0a0, 0 8px 0 #050;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  position: relative;
  image-rendering: pixelated;
}

.retro-button::before {
  content: '';
  position: absolute;
  inset: -4px;
  background: linear-gradient(45deg, transparent, rgba(0, 255, 0, 0.3), transparent);
  opacity: 0;
  transition: opacity 0.3s;
}

.retro-button:hover::before {
  opacity: 1;
}

.retro-button:hover {
  transform: scale(1.05) translateY(-3px);
  background: #0ff;
  box-shadow: 0 0 30px rgba(0, 255, 255, 0.7), 0 6px 0 #0aa, 0 10px 0 #055;
}

.retro-button:active {
  transform: scale(0.95) translateY(2px);
  box-shadow: 0 0 20px rgba(0, 255, 0, 0.5), 0 2px 0 #0a0, 0 4px 0 #050;
}

.retro-button.secondary {
  background: #0ff;
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.5), 0 4px 0 #0aa, 0 8px 0 #055;
}

.section-title {
  font-size: clamp(2rem, 6vw, 4rem);
  text-align: center;
  margin-bottom: 60px;
  text-shadow: 0 0 20px currentColor;
}

.section-title.green { color: #0f0; }
.section-title.cyan { color: #0ff; }
.section-title.yellow { color: #ff0; }
.section-title.magenta { color: #f0f; }

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  max-width: 1000px;
  margin: 0 auto;
}

.neon-card {
  background: #000;
  border: 4px solid;
  padding: 30px;
  transition: all 0.3s;
  cursor: pointer;
  position: relative;
  image-rendering: pixelated;
}

.neon-card::before {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  background: inherit;
  filter: blur(10px);
  opacity: 0;
  transition: opacity 0.3s;
  z-index: -1;
}

.neon-card:hover::before {
  opacity: 0.7;
}

.neon-card.green {
  border-color: #0f0;
  box-shadow: 0 0 30px rgba(0, 255, 0, 0.3), inset 0 0 20px rgba(0, 255, 0, 0.1);
}

.neon-card.cyan {
  border-color: #0ff;
  box-shadow: 0 0 30px rgba(0, 255, 255, 0.3), inset 0 0 20px rgba(0, 255, 255, 0.1);
}

.neon-card.magenta {
  border-color: #f0f;
  box-shadow: 0 0 30px rgba(255, 0, 255, 0.3), inset 0 0 20px rgba(255, 0, 255, 0.1);
}

.neon-card.yellow {
  border-color: #ff0;
  box-shadow: 0 0 30px rgba(255, 255, 0, 0.3), inset 0 0 20px rgba(255, 255, 0, 0.1);
}

.neon-card:hover {
  transform: scale(1.05) translateY(-5px);
  box-shadow: 0 0 50px currentColor, inset 0 0 30px currentColor;
}

.neon-card:active {
  transform: scale(0.98);
}

.card-title {
  font-size: 20px;
  margin-bottom: 15px;
}

.card-text {
  font-size: 14px;
  line-height: 1.6;
  color: #fff;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.tech-item {
  padding: 30px;
  background: #000;
  border: 2px solid;
  text-align: center;
  transition: all 0.3s;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.tech-item::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  background: currentColor;
  opacity: 0.1;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.tech-item:hover::before {
  width: 200%;
  height: 200%;
}

.tech-item:hover {
  transform: scale(1.1) rotate(2deg);
}

.tech-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto 10px;
  position: relative;
  z-index: 1;
}

.tech-name {
  font-size: 12px;
  position: relative;
  z-index: 1;
}

.game-container {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

.game-header {
  margin-bottom: 20px;
}

.game-score {
  color: #0f0;
  font-size: 20px;
  margin-bottom: 10px;
  text-shadow: 0 0 20px rgba(0, 255, 0, 0.8);
}

.game-highscore {
  color: #ff0;
  font-size: 14px;
  text-shadow: 0 0 15px rgba(255, 255, 0, 0.8);
}

.game-info {
  margin-bottom: 15px;
}

.time-left {
  display: inline-block;
  padding: 5px 10px;
  background: rgba(0, 0, 0, 0.8);
  border: 2px solid currentColor;
  border-radius: 5px;
}

.game-canvas {
  border: 4px solid #0ff;
  box-shadow: 0 0 30px rgba(0, 255, 255, 0.5), inset 0 0 50px rgba(0, 255, 255, 0.1);
  cursor: crosshair;
  image-rendering: pixelated;
  margin-bottom: 20px;
  background: #000;
  transition: all 0.3s;
}

.game-canvas:hover {
  box-shadow: 0 0 50px rgba(0, 255, 255, 0.8), inset 0 0 50px rgba(0, 255, 255, 0.2);
}

.game-instructions {
  color: #0ff;
  font-size: 12px;
  max-width: 400px;
  margin: 0 auto;
  line-height: 1.8;
  background: rgba(0, 255, 255, 0.1);
  padding: 15px;
  border: 2px dashed #0ff;
  border-radius: 5px;
}

.achievement-popup {
  position: fixed;
  top: 100px;
  right: 20px;
  z-index: 50;
  animation: slideIn 0.5s ease-out;
  max-width: 350px;
}

.achievement-content {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: #000;
  border: 4px solid #ff0;
  box-shadow: 0 0 30px rgba(255, 255, 0, 0.5);
}

.achievement-icon {
  width: 32px;
  height: 32px;
  color: #ff0;
  animation: bounce 1s ease-in-out infinite;
}

.achievement-title {
  color: #ff0;
  font-size: 14px;
  margin-bottom: 5px;
}

.achievement-text {
  color: #fff;
  font-size: 12px;
}

.footer {
  border-top: 4px solid #0f0;
  background: #000;
  padding: 40px 0;
  text-align: center;
  box-shadow: 0 -4px 30px rgba(0, 255, 0, 0.3);
}

.footer-icons {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 30px;
}

.footer-icon {
  width: 32px;
  height: 32px;
  transition: all 0.3s;
  cursor: pointer;
  filter: drop-shadow(0 0 10px currentColor);
}

.footer-icon:hover {
  transform: scale(1.3) rotate(10deg);
  filter: drop-shadow(0 0 20px currentColor);
}

.footer-title {
  color: #0f0;
  font-size: 16px;
  margin-bottom: 20px;
  text-shadow: 0 0 20px rgba(0, 255, 0, 0.8);
}

.footer-subtitle {
  color: #0ff;
  font-size: 12px;
  margin-bottom: 20px;
}

.footer-prompt {
  color: #ff0;
  font-size: 14px;
  animation: pulse 2s ease-in-out infinite;
  margin-bottom: 20px;
}

.footer-easter {
  color: #666;
  font-size: 10px;
  margin-bottom: 20px;
}

.footer-easter kbd {
  background: #222;
  padding: 2px 6px;
  border-radius: 3px;
  border: 1px solid #444;
  font-family: monospace;
  color: #0f0;
  box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

.loading-screen {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.loading-content {
  text-align: center;
}

.loading-title {
  font-size: 60px;
  color: #0f0;
  text-shadow: 0 0 30px rgba(0, 255, 0, 0.7);
  margin-bottom: 40px;
}

.loading-bar {
  width: 300px;
  height: 30px;
  border: 4px solid #0f0;
  position: relative;
  overflow: hidden;
  box-shadow: 0 0 30px rgba(0, 255, 0, 0.5);
}

.loading-fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: #0f0;
  animation: loading 2s ease-in-out;
}

.loading-text {
  color: #0ff;
  font-size: 14px;
  margin-top: 20px;
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 15px;
  }

  .hero-title {
    font-size: 2rem;
  }

  .button-group {
    flex-direction: column;
    width: 100%;
  }

  .retro-button {
    width: 100%;
    justify-content: center;
  }

  .cards-grid,
  .tech-grid {
    grid-template-columns: 1fr;
  }

  .achievement-popup {
    right: 10px;
    left: 10px;
  }
}
`;

// ==================== HOOKS ====================
const useScore = () => {
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);

  const addScore = useCallback((points) => {
    const newScore = score + (points * combo);
    setScore(newScore);
    setCombo(prev => Math.min(prev + 0.5, 5));
  }, [score, combo]);

  const resetCombo = () => setCombo(1);
  const resetScore = () => setScore(0);

  return { score, combo, addScore, resetCombo, resetScore };
};

const useLives = () => {
  const [lives, setLives] = useState(3);
  const loseLife = () => setLives(prev => Math.max(0, prev - 1));
  const gainLife = () => setLives(prev => Math.min(3, prev + 1));
  return { lives, loseLife, gainLife };
};

const useAchievements = () => {
  const [achievements, setAchievements] = useState([]);
  const [showPopup, setShowPopup] = useState(null);

  const unlock = (achievement) => {
    if (!achievements.includes(achievement.id)) {
      setAchievements([...achievements, achievement.id]);
      setShowPopup(achievement);
      setTimeout(() => setShowPopup(null), 4000);
    }
  };

  return { achievements, showPopup, unlock };
};

// ==================== COMPONENTS ====================
const ScanlineEffect = () => <div className="scanlines" />;

const ParticleSystem = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      size: 2 + Math.random() * 4,
      color: ['#0f0', '#0ff', '#f0f', '#ff0'][Math.floor(Math.random() * 4)]
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="particles-container">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            boxShadow: `0 0 10px ${p.color}`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

const GlitchText = ({ children, className = '' }) => {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    }, 3000 + Math.random() * 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`glitch-wrapper ${className}`}>
      <span className={`glitch-text ${isGlitching ? 'animate-glitch' : ''}`}>
        {children}
      </span>
      {isGlitching && (
        <>
          <span className="glitch-text glitch-red" style={{ position: 'absolute', left: '-2px', color: '#f00', opacity: 0.8 }}>
            {children}
          </span>
          <span className="glitch-text glitch-blue" style={{ position: 'absolute', left: '2px', color: '#0ff', opacity: 0.8 }}>
            {children}
          </span>
        </>
      )}
    </div>
  );
};

const PixelCollectorGame = ({ onScoreUpdate }) => {
  const canvasRef = useRef(null);
  const [gameScore, setGameScore] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [highScore, setHighScore] = useState(0);
  const pixelsRef = useRef([]);
  const animationRef = useRef();

  const startGame = () => {
    setGameActive(true);
    setGameScore(0);
    setTimeLeft(30);
    pixelsRef.current = [];

    for (let i = 0; i < 25; i++) {
      pixelsRef.current.push({
        x: 20 + Math.random() * 260,
        y: 20 + Math.random() * 260,
        size: 8 + Math.random() * 12,
        color: ['#0f0', '#0ff', '#f0f', '#ff0', '#f00'][Math.floor(Math.random() * 5)],
        collected: false,
        pulse: Math.random() * Math.PI * 2
      });
    }
  };

  useEffect(() => {
    if (!gameActive) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameActive(false);
          const finalScore = gameScore * 10;
          onScoreUpdate(finalScore);
          if (gameScore > highScore) {
            setHighScore(gameScore);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameActive, gameScore, highScore, onScoreUpdate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let frame = 0;

    const draw = () => {
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, 300, 300);

      ctx.strokeStyle = '#0f0';
      ctx.globalAlpha = 0.1;
      for (let i = 0; i < 300; i += 20) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 300);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(300, i);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (gameActive) {
        pixelsRef.current.forEach(pixel => {
          if (!pixel.collected) {
            const pulseSize = Math.sin(frame * 0.1 + pixel.pulse) * 2;
            ctx.fillStyle = pixel.color;
            ctx.shadowBlur = 20;
            ctx.shadowColor = pixel.color;
            ctx.fillRect(
              pixel.x - pulseSize / 2,
              pixel.y - pulseSize / 2,
              pixel.size + pulseSize,
              pixel.size + pulseSize
            );
            ctx.shadowBlur = 0;
          }
        });
      }

      frame++;
      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [gameActive]);

  const handleClick = (e) => {
    if (!gameActive) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    let hit = false;
    pixelsRef.current.forEach(pixel => {
      if (!pixel.collected &&
        x >= pixel.x && x <= pixel.x + pixel.size &&
        y >= pixel.y && y <= pixel.y + pixel.size) {
        pixel.collected = true;
        setGameScore(prev => prev + 1);
        hit = true;
      }
    });

    if (!hit) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#f00';
      ctx.globalAlpha = 0.3;
      ctx.fillRect(0, 0, 300, 300);
      ctx.globalAlpha = 1;
    }
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <div className="game-score retro-font">
          {gameActive ? `SCORE: ${gameScore}` : 'PIXEL COLLECTOR'}
        </div>
        {!gameActive && highScore > 0 && (
          <div className="game-highscore retro-font">
            HIGH SCORE: {highScore}
          </div>
        )}
      </div>

      <div className="game-info retro-font" style={{ marginBottom: '15px', fontSize: '12px' }}>
        {gameActive ? (
          <span className="time-left" style={{ color: timeLeft < 10 ? '#f00' : '#ff0', animation: timeLeft < 10 ? 'pulse 0.5s infinite' : 'none' }}>
            ⏱️ TIME: {timeLeft}s
          </span>
        ) : (
          <span style={{ color: '#0ff' }}>🎮 CLICK TO CATCH PIXELS!</span>
        )}
      </div>

      <canvas
        ref={canvasRef}
        width={300}
        height={300}
        onClick={handleClick}
        className="game-canvas"
        style={{ cursor: gameActive ? 'crosshair' : 'pointer' }}
      />

      {!gameActive && (
        <button className="retro-button" onClick={startGame} style={{ marginTop: '20px' }}>
          <Gamepad2 size={16} style={{ marginRight: '10px' }} />
          {gameScore > 0 ? 'PLAY AGAIN' : 'START GAME'}
        </button>
      )}

      <p className="game-instructions" style={{ marginTop: '15px', maxWidth: '300px' }}>
        🎯 Click on the glowing pixels before time runs out!<br />
        💎 Each pixel = 10 points added to your total score!
      </p>
    </div>
  );
};

const AchievementPopup = ({ achievement }) => {
  if (!achievement) return null;

  return (
    <div className="achievement-popup">
      <div className="achievement-content">
        <Trophy className="achievement-icon" size={40} />
        <div>
          <div className="achievement-title retro-font">🏆 ACHIEVEMENT!</div>
          <div className="achievement-text">{achievement.name}</div>
        </div>
      </div>
    </div>
  );
};

// ==================== MAIN APP ====================
function App() {
  const { score, combo, addScore, resetScore } = useScore();
  const { lives } = useLives();
  const { achievements, showPopup, unlock } = useAchievements();
  const [loading, setLoading] = useState(true);
  const [konamiIndex, setKonamiIndex] = useState(0);
  const [showKonamiEffect, setShowKonamiEffect] = useState(false);
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

  useEffect(() => {
    setTimeout(() => setLoading(false), 2500);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === konamiCode[konamiIndex]) {
        setKonamiIndex(prev => prev + 1);
        if (konamiIndex === konamiCode.length - 1) {
          unlock({ id: 'konami', name: '🎮 KONAMI CODE MASTER! +1000 POINTS! 🎮' });
          addScore(1000);
          setKonamiIndex(0);
          setShowKonamiEffect(true);
          setTimeout(() => setShowKonamiEffect(false), 3000);
        }
      } else {
        setKonamiIndex(0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiIndex, unlock, addScore]);

  useEffect(() => {
    if (score >= 100 && !achievements.includes('score100')) {
      unlock({ id: 'score100', name: '⭐ SCORE MASTER: 100 POINTS!' });
    }
    if (score >= 500 && !achievements.includes('score500')) {
      unlock({ id: 'score500', name: '💎 PIXEL LEGEND: 500 POINTS!' });
    }
    if (score >= 1000 && !achievements.includes('score1000')) {
      unlock({ id: 'score1000', name: '👑 GRAND MASTER: 1000 POINTS!' });
    }
  }, [score, achievements, unlock]);

  if (loading) {
    return (
      <div className="loading-screen">
        <style>{styles}</style>
        <div className="loading-content">
          <GlitchText className="loading-title retro-font">
            LOADING...
          </GlitchText>
          <div className="loading-bar">
            <div className="loading-fill" />
          </div>
          <p className="loading-text retro-font">INSERT_COIN_TO_CONTINUE_</p>
          <div style={{ marginTop: '20px', fontSize: '12px', color: '#0ff' }}>
            <Gamepad2 className="animate-pulse" size={32} style={{ display: 'inline-block' }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <style>{styles}</style>
      <ParticleSystem />
      <ScanlineEffect />
      <AchievementPopup achievement={showPopup} />

      {showKonamiEffect && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'radial-gradient(circle, rgba(255,0,255,0.3) 0%, transparent 70%)',
          animation: 'pulse 0.5s ease-in-out 6',
          zIndex: 100,
          pointerEvents: 'none'
        }} />
      )}

      {/* HEADER */}
      <header className="header">
        <div className="header-content">
          <div className="header-left">
            <Gamepad2 className="animate-pulse" size={32} color="#0f0" />
            <GlitchText className="logo retro-font">IUTLCO</GlitchText>
          </div>

          <div className="header-right">
            <div className="score-display retro-font">
              <Zap size={16} style={{ display: 'inline', marginRight: '5px', color: '#ff0' }} />
              {score}
            </div>
            <div className="lives-container">
              {[...Array(3)].map((_, i) => (
                <Heart
                  key={i}
                  className={i < lives ? 'heart' : 'heart empty'}
                  size={24}
                  fill={i < lives ? '#f00' : 'none'}
                />
              ))}
            </div>
            {combo > 1 && (
              <div className="combo retro-font">
                <Flame size={16} style={{ display: 'inline', marginRight: '5px' }} />
                x{combo.toFixed(1)}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero-section">
        <div className="container" style={{ position: 'relative' }}>
          <div className="hero-badge retro-font" style={{ animation: 'fadeIn 0.5s ease-out' }}>
            <Code size={16} style={{ display: 'inline', marginRight: '10px' }} />
            NUIT_DE_L_INFO_2024.EXE
          </div>

          <GlitchText className="hero-title retro-font" style={{ animation: 'fadeIn 0.8s ease-out 0.2s backwards' }}>
            ON VEUT DU<br />GROS PIXEL!
          </GlitchText>

          <p className="hero-subtitle" style={{ animation: 'fadeIn 1s ease-out 0.4s backwards' }}>
            🎓 <strong>IUTLCO - Département Informatique</strong><br />
            Université du Littoral Côte d'Opale<br />
            Le département avec la plus forte valeur de latitude nord,<br />
            régulièrement élu <strong style={{ color: '#ff0' }}>meilleur IUT de France</strong> par les enseignants qui y enseignent! 🏆
          </p>

          <div className="button-group" style={{ animation: 'fadeIn 1.2s ease-out 0.6s backwards' }}>
            <button className="retro-button retro-font" onClick={() => addScore(10)}>
              <Zap size={20} />
              START MISSION
            </button>
            <button
              className="retro-button secondary retro-font"
              onClick={() => document.getElementById('game')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Gamepad2 size={20} />
              PLAY GAME
            </button>
          </div>

          <div className="hero-prompt retro-font" style={{ animation: 'pulse 2s ease-in-out infinite' }}>
            &gt; PLAYER_ONE_READY_
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section style={{ animation: 'fadeIn 1s ease-out' }}>
        <div className="container">
          <h2 className="section-title yellow retro-font">
            <Target size={40} style={{ display: 'inline', marginRight: '15px', verticalAlign: 'middle' }} />
            &lt; MISSION /&gt;
          </h2>

          <div className="mission-intro" style={{
            textAlign: 'center',
            maxWidth: '800px',
            margin: '0 auto 40px',
            padding: '25px',
            background: 'linear-gradient(135deg, rgba(255,255,0,0.1) 0%, rgba(0,255,255,0.1) 100%)',
            border: '3px solid #ff0',
            borderRadius: '10px',
            boxShadow: '0 0 30px rgba(255,255,0,0.3), inset 0 0 30px rgba(255,255,0,0.1)',
            color: '#fff',
            fontSize: '14px',
            lineHeight: '1.8',
            position: 'relative'
          }}>
            <div style={{
              position: 'absolute',
              top: '-2px',
              left: '-2px',
              right: '-2px',
              bottom: '-2px',
              background: 'linear-gradient(45deg, #ff0, #0ff, #f0f, #ff0)',
              borderRadius: '10px',
              opacity: 0.3,
              filter: 'blur(10px)',
              zIndex: -1
            }} />
            <Sparkles size={32} style={{ color: '#ff0', marginBottom: '15px', filter: 'drop-shadow(0 0 10px #ff0)' }} />
            <p style={{ fontSize: '16px' }}><strong style={{ color: '#ff0', textShadow: '0 0 10px #ff0' }}>Votre mission, si vous l'acceptez :</strong></p>
            <p style={{ marginTop: '15px', color: '#0ff' }}>Plongez dans l'univers du retro-gaming et ajoutez une touche nostalgique à vos productions! 🎮✨</p>
          </div>

          <div className="cards-grid">
            <div className="neon-card cyan" onClick={() => addScore(5)} style={{ animation: 'slideInLeft 0.8s ease-out' }}>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <Palette size={48} color="#0ff" />
              </div>
              <h3 className="card-title retro-font" style={{ color: '#0ff', textAlign: 'center', marginBottom: '15px' }}>
                OPTION 1
              </h3>
              <p className="card-text" style={{ textAlign: 'center' }}>
                Ajouter un <strong>élément rétro gaming</strong> à l'une des pages de votre production
              </p>
            </div>

            <div className="neon-card magenta" onClick={() => addScore(5)} style={{ animation: 'slideInRight 0.8s ease-out' }}>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <Cpu size={48} color="#f0f" />
              </div>
              <h3 className="card-title retro-font" style={{ color: '#f0f', textAlign: 'center', marginBottom: '15px' }}>
                OPTION 2
              </h3>
              <p className="card-text" style={{ textAlign: 'center' }}>
                Modifier le <strong>style visuel d'une page entière</strong> pour lui donner un style rétro gaming
              </p>
            </div>
          </div>

          <div style={{
            marginTop: '40px',
            textAlign: 'center',
            padding: '15px',
            border: '2px dashed #0ff',
            color: '#0ff',
            fontSize: '13px'
          }}>
            ⚠️ La personnalisation doit respecter le thème global du sujet et s'harmoniser avec son contenu
          </div>
        </div>
      </section>

      {/* REWARDS */}
      <section style={{ background: 'linear-gradient(180deg, #000 0%, #1a0033 50%, #000 100%)', padding: '80px 0' }}>
        <div className="container">
          <h2 className="section-title green retro-font" style={{ marginBottom: '60px' }}>
            <Crown size={40} style={{ display: 'inline', marginRight: '15px', verticalAlign: 'middle' }} />
            &lt; REWARDS /&gt;
          </h2>

          <div className="cards-grid">
            {[
              { prize: '🥇 1er PRIX', color: 'yellow', icon: '#ff0', border: '#ff0' },
              { prize: '🥈 2ème PRIX', color: 'cyan', icon: '#0ff', border: '#0ff' },
              { prize: '🥉 3ème PRIX', color: 'magenta', icon: '#f0f', border: '#f0f' }
            ].map((item, idx) => (
              <div
                key={idx}
                className={`neon-card ${item.color}`}
                onClick={() => addScore(15)}
                style={{
                  animation: `fadeIn 0.8s ease-out ${idx * 0.2}s backwards`,
                  transform: idx === 0 ? 'scale(1.05)' : 'scale(1)'
                }}
              >
                <div style={{ textAlign: 'center' }}>
                  <Trophy
                    size={idx === 0 ? 72 : 64}
                    color={item.icon}
                    style={{
                      marginBottom: '20px',
                      animation: idx === 0 ? 'float 3s ease-in-out infinite' : 'none'
                    }}
                  />
                  <h3 className="card-title retro-font" style={{ color: item.icon, fontSize: idx === 0 ? '22px' : '20px' }}>
                    {item.prize}
                  </h3>
                  <div style={{
                    margin: '20px 0',
                    padding: '15px',
                    background: 'rgba(0,0,0,0.5)',
                    border: `2px solid ${item.border}`,
                    borderRadius: '8px'
                  }}>
                    <p className="card-text" style={{ fontSize: '13px', lineHeight: '1.6' }}>
                      <strong>Kit Starter Recalbox</strong><br />
                      <span style={{ color: '#0ff' }}>OU</span><br />
                      <strong>Kit Raspberry Pi 500</strong><br />
                      <span style={{ fontSize: '11px', color: '#888' }}>(modèle selon stocks)</span>
                    </p>
                  </div>
                  {idx === 0 && (
                    <div style={{ fontSize: '10px', color: '#ff0', marginTop: '10px' }}>
                      ⭐ GRAND PRIZE ⭐
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <h2 className="section-title cyan retro-font">
            <Code size={40} style={{ display: 'inline', marginRight: '15px', verticalAlign: 'middle' }} />
            &lt; TECH_STACK /&gt;
          </h2>

          <div className="tech-grid">
            {[
              { icon: <Code />, name: 'REACT', color: '#0ff', desc: 'Framework UI' },
              { icon: <Cpu />, name: 'VITE', color: '#0f0', desc: 'Build Tool' },
              { icon: <Palette />, name: 'CSS3', color: '#f0f', desc: 'Styling' },
              { icon: <Zap />, name: 'LUCIDE', color: '#ff0', desc: 'Icons' }
            ].map((tech, idx) => (
              <div
                key={idx}
                className="tech-item"
                style={{
                  borderColor: tech.color,
                  boxShadow: `0 0 20px ${tech.color}50`,
                  animation: `fadeIn 0.6s ease-out ${idx * 0.1}s backwards`
                }}
                onClick={() => addScore(3)}
              >
                <div className="tech-icon" style={{ color: tech.color }}>
                  {React.cloneElement(tech.icon, { size: 48 })}
                </div>
                <p className="tech-name retro-font" style={{ color: tech.color, marginBottom: '5px' }}>
                  {tech.name}
                </p>
                <p style={{ fontSize: '10px', color: '#888' }}>{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GAME */}
      <section id="game" style={{
        background: 'linear-gradient(180deg, #000 0%, #001a1a 50%, #000 100%)',
        padding: '80px 0',
        position: 'relative'
      }}>
        <div className="container">
          <h2 className="section-title magenta retro-font" style={{ marginBottom: '40px' }}>
            <Gamepad2 size={40} style={{ display: 'inline', marginRight: '15px', verticalAlign: 'middle' }} />
            &lt; MINI_GAME /&gt;
          </h2>

          <PixelCollectorGame onScoreUpdate={addScore} />
        </div>
      </section>

      {/* STATS */}
      <section style={{ padding: '60px 0', background: 'rgba(0,255,0,0.05)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            maxWidth: '900px',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            <div className="stat-box">
              <Award size={32} color="#ff0" style={{ marginBottom: '10px' }} />
              <div className="retro-font" style={{ fontSize: '24px', color: '#ff0', marginBottom: '5px' }}>
                {score}
              </div>
              <div style={{ fontSize: '12px', color: '#888' }}>TOTAL SCORE</div>
            </div>
            <div className="stat-box">
              <Trophy size={32} color="#0ff" style={{ marginBottom: '10px' }} />
              <div className="retro-font" style={{ fontSize: '24px', color: '#0ff', marginBottom: '5px' }}>
                {achievements.length}
              </div>
              <div style={{ fontSize: '12px', color: '#888' }}>ACHIEVEMENTS</div>
            </div>
            <div className="stat-box">
              <Star size={32} color="#f0f" style={{ marginBottom: '10px' }} />
              <div className="retro-font" style={{ fontSize: '24px', color: '#f0f', marginBottom: '5px' }}>
                x{combo.toFixed(1)}
              </div>
              <div style={{ fontSize: '12px', color: '#888' }}>COMBO</div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-icons" style={{ marginBottom: '30px' }}>
            <Github className="footer-icon animate-pulse" color="#0ff" size={32} />
            <Star className="footer-icon" color="#ff0" size={32} style={{ animation: 'float 3s ease-in-out infinite' }} />
            <Rocket className="footer-icon" color="#f0f" size={32} style={{ animation: 'bounce 2s ease-in-out infinite' }} />
          </div>

          <p className="footer-title retro-font" style={{ marginBottom: '15px' }}>
            IUTLCO × NUIT DE L'INFO 2024
          </p>

          <p className="footer-subtitle" style={{ marginBottom: '10px' }}>
            Département Informatique - IUT du Littoral Côte d'Opale
          </p>

          <p style={{ fontSize: '12px', color: '#0ff', marginBottom: '20px' }}>🌎</p>
          <div className="footer-prompt retro-font" style={{ marginBottom: '20px' }}>
            &gt; INSERT_COIN_TO_CONTINUE_
          </div>

          <div className="footer-easter" style={{ marginBottom: '20px' }}>
            Press <kbd>↑↑↓↓←→←→BA</kbd> for a surprise... 👾
          </div>

          <button
            onClick={resetScore}
            style={{
              background: 'transparent',
              border: '2px solid #f00',
              color: '#f00',
              padding: '8px 16px',
              fontSize: '10px',
              cursor: 'pointer',
              fontFamily: '"Press Start 2P", cursive',
              marginTop: '20px'
            }}
          >
            RESET SCORE
          </button>

          <div style={{ marginTop: '30px', fontSize: '10px', color: '#444' }}>
            Made with 💚 for Nuit de l'Info 2024
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
