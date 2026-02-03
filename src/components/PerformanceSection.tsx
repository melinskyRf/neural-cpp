import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import ScrollReveal from './ScrollReveal';

const metrics = [
  { label: 'Tempo de Execução', before: 847, after: 124, unit: 'ms', improvement: '85%' },
  { label: 'Uso de Memória', before: 512, after: 128, unit: 'MB', improvement: '75%' },
  { label: 'CPU Cycles', before: 2.4, after: 0.8, unit: 'B', improvement: '67%' },
  { label: 'Cache Misses', before: 45, after: 8, unit: '%', improvement: '82%' }
];

const PerformanceBar = ({ 
  label, 
  before, 
  after, 
  unit, 
  improvement, 
  index 
}: typeof metrics[0] & { index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  const beforePercentage = 100;
  const afterPercentage = (after / before) * 100;

  return (
    <motion.div
      ref={ref}
      className="space-y-3"
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="flex justify-between items-center">
        <span className="text-foreground font-medium">{label}</span>
        <span className="text-neon-green font-mono text-sm">-{improvement} faster</span>
      </div>
      
      <div className="space-y-2">
        {/* Before bar */}
        <div className="flex items-center gap-3">
          <span className="w-16 text-xs text-muted-foreground font-mono">Before</span>
          <div className="flex-1 h-6 bg-card rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-red-500/60 to-red-500/40 rounded-full flex items-center justify-end pr-3"
              initial={{ width: 0 }}
              animate={isInView ? { width: `${beforePercentage}%` } : {}}
              transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
            >
              <span className="text-xs font-mono text-white/80">{before}{unit}</span>
            </motion.div>
          </div>
        </div>

        {/* After bar */}
        <div className="flex items-center gap-3">
          <span className="w-16 text-xs text-neon-green font-mono">After</span>
          <div className="flex-1 h-6 bg-card rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-neon-green to-neon-cyan rounded-full flex items-center justify-end pr-3 glow-green"
              initial={{ width: 0 }}
              animate={isInView ? { width: `${afterPercentage}%` } : {}}
              transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
            >
              <span className="text-xs font-mono text-black font-semibold">{after}{unit}</span>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const PerformanceSection = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-cyan/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Performance </span>
            <span className="text-gradient-neon">Real</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Resultados de benchmark comparando código original vs código 
            otimizado pela nossa IA. Dados de projetos reais.
          </p>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto">
          <div className="p-8 rounded-2xl bg-card/50 border border-white/5 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/10">
              <div className="w-3 h-3 rounded-full bg-neon-green animate-pulse" />
              <span className="font-mono text-sm text-muted-foreground">benchmark_results.json</span>
            </div>

            <div className="space-y-8">
              {metrics.map((metric, index) => (
                <PerformanceBar key={metric.label} {...metric} index={index} />
              ))}
            </div>

            <motion.div
              className="mt-8 pt-6 border-t border-white/10 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
            >
              <p className="text-sm text-muted-foreground">
                * Benchmark executado em: Intel i9-13900K, 64GB RAM, Ubuntu 22.04
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerformanceSection;
