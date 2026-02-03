import ScrollReveal from './ScrollReveal';
import FeatureCard from './FeatureCard';
import { Code, Zap, Bug, MessageSquare, Cpu, Shield } from 'lucide-react';

const features = [
  {
    icon: Code,
    title: "Geração de Código",
    description: "Descreva o que precisa e receba código C++ pronto para uso, seguindo as melhores práticas e convenções modernas."
  },
  {
    icon: Zap,
    title: "Otimização Automática",
    description: "Análise de performance em tempo real com sugestões de otimização para loops, alocação de memória e algoritmos."
  },
  {
    icon: Bug,
    title: "Debugging Inteligente",
    description: "Identifica bugs, memory leaks e undefined behaviors antes da compilação, com explicações detalhadas."
  },
  {
    icon: MessageSquare,
    title: "Comentários Automáticos",
    description: "Documentação gerada automaticamente que explica a lógica do código de forma clara e profissional."
  },
  {
    icon: Cpu,
    title: "Multi-Arquitetura",
    description: "Código otimizado para diferentes arquiteturas: x86, ARM, CUDA. SIMD e vetorização quando possível."
  },
  {
    icon: Shield,
    title: "Análise de Segurança",
    description: "Detecção de vulnerabilidades como buffer overflow, use-after-free e injection antes do deploy."
  }
];

const FeaturesSection = () => {
  return (
    <section className="relative py-32">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Recursos </span>
            <span className="text-gradient-neon">Poderosos</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tudo que você precisa para escrever C++ de alto nível, 
            em uma única ferramenta alimentada por IA.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
