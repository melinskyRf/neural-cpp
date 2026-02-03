import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ScrollReveal from './ScrollReveal';
import GlowButton from './GlowButton';
import { ArrowRight, Sparkles, Terminal } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-green/10 rounded-full blur-[200px]" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-neon-purple/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-neon-cyan/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-green/10 border border-neon-green/20 mb-8"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="w-4 h-4 text-neon-green" />
              <span className="text-sm font-mono text-neon-green">Comece agora - é grátis</span>
            </motion.div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-foreground">Pronto para</span>
              <br />
              <span className="text-gradient-neon glow-text">revolucionar</span>
              <br />
              <span className="text-foreground">seu código?</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Junte-se a milhares de desenvolvedores que já usam nossa IA 
              para escrever C++ mais rápido, seguro e eficiente.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link to="/studio">
                <GlowButton variant="primary" size="lg">
                  <span className="flex items-center gap-2">
                    Começar Gratuitamente
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </GlowButton>
              </Link>
              <Link to="/studio">
                <GlowButton variant="secondary" size="lg">
                  <span className="flex items-center gap-2">
                    <Terminal className="w-5 h-5" />
                    Abrir Studio
                  </span>
                </GlowButton>
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
              {[
                { value: '50K+', label: 'Desenvolvedores' },
                { value: '2M+', label: 'Linhas Geradas' },
                { value: '99.9%', label: 'Uptime' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="text-3xl md:text-4xl font-bold text-gradient-neon mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Floating code snippets */}
      <motion.div
        className="absolute left-8 bottom-1/4 hidden lg:block"
        animate={{ y: [0, -20, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <div className="p-3 rounded-lg bg-card/80 border border-neon-green/20 font-mono text-xs text-muted-foreground backdrop-blur-sm">
          <span className="text-purple-400">auto</span> result = <span className="text-yellow-400">ai.optimize</span>();
        </div>
      </motion.div>

      <motion.div
        className="absolute right-8 top-1/3 hidden lg:block"
        animate={{ y: [0, 20, 0], rotate: [2, -2, 2] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <div className="p-3 rounded-lg bg-card/80 border border-neon-cyan/20 font-mono text-xs text-muted-foreground backdrop-blur-sm">
          <span className="text-gray-500">// 10x faster</span>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
