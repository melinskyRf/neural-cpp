import { useMemo } from 'react';

interface SyntaxHighlighterProps {
  code: string;
  language?: 'cpp' | 'cmake' | 'markdown';
}

const SyntaxHighlighter = ({ code, language = 'cpp' }: SyntaxHighlighterProps) => {
  const highlightedCode = useMemo(() => {
    if (!code) return [];

    const lines = code.split('\n');
    
    return lines.map((line) => {
      let highlighted = line
        // Escape HTML first
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      if (language === 'cpp') {
        highlighted = highlighted
          // Comments (must be first to avoid interference)
          .replace(/(\/\/.*$)/gm, '<span class="text-gray-500 italic">$1</span>')
          // Preprocessor directives
          .replace(/(#\s*(?:include|pragma|define|ifndef|ifdef|endif|if|else|elif))/g, '<span class="text-pink-400">$1</span>')
          // Include paths
          .replace(/(&lt;[^&]*&gt;)/g, '<span class="text-orange-300">$1</span>')
          // Keywords (control flow)
          .replace(/\b(if|else|for|while|do|switch|case|break|continue|return|goto|default)\b/g, '<span class="text-pink-400 font-semibold">$1</span>')
          // Keywords (types and modifiers)
          .replace(/\b(int|void|bool|char|float|double|long|short|unsigned|signed|auto|const|constexpr|static|inline|virtual|override|final|explicit|mutable|volatile|extern|register)\b/g, '<span class="text-cyan-400">$1</span>')
          // Keywords (class/struct)
          .replace(/\b(class|struct|union|enum|namespace|template|typename|using|typedef|public|private|protected|friend)\b/g, '<span class="text-purple-400 font-semibold">$1</span>')
          // Keywords (memory)
          .replace(/\b(new|delete|nullptr|this|sizeof|alignof|decltype|noexcept)\b/g, '<span class="text-pink-400">$1</span>')
          // STD types and containers
          .replace(/\b(std|vector|string|map|set|unordered_map|unordered_set|array|deque|list|queue|stack|pair|tuple|unique_ptr|shared_ptr|weak_ptr|optional|variant|any|size_t|int8_t|int16_t|int32_t|int64_t|uint8_t|uint16_t|uint32_t|uint64_t)\b/g, '<span class="text-teal-400">$1</span>')
          // STD functions
          .replace(/\b(cout|cin|cerr|endl|begin|end|rbegin|rend|size|empty|push_back|pop_back|insert|erase|find|sort|copy|move|forward|make_unique|make_shared|make_pair|make_tuple)\b/g, '<span class="text-yellow-300">$1</span>')
          // Execution policies
          .replace(/\b(execution|par|par_unseq|seq|unseq)\b/g, '<span class="text-emerald-400">$1</span>')
          // SIMD intrinsics
          .replace(/\b(__m128|__m256|__m512|_mm\w*|_mm256\w*|_mm512\w*)\b/g, '<span class="text-orange-400">$1</span>')
          // Strings
          .replace(/("(?:[^"\\]|\\.)*")/g, '<span class="text-emerald-300">$1</span>')
          // Numbers
          .replace(/\b(\d+\.?\d*[fFuUlL]*)\b/g, '<span class="text-orange-300">$1</span>')
          // Function calls (word followed by parenthesis)
          .replace(/\b([a-zA-Z_]\w*)\s*(?=\()/g, '<span class="text-sky-300">$1</span>')
          // Operators
          .replace(/(\+\+|--|&amp;&amp;|\|\||==|!=|&lt;=|&gt;=|&lt;&lt;|&gt;&gt;|\+=|-=|\*=|\/=|%=|&amp;=|\|=|\^=|::|-&gt;)/g, '<span class="text-pink-300">$1</span>')
          // Boolean values
          .replace(/\b(true|false)\b/g, '<span class="text-orange-400">$1</span>')
          // Common macros
          .replace(/\b([A-Z][A-Z0-9_]+)\b/g, '<span class="text-blue-300">$1</span>');
      } else if (language === 'cmake') {
        highlighted = highlighted
          .replace(/(#.*$)/gm, '<span class="text-gray-500 italic">$1</span>')
          .replace(/\b(cmake_minimum_required|project|set|add_executable|target_link_libraries|find_package|include_directories|add_library|install|message|if|else|endif|elseif|foreach|endforeach|function|endfunction|macro|endmacro|option|configure_file)\b/gi, '<span class="text-cyan-400 font-semibold">$1</span>')
          .replace(/\b(VERSION|REQUIRED|ON|OFF|TRUE|FALSE|AND|OR|NOT)\b/g, '<span class="text-pink-400">$1</span>')
          .replace(/(\$\{[^}]+\})/g, '<span class="text-yellow-300">$1</span>')
          .replace(/("(?:[^"\\]|\\.)*")/g, '<span class="text-emerald-300">$1</span>');
      } else if (language === 'markdown') {
        highlighted = highlighted
          .replace(/^(#{1,6}\s.*$)/gm, '<span class="text-cyan-400 font-bold">$1</span>')
          .replace(/(`[^`]+`)/g, '<span class="text-emerald-300 bg-white/5 px-1 rounded">$1</span>')
          .replace(/(\*\*[^*]+\*\*)/g, '<span class="text-foreground font-bold">$1</span>')
          .replace(/(\*[^*]+\*)/g, '<span class="text-foreground italic">$1</span>');
      }

      return highlighted;
    });
  }, [code, language]);

  const getLanguageFromFile = (fileName: string): 'cpp' | 'cmake' | 'markdown' => {
    if (fileName.endsWith('.cpp') || fileName.endsWith('.hpp') || fileName.endsWith('.h') || fileName.endsWith('.cc')) {
      return 'cpp';
    }
    if (fileName.toLowerCase().includes('cmake')) {
      return 'cmake';
    }
    if (fileName.endsWith('.md')) {
      return 'markdown';
    }
    return 'cpp';
  };

  return (
    <div className="font-mono text-sm leading-6">
      {highlightedCode.map((line, index) => (
        <div 
          key={index} 
          className="flex group hover:bg-white/[0.02] transition-colors"
        >
          <span className="w-12 flex-shrink-0 text-right pr-4 text-muted-foreground/40 select-none text-xs leading-6 group-hover:text-muted-foreground/60">
            {index + 1}
          </span>
          <code 
            className="flex-1 whitespace-pre"
            dangerouslySetInnerHTML={{ __html: line || '&nbsp;' }}
          />
        </div>
      ))}
    </div>
  );
};

export { SyntaxHighlighter, type SyntaxHighlighterProps };
export default SyntaxHighlighter;
