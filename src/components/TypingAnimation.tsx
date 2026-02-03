import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TypingAnimationProps {
  code: string;
  speed?: number;
  className?: string;
}

const TypingAnimation = ({ code, speed = 30, className = '' }: TypingAnimationProps) => {
  const [displayedCode, setDisplayedCode] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < code.length) {
      const timeout = setTimeout(() => {
        setDisplayedCode(prev => prev + code[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, code, speed]);

  // Tokenize and highlight code
  const renderHighlightedCode = (text: string) => {
    const lines = text.split('\n');
    
    return lines.map((line, lineIndex) => {
      const tokens: JSX.Element[] = [];
      let remaining = line;
      let keyIndex = 0;

      while (remaining.length > 0) {
        // Comments
        const commentMatch = remaining.match(/^(\/\/.*)/);
        if (commentMatch) {
          tokens.push(<span key={keyIndex++} className="text-gray-500 italic">{commentMatch[1]}</span>);
          remaining = remaining.slice(commentMatch[1].length);
          continue;
        }

        // Keywords
        const keywordMatch = remaining.match(/^(#include|using|namespace|int|void|return|for|if|else|while|class|public|private|template|typename|const|auto|std)\b/);
        if (keywordMatch) {
          tokens.push(<span key={keyIndex++} className="text-purple-400">{keywordMatch[1]}</span>);
          remaining = remaining.slice(keywordMatch[1].length);
          continue;
        }

        // Angle brackets (includes)
        const angleMatch = remaining.match(/^(<[^>]+>)/);
        if (angleMatch) {
          tokens.push(<span key={keyIndex++} className="text-cyan-400">{angleMatch[1]}</span>);
          remaining = remaining.slice(angleMatch[1].length);
          continue;
        }

        // Strings
        const stringMatch = remaining.match(/^("[^"]*")/);
        if (stringMatch) {
          tokens.push(<span key={keyIndex++} className="text-emerald-400">{stringMatch[1]}</span>);
          remaining = remaining.slice(stringMatch[1].length);
          continue;
        }

        // Function calls
        const funcMatch = remaining.match(/^([a-zA-Z_][a-zA-Z0-9_]*)(\s*\()/);
        if (funcMatch) {
          tokens.push(<span key={keyIndex++} className="text-yellow-400">{funcMatch[1]}</span>);
          tokens.push(<span key={keyIndex++}>{funcMatch[2]}</span>);
          remaining = remaining.slice(funcMatch[0].length);
          continue;
        }

        // Numbers
        const numberMatch = remaining.match(/^(\d+)/);
        if (numberMatch) {
          tokens.push(<span key={keyIndex++} className="text-orange-400">{numberMatch[1]}</span>);
          remaining = remaining.slice(numberMatch[1].length);
          continue;
        }

        // Regular character
        tokens.push(<span key={keyIndex++}>{remaining[0]}</span>);
        remaining = remaining.slice(1);
      }

      return (
        <div key={lineIndex}>
          {tokens}
          {lineIndex < lines.length - 1 ? '\n' : ''}
        </div>
      );
    });
  };

  return (
    <motion.div 
      className={`font-mono ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <pre className="whitespace-pre-wrap">
        <code>
          {renderHighlightedCode(displayedCode)}
          <span className="animate-pulse text-neon-green">▋</span>
        </code>
      </pre>
    </motion.div>
  );
};

export default TypingAnimation;
