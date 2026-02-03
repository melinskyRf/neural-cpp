import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import CodeBlock from './CodeBlock';
import { ArrowRight } from 'lucide-react';

const codeExamples = [
  {
    id: 'sorting',
    title: 'Sorting Otimizado',
    description: 'Algoritmos de ordenação com otimização de cache e branch prediction.',
    before: `void bubble_sort(int arr[], int n) {
    for (int i = 0; i < n-1; i++)
        for (int j = 0; j < n-i-1; j++)
            if (arr[j] > arr[j+1])
                swap(arr[j], arr[j+1]);
}`,
    after: `template<typename Iter>
void optimized_sort(Iter begin, Iter end) {
    if (std::distance(begin, end) <= 16) {
        insertion_sort(begin, end);
        return;
    }
    std::sort(begin, end);
}`
  },
  {
    id: 'memory',
    title: 'Gerenciamento de Memória',
    description: 'Smart pointers e RAII para código seguro e eficiente.',
    before: `class DataHandler {
    int* data;
public:
    DataHandler() { data = new int[100]; }
    ~DataHandler() { delete[] data; }
    // Missing copy constructor!
};`,
    after: `class DataHandler {
    std::unique_ptr<int[]> data;
public:
    DataHandler() 
        : data(std::make_unique<int[]>(100)) {}
    // Automatic cleanup, no leaks!
};`
  },
  {
    id: 'parallel',
    title: 'Paralelização',
    description: 'Transformação automática para código multi-thread.',
    before: `double sum = 0.0;
for (int i = 0; i < n; i++) {
    sum += data[i] * data[i];
}
return sum;`,
    after: `return std::transform_reduce(
    std::execution::par_unseq,
    data.begin(), data.end(),
    0.0,
    std::plus<>(),
    [](double x) { return x * x; }
);`
  }
];

const CodeExamplesSection = () => {
  const [activeExample, setActiveExample] = useState(codeExamples[0].id);
  const currentExample = codeExamples.find(e => e.id === activeExample)!;

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-green/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Veja a </span>
            <span className="text-gradient-neon">Transformação</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            De código funcional para código otimizado. Nossa IA analisa, 
            refatora e aplica as melhores práticas automaticamente.
          </p>
        </ScrollReveal>

        {/* Example tabs */}
        <ScrollReveal className="flex flex-wrap justify-center gap-3 mb-12">
          {codeExamples.map((example) => (
            <motion.button
              key={example.id}
              onClick={() => setActiveExample(example.id)}
              className={`px-5 py-2.5 rounded-lg font-mono text-sm transition-all duration-300 ${
                activeExample === example.id
                  ? 'bg-neon-green text-black'
                  : 'bg-card border border-white/10 text-muted-foreground hover:border-neon-green/50 hover:text-foreground'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {example.title}
            </motion.button>
          ))}
        </ScrollReveal>

        {/* Description */}
        <AnimatePresence mode="wait">
          <motion.p
            key={currentExample.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center text-muted-foreground mb-8"
          >
            {currentExample.description}
          </motion.p>
        </AnimatePresence>

        {/* Code comparison */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <AnimatePresence mode="wait">
            <motion.div
              key={`before-${currentExample.id}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-3 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <span className="text-sm font-mono text-muted-foreground">Before</span>
              </div>
              <CodeBlock code={currentExample.before} title="original.cpp" />
            </motion.div>
          </AnimatePresence>

          {/* Arrow indicator (desktop) */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-16 z-20">
            <motion.div
              className="w-12 h-12 rounded-full bg-neon-green/20 border border-neon-green/30 flex items-center justify-center"
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight className="w-6 h-6 text-neon-green" />
            </motion.div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`after-${currentExample.id}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-3 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-neon-green" />
                <span className="text-sm font-mono text-neon-green">After AI Optimization</span>
              </div>
              <CodeBlock code={currentExample.after} title="optimized.cpp" className="border border-neon-green/20" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default CodeExamplesSection;
