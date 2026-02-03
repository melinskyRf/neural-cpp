import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Play, Sparkles, Copy, Check } from 'lucide-react';

interface DemoDialogProps {
  children: React.ReactNode;
}

const sampleOutputs = [
  `#include <vector>
#include <algorithm>
#include <execution>

template<typename T>
void parallel_sort(std::vector<T>& data) {
    std::sort(std::execution::par_unseq,
              data.begin(), data.end());
}`,
  `// AI-optimized with SIMD instructions
#pragma omp simd
for (int i = 0; i < n; i++) {
    result[i] = a[i] * b[i] + c[i];
}`,
  `class SmartBuffer {
    std::unique_ptr<uint8_t[]> data_;
    size_t size_;
public:
    SmartBuffer(size_t n) 
        : data_(std::make_unique<uint8_t[]>(n))
        , size_(n) {}
    // Zero-copy, RAII-compliant
};`
];

const DemoDialog = ({ children }: DemoDialogProps) => {
  const [prompt, setPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setOutput('');
    
    // Simulate AI generation
    setTimeout(() => {
      const randomOutput = sampleOutputs[Math.floor(Math.random() * sampleOutputs.length)];
      let currentIndex = 0;
      
      const typeInterval = setInterval(() => {
        if (currentIndex < randomOutput.length) {
          setOutput(randomOutput.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(typeInterval);
          setIsGenerating(false);
        }
      }, 15);
    }, 500);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[700px] bg-background border border-white/10">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <Sparkles className="w-5 h-5 text-neon-green" />
            Demonstração da IA
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Descreva o que você precisa e veja a IA gerar código C++ otimizado em tempo real.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Input area */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Descreva sua necessidade:
            </label>
            <Textarea
              placeholder="Ex: Crie uma função para ordenar um vetor de forma paralela..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="min-h-[80px] bg-card border-white/10 text-foreground placeholder:text-muted-foreground focus:border-neon-green/50 focus:ring-neon-green/20"
            />
          </div>

          {/* Generate button */}
          <Button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="w-full bg-neon-green text-black hover:bg-neon-green/90 font-mono"
          >
            {isGenerating ? (
              <motion.div
                className="flex items-center gap-2"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Sparkles className="w-4 h-4" />
                Gerando...
              </motion.div>
            ) : (
              <span className="flex items-center gap-2">
                <Play className="w-4 h-4" />
                Gerar Código
              </span>
            )}
          </Button>

          {/* Output area */}
          {(output || isGenerating) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative"
            >
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-neon-green">
                  Código Gerado:
                </label>
                {output && !isGenerating && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopy}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-neon-green" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                )}
              </div>
              <div className="code-block p-4 min-h-[150px] overflow-auto">
                <pre className="font-mono text-sm text-foreground/90 whitespace-pre-wrap">
                  {output}
                  {isGenerating && (
                    <span className="animate-pulse text-neon-green">▋</span>
                  )}
                </pre>
              </div>
            </motion.div>
          )}

          {/* Sample prompts */}
          <div className="pt-4 border-t border-white/10">
            <p className="text-xs text-muted-foreground mb-2">Experimente:</p>
            <div className="flex flex-wrap gap-2">
              {[
                'Ordenação paralela',
                'Smart pointer',
                'Loop SIMD',
              ].map((sample) => (
                <button
                  key={sample}
                  onClick={() => setPrompt(sample)}
                  className="px-3 py-1 text-xs rounded-full bg-card border border-white/10 text-muted-foreground hover:border-neon-green/50 hover:text-foreground transition-colors"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DemoDialog;
