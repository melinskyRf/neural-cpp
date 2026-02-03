import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  Check, 
  ChevronRight,
  Clock,
  Cpu,
  MemoryStick,
  Gauge,
  Sparkles,
  ArrowRight,
  AlertTriangle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Optimization {
  id: string;
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  category: 'performance' | 'memory' | 'cpu' | 'readability';
  line?: number;
  before?: string;
  after?: string;
  applied: boolean;
}

interface OptimizationPanelProps {
  code: string;
  onOptimize: (optimizations: Optimization[]) => void;
  isGenerating: boolean;
}

const OptimizationPanel = ({ code, onOptimize, isGenerating }: OptimizationPanelProps) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [optimizations, setOptimizations] = useState<Optimization[]>([]);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [expandedOptimization, setExpandedOptimization] = useState<string | null>(null);

  const sampleOptimizations: Optimization[] = [
    {
      id: '1',
      title: 'Loop Unrolling',
      description: 'Desenrolar loops pequenos para reduzir overhead de iteração e melhorar pipelining do processador.',
      impact: 'high',
      category: 'performance',
      line: 12,
      before: 'for (int i = 0; i < 4; ++i) { data[i] = i; }',
      after: 'data[0] = 0; data[1] = 1; data[2] = 2; data[3] = 3;',
      applied: false,
    },
    {
      id: '2',
      title: 'Move Semantics',
      description: 'Usar std::move para evitar cópias desnecessárias em objetos grandes.',
      impact: 'high',
      category: 'memory',
      line: 8,
      before: 'auto result = compute();',
      after: 'auto result = std::move(compute());',
      applied: false,
    },
    {
      id: '3',
      title: 'Reserve Memory',
      description: 'Pré-alocar memória em vectors para evitar realocações durante push_back.',
      impact: 'medium',
      category: 'memory',
      line: 5,
      before: 'std::vector<int> vec;',
      after: 'std::vector<int> vec; vec.reserve(expected_size);',
      applied: false,
    },
    {
      id: '4',
      title: 'Cache-Friendly Access',
      description: 'Reorganizar acesso a arrays para melhorar localidade de cache.',
      impact: 'high',
      category: 'cpu',
      line: 15,
      before: 'for(j) for(i) matrix[i][j]',
      after: 'for(i) for(j) matrix[i][j]',
      applied: false,
    },
    {
      id: '5',
      title: 'constexpr Computation',
      description: 'Mover cálculos para tempo de compilação usando constexpr.',
      impact: 'medium',
      category: 'performance',
      line: 3,
      before: 'const int SIZE = calculateSize();',
      after: 'constexpr int SIZE = 1024;',
      applied: false,
    },
  ];

  const handleAnalyze = () => {
    if (!code.trim()) return;
    
    setIsAnalyzing(true);
    setProgress(0);
    setOptimizations([]);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          setHasAnalyzed(true);
          // Select random 3-4 optimizations
          const shuffled = [...sampleOptimizations].sort(() => 0.5 - Math.random());
          setOptimizations(shuffled.slice(0, Math.floor(Math.random() * 2) + 3));
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const applyOptimization = (id: string) => {
    setOptimizations(prev => 
      prev.map(opt => opt.id === id ? { ...opt, applied: true } : opt)
    );
  };

  const applyAllOptimizations = () => {
    const applied = optimizations.map(opt => ({ ...opt, applied: true }));
    setOptimizations(applied);
    onOptimize(applied);
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'low': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return '';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'performance': return <Gauge className="w-4 h-4" />;
      case 'memory': return <MemoryStick className="w-4 h-4" />;
      case 'cpu': return <Cpu className="w-4 h-4" />;
      default: return <Zap className="w-4 h-4" />;
    }
  };

  const appliedCount = optimizations.filter(o => o.applied).length;

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="text-center space-y-3">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-neon-blue/20 to-cyan-500/20 flex items-center justify-center border border-neon-blue/30"
          >
            <Zap className="w-8 h-8 text-neon-blue" />
          </motion.div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Otimização Inteligente
            </h3>
            <p className="text-sm text-muted-foreground">
              Análise automática de performance e sugestões de melhoria
            </p>
          </div>
        </div>

        {/* Analyze Button / Progress */}
        <AnimatePresence mode="wait">
          {isAnalyzing ? (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-3"
            >
              <Progress value={progress} className="h-2" />
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Sparkles className="w-4 h-4 text-neon-blue" />
                </motion.div>
                <span>Analisando código... {progress}%</span>
              </div>
            </motion.div>
          ) : !hasAnalyzed ? (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <Button
                onClick={handleAnalyze}
                disabled={!code.trim() || isGenerating}
                className="w-full bg-gradient-to-r from-neon-blue to-cyan-500 text-black font-mono font-bold h-12"
              >
                <Zap className="w-4 h-4 mr-2" />
                Analisar e Otimizar
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-2">
                A IA analisará seu código e sugerirá otimizações
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {/* Summary */}
              <div className="p-3 rounded-lg bg-neon-blue/5 border border-neon-blue/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-neon-blue" />
                    <span className="text-sm font-medium text-foreground">
                      {optimizations.length} otimizações encontradas
                    </span>
                  </div>
                  <Badge variant="outline" className="text-xs border-neon-blue/30 text-neon-blue">
                    {appliedCount}/{optimizations.length} aplicadas
                  </Badge>
                </div>
              </div>

              {/* Apply All Button */}
              {appliedCount < optimizations.length && (
                <Button
                  onClick={applyAllOptimizations}
                  variant="outline"
                  className="w-full border-neon-blue/30 text-neon-blue hover:bg-neon-blue/10"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Aplicar Todas
                </Button>
              )}

              {/* Optimizations List */}
              <div className="space-y-2">
                {optimizations.map((opt, index) => (
                  <motion.div
                    key={opt.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`rounded-lg border transition-all ${
                      opt.applied 
                        ? 'bg-emerald-500/5 border-emerald-500/30' 
                        : 'bg-card/50 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div
                      className="p-3 cursor-pointer"
                      onClick={() => setExpandedOptimization(
                        expandedOptimization === opt.id ? null : opt.id
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${
                          opt.applied ? 'bg-emerald-500/20 text-emerald-400' : 'bg-neon-blue/20 text-neon-blue'
                        }`}>
                          {opt.applied ? <Check className="w-4 h-4" /> : getCategoryIcon(opt.category)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-medium text-foreground truncate">
                              {opt.title}
                            </span>
                            <Badge className={`text-xs ${getImpactColor(opt.impact)}`}>
                              {opt.impact}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {opt.description}
                          </p>
                          {opt.line && (
                            <span className="text-xs text-muted-foreground/60 mt-1 inline-block">
                              Linha {opt.line}
                            </span>
                          )}
                        </div>
                        <ChevronRight 
                          className={`w-4 h-4 text-muted-foreground transition-transform ${
                            expandedOptimization === opt.id ? 'rotate-90' : ''
                          }`}
                        />
                      </div>
                    </div>

                    {/* Expanded content */}
                    <AnimatePresence>
                      {expandedOptimization === opt.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="px-3 pb-3 space-y-3">
                            <div className="grid grid-cols-1 gap-2">
                              {opt.before && (
                                <div className="p-2 rounded bg-red-500/10 border border-red-500/20">
                                  <span className="text-xs text-red-400 block mb-1">Antes:</span>
                                  <code className="text-xs text-muted-foreground font-mono">
                                    {opt.before}
                                  </code>
                                </div>
                              )}
                              {opt.after && (
                                <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20">
                                  <span className="text-xs text-emerald-400 block mb-1">Depois:</span>
                                  <code className="text-xs text-emerald-300 font-mono">
                                    {opt.after}
                                  </code>
                                </div>
                              )}
                            </div>
                            {!opt.applied && (
                              <Button
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  applyOptimization(opt.id);
                                }}
                                className="w-full bg-neon-blue/20 text-neon-blue hover:bg-neon-blue/30 border border-neon-blue/30"
                              >
                                <ArrowRight className="w-3 h-3 mr-1" />
                                Aplicar Otimização
                              </Button>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>

              {/* Re-analyze button */}
              <Button
                variant="ghost"
                onClick={handleAnalyze}
                className="w-full text-muted-foreground hover:text-foreground"
              >
                <Clock className="w-4 h-4 mr-2" />
                Analisar Novamente
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tips */}
        <div className="p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-yellow-400 mt-0.5" />
            <div className="text-xs text-muted-foreground">
              <span className="text-yellow-400 font-medium">Dica:</span> Sempre teste seu código após aplicar otimizações para garantir que o comportamento se mantém correto.
            </div>
          </div>
        </div>
      </div>
    </ScrollArea>
  );
};

export default OptimizationPanel;
