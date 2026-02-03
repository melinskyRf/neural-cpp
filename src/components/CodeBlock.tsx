import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface CodeBlockProps {
  code: string;
  title?: string;
  className?: string;
}

const CodeBlock = ({ code, title = 'main.cpp', className = '' }: CodeBlockProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const highlightCode = (text: string) => {
    return text
      .replace(/(#include|using|namespace|int|void|return|for|if|else|while|class|public|private|template|typename|const|auto|std|inline|static|constexpr)/g, '<span class="text-purple-400">$1</span>')
      .replace(/(<[^>]*>)/g, '<span class="text-cyan-400">$1</span>')
      .replace(/(\/\/.*)/g, '<span class="text-gray-500 italic">$1</span>')
      .replace(/(".*?")/g, '<span class="text-emerald-400">$1</span>')
      .replace(/\b(\d+)\b/g, '<span class="text-orange-400">$1</span>')
      .replace(/(cout|cin|endl|vector|string|map|set|sort|push_back|size|begin|end)/g, '<span class="text-yellow-400">$1</span>');
  };

  const lines = code.split('\n');

  return (
    <motion.div
      ref={ref}
      className={`code-block overflow-hidden ${className}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-black/50 border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <span className="text-xs text-muted-foreground ml-2 font-mono">{title}</span>
      </div>

      {/* Code content */}
      <div className="p-4 overflow-x-auto">
        <pre className="text-sm leading-relaxed">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              className="flex"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <span className="w-8 text-right pr-4 text-muted-foreground/50 select-none text-xs">
                {i + 1}
              </span>
              <code 
                className="flex-1"
                dangerouslySetInnerHTML={{ __html: highlightCode(line) || '&nbsp;' }}
              />
            </motion.div>
          ))}
        </pre>
      </div>
    </motion.div>
  );
};

export default CodeBlock;
