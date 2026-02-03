import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import ScrollReveal from './ScrollReveal';
import { Brain, Zap, Shield, Target } from 'lucide-react';

const NarrativeSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const progressWidth = useTransform(scrollYProgress, [0.2, 0.8], ["0%", "100%"]);

  const narrativePoints = [
    {
      icon: Brain,
      title: "Entende Lógica",
      description: "Nossa IA analisa a estrutura do problema e aplica padrões de design comprovados para gerar código limpo e manutenível."
    },
    {
      icon: Zap,
      title: "Prioriza Performance",
      description: "Cada linha de código é otimizada para velocidade. Alocação de memória inteligente, cache-friendly algorithms e zero overhead desnecessário."
    },
    {
      icon: Target,
      title: "Otimização Precisa",
      description: "Identificamos gargalos automaticamente e sugerimos otimizações específicas para seu caso de uso, do embedded ao HPC."
    },
    {
      icon: Shield,
      title: "Código Seguro",
      description: "Análise estática em tempo real previne memory leaks, buffer overflows e undefined behaviors antes mesmo da compilação."
    }
  ];

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      {/* Progress line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border">
        <motion.div 
          className="w-full bg-gradient-to-b from-neon-green via-neon-cyan to-neon-purple"
          style={{ height: progressWidth }}
        />
      </div>

      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Como a IA </span>
            <span className="text-gradient-neon">Pensa</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Mais do que geração de código: compreensão profunda de algoritmos, 
            estruturas de dados e otimização de performance.
          </p>
        </ScrollReveal>

        <div className="space-y-32">
          {narrativePoints.map((point, index) => (
            <ScrollReveal 
              key={index}
              direction={index % 2 === 0 ? 'left' : 'right'}
              delay={0.1}
            >
              <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}>
                {/* Icon/Visual */}
                <motion.div 
                  className="flex-1 flex justify-center"
                  whileInView={{ scale: [0.8, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="relative">
                    <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-neon-green/20 to-neon-cyan/20 border border-neon-green/30 flex items-center justify-center">
                      <point.icon className="w-16 h-16 text-neon-green" />
                    </div>
                    {/* Orbiting dot */}
                    <motion.div
                      className="absolute w-3 h-3 bg-neon-cyan rounded-full"
                      animate={{
                        rotate: 360
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                      style={{
                        top: "50%",
                        left: "50%",
                        translateX: "-50%",
                        translateY: "-50%",
                        transformOrigin: "50% -100px"
                      }}
                    />
                  </div>
                </motion.div>

                {/* Text */}
                <div className="flex-1 text-center md:text-left">
                  <motion.div
                    className="inline-block px-3 py-1 rounded-full bg-neon-green/10 border border-neon-green/20 mb-4"
                    whileInView={{ opacity: [0, 1] }}
                    viewport={{ once: true }}
                  >
                    <span className="text-xs font-mono text-neon-green">0{index + 1}</span>
                  </motion.div>
                  <h3 className="text-3xl font-bold text-foreground mb-4">
                    {point.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NarrativeSection;
