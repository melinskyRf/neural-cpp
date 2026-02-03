import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import ScrollReveal from './ScrollReveal';
import { Settings, Play, Terminal, FolderTree, Search } from 'lucide-react';

const EditorMockup = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [5, 0]);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Interface </span>
            <span className="text-gradient-neon">Intuitiva</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Um ambiente de desenvolvimento familiar com superpoderes de IA 
            integrados naturalmente ao seu workflow.
          </p>
        </ScrollReveal>

        <motion.div
          style={{ scale, rotateX, perspective: 1000 }}
          className="max-w-5xl mx-auto"
        >
          <div className="rounded-xl overflow-hidden border border-white/10 bg-black/90 shadow-2xl shadow-neon-green/10">
            {/* Title bar */}
            <div className="flex items-center justify-between px-4 py-2 bg-card/50 border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs text-muted-foreground ml-4 font-mono">NeuralC++ Studio</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Settings className="w-4 h-4" />
              </div>
            </div>

            {/* Main content */}
            <div className="flex min-h-[500px]">
              {/* Sidebar */}
              <div className="w-12 bg-card/30 border-r border-white/5 flex flex-col items-center py-4 gap-4">
                <motion.div 
                  className="p-2 rounded-lg bg-neon-green/20 text-neon-green"
                  whileHover={{ scale: 1.1 }}
                >
                  <FolderTree className="w-5 h-5" />
                </motion.div>
                <Search className="w-5 h-5 text-muted-foreground" />
                <Terminal className="w-5 h-5 text-muted-foreground" />
              </div>

              {/* File explorer */}
              <div className="w-48 bg-card/20 border-r border-white/5 p-3 hidden md:block">
                <p className="text-xs text-muted-foreground mb-3 font-mono">EXPLORER</p>
                <div className="space-y-1">
                  {['main.cpp', 'optimizer.h', 'neural_engine.cpp', 'config.hpp'].map((file, i) => (
                    <motion.div
                      key={file}
                      className={`px-2 py-1 rounded text-xs font-mono cursor-pointer transition-colors ${
                        i === 0 ? 'bg-neon-green/20 text-neon-green' : 'text-muted-foreground hover:bg-white/5'
                      }`}
                      whileHover={{ x: 2 }}
                    >
                      {file}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Editor area */}
              <div className="flex-1 p-4">
                {/* Tabs */}
                <div className="flex gap-1 mb-4 border-b border-white/5 pb-2">
                  <div className="px-3 py-1 rounded-t bg-card text-xs font-mono text-neon-green border-b-2 border-neon-green">
                    main.cpp
                  </div>
                  <div className="px-3 py-1 text-xs font-mono text-muted-foreground">
                    optimizer.h
                  </div>
                </div>

                {/* Code with AI suggestion */}
                <div className="font-mono text-sm space-y-1">
                  <div className="flex">
                    <span className="w-8 text-right pr-3 text-muted-foreground/50">1</span>
                    <span><span className="text-purple-400">#include</span> <span className="text-cyan-400">&lt;vector&gt;</span></span>
                  </div>
                  <div className="flex">
                    <span className="w-8 text-right pr-3 text-muted-foreground/50">2</span>
                    <span><span className="text-purple-400">#include</span> <span className="text-cyan-400">&lt;algorithm&gt;</span></span>
                  </div>
                  <div className="flex">
                    <span className="w-8 text-right pr-3 text-muted-foreground/50">3</span>
                    <span></span>
                  </div>
                  <div className="flex">
                    <span className="w-8 text-right pr-3 text-muted-foreground/50">4</span>
                    <span><span className="text-purple-400">int</span> <span className="text-yellow-400">main</span>() {'{'}</span>
                  </div>
                  <div className="flex">
                    <span className="w-8 text-right pr-3 text-muted-foreground/50">5</span>
                    <span className="pl-4"><span className="text-purple-400">auto</span> data = <span className="text-yellow-400">load_data</span>();</span>
                  </div>

                  {/* AI Suggestion overlay */}
                  <motion.div
                    className="ml-8 p-3 rounded-lg bg-neon-green/10 border border-neon-green/30 my-2"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                      <span className="text-xs text-neon-green font-semibold">AI Suggestion</span>
                    </div>
                    <code className="text-xs text-muted-foreground">
                      <span className="text-gray-500">// Consider using std::execution::par for</span><br/>
                      <span className="text-gray-500">// parallel processing of large datasets</span><br/>
                      <span className="text-purple-400">std::sort</span>(<span className="text-cyan-400">std::execution::par</span>, ...)
                    </code>
                  </motion.div>

                  <div className="flex">
                    <span className="w-8 text-right pr-3 text-muted-foreground/50">6</span>
                    <span className="pl-4"><span className="text-purple-400">return</span> <span className="text-orange-400">0</span>;</span>
                  </div>
                  <div className="flex">
                    <span className="w-8 text-right pr-3 text-muted-foreground/50">7</span>
                    <span>{'}'}</span>
                  </div>
                </div>
              </div>

              {/* AI Panel */}
              <div className="w-64 bg-card/30 border-l border-white/5 p-4 hidden lg:block">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                  <span className="text-sm font-semibold text-foreground">AI Assistant</span>
                </div>
                
                <div className="space-y-3 text-xs">
                  <div className="p-2 rounded bg-neon-green/10 border border-neon-green/20">
                    <p className="text-neon-green mb-1">✓ Performance</p>
                    <p className="text-muted-foreground">O(n log n) complexity detected</p>
                  </div>
                  <div className="p-2 rounded bg-neon-cyan/10 border border-neon-cyan/20">
                    <p className="text-neon-cyan mb-1">💡 Suggestion</p>
                    <p className="text-muted-foreground">Enable SIMD for 4x speedup</p>
                  </div>
                  <div className="p-2 rounded bg-card border border-white/10">
                    <p className="text-muted-foreground mb-1">Memory</p>
                    <p className="text-foreground">Stack: 128KB | Heap: 0</p>
                  </div>
                </div>

                <motion.button
                  className="w-full mt-4 py-2 rounded-lg bg-neon-green text-black text-sm font-mono flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Play className="w-4 h-4" />
                  Run Analysis
                </motion.button>
              </div>
            </div>

            {/* Status bar */}
            <div className="flex items-center justify-between px-4 py-1.5 bg-neon-green/10 border-t border-neon-green/20 text-xs font-mono">
              <div className="flex items-center gap-4">
                <span className="text-neon-green">● Connected to AI</span>
                <span className="text-muted-foreground">C++20</span>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <span>UTF-8</span>
                <span>Ln 5, Col 28</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EditorMockup;
