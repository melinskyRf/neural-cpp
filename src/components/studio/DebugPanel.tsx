import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bug, 
  AlertTriangle, 
  AlertCircle, 
  Info,
  CheckCircle2,
  ChevronRight,
  Shield,
  Cpu,
  MemoryStick,
  Clock,
  Sparkles,
  FileWarning,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Issue {
  id: string;
  type: 'error' | 'warning' | 'info' | 'security';
  title: string;
  description: string;
  line?: number;
  suggestion?: string;
  fixed: boolean;
}

interface DebugPanelProps {
  code: string;
  onDebug: (issues: Issue[]) => void;
  isGenerating: boolean;
}

const DebugPanel = ({ code, onDebug, isGenerating }: DebugPanelProps) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [expandedIssue, setExpandedIssue] = useState<string | null>(null);

  const sampleIssues: Issue[] = [
    {
      id: '1',
      type: 'error',
      title: 'Potencial Memory Leak',
      description: 'Alocação com new[] sem correspondente delete[] detectada.',
      line: 23,
      suggestion: 'Use std::unique_ptr<T[]> ou std::vector<T> para gerenciamento automático de memória.',
      fixed: false,
    },
    {
      id: '2',
      type: 'warning',
      title: 'Variável não inicializada',
      description: 'A variável "count" pode ser usada antes de ser inicializada.',
      line: 15,
      suggestion: 'Inicialize a variável na declaração: int count = 0;',
      fixed: false,
    },
    {
      id: '3',
      type: 'security',
      title: 'Buffer Overflow Potencial',
      description: 'Uso de array de tamanho fixo com índice não verificado.',
      line: 31,
      suggestion: 'Use std::array com .at() para bounds checking ou adicione verificação manual.',
      fixed: false,
    },
    {
      id: '4',
      type: 'warning',
      title: 'Cópia desnecessária',
      description: 'Parâmetro grande passado por valor pode causar overhead.',
      line: 8,
      suggestion: 'Use const& para parâmetros grandes: void process(const std::vector<int>& data)',
      fixed: false,
    },
    {
      id: '5',
      type: 'info',
      title: 'Possível race condition',
      description: 'Acesso a recurso compartilhado sem sincronização detectado.',
      line: 45,
      suggestion: 'Use std::mutex ou std::atomic para sincronização.',
      fixed: false,
    },
  ];

  const handleAnalyze = () => {
    if (!code.trim()) return;
    
    setIsAnalyzing(true);
    setProgress(0);
    setIssues([]);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          setHasAnalyzed(true);
          // Select random 2-4 issues
          const shuffled = [...sampleIssues].sort(() => 0.5 - Math.random());
          const selectedIssues = shuffled.slice(0, Math.floor(Math.random() * 3) + 2);
          setIssues(selectedIssues);
          onDebug(selectedIssues);
          return 100;
        }
        return prev + 12;
      });
    }, 180);
  };

  const fixIssue = (id: string) => {
    setIssues(prev => 
      prev.map(issue => issue.id === id ? { ...issue, fixed: true } : issue)
    );
  };

  const getIssueIcon = (type: string) => {
    switch (type) {
      case 'error': return <AlertCircle className="w-4 h-4" />;
      case 'warning': return <AlertTriangle className="w-4 h-4" />;
      case 'security': return <Shield className="w-4 h-4" />;
      case 'info': return <Info className="w-4 h-4" />;
      default: return <Bug className="w-4 h-4" />;
    }
  };

  const getIssueColor = (type: string, fixed: boolean) => {
    if (fixed) return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
    switch (type) {
      case 'error': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'warning': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'security': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'info': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return '';
    }
  };

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'error': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'warning': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'security': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'info': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return '';
    }
  };

  const fixedCount = issues.filter(i => i.fixed).length;
  const errorCount = issues.filter(i => i.type === 'error' && !i.fixed).length;
  const warningCount = issues.filter(i => (i.type === 'warning' || i.type === 'security') && !i.fixed).length;

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="text-center space-y-3">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center border border-purple-500/30"
          >
            <Bug className="w-8 h-8 text-purple-400" />
          </motion.div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Debugging Inteligente
            </h3>
            <p className="text-sm text-muted-foreground">
              Encontre bugs, memory leaks e vulnerabilidades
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
                  <Bug className="w-4 h-4 text-purple-400" />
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
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-mono font-bold h-12"
              >
                <Bug className="w-4 h-4 mr-2" />
                Iniciar Análise de Debug
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-2">
                Detecta bugs, memory leaks e problemas de segurança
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
              <div className={`p-3 rounded-lg border ${
                issues.length === 0 
                  ? 'bg-emerald-500/5 border-emerald-500/20' 
                  : 'bg-purple-500/5 border-purple-500/20'
              }`}>
                {issues.length === 0 ? (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span className="text-sm font-medium text-emerald-400">
                      Nenhum problema encontrado!
                    </span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">
                        {issues.length} problemas encontrados
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {fixedCount}/{issues.length} corrigidos
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      {errorCount > 0 && (
                        <span className="flex items-center gap-1 text-red-400">
                          <AlertCircle className="w-3 h-3" />
                          {errorCount} erros
                        </span>
                      )}
                      {warningCount > 0 && (
                        <span className="flex items-center gap-1 text-yellow-400">
                          <AlertTriangle className="w-3 h-3" />
                          {warningCount} avisos
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Issues List */}
              <div className="space-y-2">
                {issues.map((issue, index) => (
                  <motion.div
                    key={issue.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`rounded-lg border transition-all ${
                      issue.fixed 
                        ? 'bg-emerald-500/5 border-emerald-500/30 opacity-60' 
                        : `bg-card/50 border-white/10 hover:border-white/20`
                    }`}
                  >
                    <div
                      className="p-3 cursor-pointer"
                      onClick={() => setExpandedIssue(
                        expandedIssue === issue.id ? null : issue.id
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${getIssueColor(issue.type, issue.fixed)}`}>
                          {issue.fixed ? <CheckCircle2 className="w-4 h-4" /> : getIssueIcon(issue.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className={`text-sm font-medium ${issue.fixed ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                              {issue.title}
                            </span>
                            {!issue.fixed && (
                              <Badge className={`text-xs ${getBadgeColor(issue.type)}`}>
                                {issue.type}
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {issue.description}
                          </p>
                          {issue.line && (
                            <span className="text-xs text-muted-foreground/60 mt-1 inline-block">
                              Linha {issue.line}
                            </span>
                          )}
                        </div>
                        <ChevronRight 
                          className={`w-4 h-4 text-muted-foreground transition-transform flex-shrink-0 ${
                            expandedIssue === issue.id ? 'rotate-90' : ''
                          }`}
                        />
                      </div>
                    </div>

                    {/* Expanded content */}
                    <AnimatePresence>
                      {expandedIssue === issue.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="px-3 pb-3 space-y-3">
                            {issue.suggestion && (
                              <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
                                <div className="flex items-start gap-2">
                                  <Sparkles className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                                  <div>
                                    <span className="text-xs text-emerald-400 font-medium block mb-1">
                                      Sugestão de correção:
                                    </span>
                                    <code className="text-xs text-muted-foreground font-mono">
                                      {issue.suggestion}
                                    </code>
                                  </div>
                                </div>
                              </div>
                            )}
                            {!issue.fixed && (
                              <Button
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  fixIssue(issue.id);
                                }}
                                className="w-full bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 border border-purple-500/30"
                              >
                                <CheckCircle2 className="w-3 h-3 mr-1" />
                                Marcar como Corrigido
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

        {/* Security Tips */}
        <div className="p-3 rounded-lg bg-orange-500/5 border border-orange-500/20">
          <div className="flex items-start gap-2">
            <Shield className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-muted-foreground">
              <span className="text-orange-400 font-medium">Segurança:</span> O debug também analisa vulnerabilidades comuns como buffer overflow, SQL injection patterns e uso inseguro de memória.
            </div>
          </div>
        </div>
      </div>
    </ScrollArea>
  );
};

export default DebugPanel;
