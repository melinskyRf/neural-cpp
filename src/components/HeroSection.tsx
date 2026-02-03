import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import TypingAnimation from './TypingAnimation';
import GlowButton from './GlowButton';
import { ChevronDown, Sparkles, Play } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const heroCode = `#include <iostream>
#include <vector>
#include <algorithm>

// AI-optimized sorting algorithm
template<typename T>
void quantum_sort(std::vector<T>& data) {
    // O(n log n) with cache optimization
    std::sort(data.begin(), data.end(),
        [](const T& a, const T& b) {
            return a < b;
        });
}

int main() {
    std::vector<int> nums = {64, 34, 25, 12, 22};
    quantum_sort(nums);
    return 0;
}`;

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <motion.section
      ref={ref}
      style={{ opacity, scale }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neon-cyan/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-neon-purple/10 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Scanlines overlay */}
      <div className="absolute inset-0 scanline opacity-30" />

      <motion.div style={{ y }} className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-green/10 border border-neon-green/20 mb-6"
            >
              <Sparkles className="w-4 h-4 text-neon-green" />
              <span className="text-sm font-mono text-neon-green">Powered by Advanced AI</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="text-foreground">IA que escreve</span>
              <br />
              <span className="text-gradient-neon glow-text">C++ de alto</span>
              <br />
              <span className="text-gradient-neon glow-text">desempenho</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0"
            >
              Gere código C++ otimizado, seguro e pronto para produção em segundos. 
              Nossa IA entende performance como você.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link to="/studio">
                    <GlowButton variant="primary" size="lg">
                      Começar Gratuitamente
                    </GlowButton>
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Abrir NeuralC++ Studio</p>
                </TooltipContent>
              </Tooltip>

              <Link to="/studio">
                <GlowButton variant="secondary" size="lg">
                  <span className="flex items-center gap-2">
                    <Play className="w-4 h-4" />
                    Ver Demonstração
                  </span>
                </GlowButton>
              </Link>
            </motion.div>
          </div>

          {/* Right: Terminal/Code animation */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="terminal-border bg-black/80 backdrop-blur-sm p-1 glow-green">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-black/50 rounded-t-lg border-b border-neon-green/20">
                <div className="flex gap-1.5">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer hover:bg-red-400" />
                    </TooltipTrigger>
                    <TooltipContent><p>Fechar</p></TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80 cursor-pointer hover:bg-yellow-400" />
                    </TooltipTrigger>
                    <TooltipContent><p>Minimizar</p></TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="w-3 h-3 rounded-full bg-green-500/80 cursor-pointer hover:bg-green-400" />
                    </TooltipTrigger>
                    <TooltipContent><p>Maximizar</p></TooltipContent>
                  </Tooltip>
                </div>
                <span className="text-xs text-neon-green/60 ml-2 font-mono">quantum_ai.cpp</span>
              </div>

              {/* Code content */}
              <div className="p-6 min-h-[400px]">
                <TypingAnimation 
                  code={heroCode} 
                  speed={25}
                  className="text-sm text-foreground/90"
                />
              </div>
            </div>

            {/* Floating badges */}
            <Tooltip>
              <TooltipTrigger asChild>
                <motion.div
                  className="absolute -top-4 -right-4 px-3 py-1 rounded-full bg-neon-cyan/20 border border-neon-cyan/30 backdrop-blur-sm cursor-help"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <span className="text-xs font-mono text-neon-cyan">O(n log n)</span>
                </motion.div>
              </TooltipTrigger>
              <TooltipContent>
                <p>Complexidade logarítmica otimizada</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <motion.div
                  className="absolute -bottom-4 -left-4 px-3 py-1 rounded-full bg-neon-purple/20 border border-neon-purple/30 backdrop-blur-sm cursor-help"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                >
                  <span className="text-xs font-mono text-neon-purple">Cache-Optimized</span>
                </motion.div>
              </TooltipTrigger>
              <TooltipContent>
                <p>Otimizado para cache L1/L2</p>
              </TooltipContent>
            </Tooltip>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex flex-col items-center text-muted-foreground cursor-pointer"
            >
              <span className="text-xs font-mono mb-2">Scroll</span>
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Role para explorar</p>
          </TooltipContent>
        </Tooltip>
      </motion.div>
    </motion.section>
  );
};

export default HeroSection;
