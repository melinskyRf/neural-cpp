import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Play,
  Sparkles,
  Copy,
  Check,
  Download,
  Settings,
  Terminal,
  Code2,
  Zap,
  Bug,
  MessageSquare,
  ChevronRight,
  ChevronDown,
  File,
  Folder,
  Plus,
  X,
  Maximize2,
  Minimize2,
  RotateCcw,
  Save,
  Trash2,
  ArrowLeft,
  FileCode,
  Rocket,
  FolderOpen,
  FileText,
  Hash,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import SyntaxHighlighter from '@/components/studio/SyntaxHighlighter';
import OptimizationPanel from '@/components/studio/OptimizationPanel';
import DebugPanel from '@/components/studio/DebugPanel';

// File tree structure
interface FileNode {
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
  content?: string;
}

// Terminal messages
interface TerminalMessage {
  type: 'info' | 'success' | 'error' | 'warning' | 'output' | 'command';
  content: string;
  timestamp: Date;
}

// Sample code outputs for demo - simulating AI generation
const sampleOutputs: Record<string, { files: FileNode[], mainFile: string }> = {
  'ordenação paralela': {
    mainFile: 'parallel_sort.cpp',
    files: [
      {
        name: 'src',
        type: 'folder',
        children: [
          { 
            name: 'parallel_sort.cpp', 
            type: 'file', 
            content: `#include <vector>
#include <algorithm>
#include <execution>
#include <chrono>
#include <iostream>
#include "benchmark.hpp"

// High-performance parallel sorting implementation
// Uses C++20 parallel execution policies

template<typename T>
class ParallelSorter {
public:
    // Sort using parallel unsequenced policy for maximum performance
    static void sort(std::vector<T>& data) {
        std::sort(std::execution::par_unseq,
                  data.begin(), data.end());
    }
    
    // Sort with custom comparator
    template<typename Comparator>
    static void sort_with_comparator(
        std::vector<T>& data,
        Comparator&& comparator
    ) {
        std::sort(std::execution::par_unseq,
                  data.begin(), data.end(),
                  std::forward<Comparator>(comparator));
    }
    
    // Stable sort preserving equal element order
    static void stable_sort(std::vector<T>& data) {
        std::stable_sort(std::execution::par,
                         data.begin(), data.end());
    }
};

int main() {
    // Generate test data
    constexpr size_t DATA_SIZE = 10000000;
    std::vector<int> data(DATA_SIZE);
    
    std::generate(data.begin(), data.end(), 
                  [n = 0]() mutable { return n++; });
    std::shuffle(data.begin(), data.end(), 
                 std::mt19937{std::random_device{}()});
    
    // Benchmark parallel sort
    auto duration = benchmark([&]() {
        ParallelSorter<int>::sort(data);
    });
    
    std::cout << "Sorted " << DATA_SIZE << " elements in " 
              << duration.count() << " microseconds\\n";
    std::cout << "Verification: " 
              << (std::is_sorted(data.begin(), data.end()) ? "PASSED" : "FAILED")
              << std::endl;
    
    return 0;
}` 
          },
          { 
            name: 'benchmark.hpp', 
            type: 'file', 
            content: `#pragma once
#include <chrono>
#include <functional>
#include <iostream>

// High-precision benchmark utility
template<typename Func>
auto benchmark(Func&& f) {
    auto start = std::chrono::high_resolution_clock::now();
    std::forward<Func>(f)();
    auto end = std::chrono::high_resolution_clock::now();
    return std::chrono::duration_cast<std::chrono::microseconds>(end - start);
}

// Multi-iteration benchmark for averaging
template<typename Func>
auto benchmark_average(Func&& f, size_t iterations = 10) {
    long long total = 0;
    for (size_t i = 0; i < iterations; ++i) {
        total += benchmark(f).count();
    }
    return std::chrono::microseconds(total / iterations);
}` 
          },
        ],
      },
      { 
        name: 'CMakeLists.txt', 
        type: 'file', 
        content: `cmake_minimum_required(VERSION 3.20)
project(ParallelSort LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# Enable optimizations for release
set(CMAKE_CXX_FLAGS_RELEASE "-O3 -march=native -DNDEBUG")

# Find TBB for parallel algorithms
find_package(TBB REQUIRED)

add_executable(parallel_sort src/parallel_sort.cpp)
target_link_libraries(parallel_sort PRIVATE TBB::tbb)
target_include_directories(parallel_sort PRIVATE src)` 
      },
      { 
        name: 'README.md', 
        type: 'file', 
        content: `# Parallel Sort

High-performance parallel sorting using C++20 execution policies.

## Features
- Uses \`std::execution::par_unseq\` for maximum parallelism
- Template-based design for any comparable type
- Custom comparator support
- Benchmark utilities included

## Requirements
- C++20 compatible compiler (GCC 10+, Clang 12+)
- Intel TBB library

## Build
\`\`\`bash
mkdir build && cd build
cmake -DCMAKE_BUILD_TYPE=Release ..
make -j$(nproc)
\`\`\`

## Run
\`\`\`bash
./parallel_sort
\`\`\`

## Performance
On a modern multi-core CPU, expect 5-10x speedup over sequential sort.
` 
      },
    ],
  },
  'smart pointer': {
    mainFile: 'smart_buffer.hpp',
    files: [
      {
        name: 'src',
        type: 'folder',
        children: [
          { 
            name: 'smart_buffer.hpp', 
            type: 'file', 
            content: `#pragma once
#include <memory>
#include <utility>
#include <stdexcept>
#include <algorithm>
#include <iterator>

// Custom smart buffer with automatic memory management
// Zero-overhead abstraction using unique_ptr

template<typename T>
class SmartBuffer {
private:
    std::unique_ptr<T[]> data_;
    size_t size_;
    size_t capacity_;

public:
    // Type aliases for STL compatibility
    using value_type = T;
    using reference = T&;
    using const_reference = const T&;
    using pointer = T*;
    using const_pointer = const T*;
    using iterator = T*;
    using const_iterator = const T*;

    explicit SmartBuffer(size_t initial_capacity = 16)
        : data_(std::make_unique<T[]>(initial_capacity))
        , size_(0)
        , capacity_(initial_capacity) {}

    // Move constructor - zero-copy
    SmartBuffer(SmartBuffer&& other) noexcept
        : data_(std::move(other.data_))
        , size_(std::exchange(other.size_, 0))
        , capacity_(std::exchange(other.capacity_, 0)) {}

    // Move assignment - zero-copy
    SmartBuffer& operator=(SmartBuffer&& other) noexcept {
        if (this != &other) {
            data_ = std::move(other.data_);
            size_ = std::exchange(other.size_, 0);
            capacity_ = std::exchange(other.capacity_, 0);
        }
        return *this;
    }

    // Deleted copy operations (use clone() for explicit copy)
    SmartBuffer(const SmartBuffer&) = delete;
    SmartBuffer& operator=(const SmartBuffer&) = delete;

    // Element access with bounds checking
    [[nodiscard]] reference at(size_t index) {
        if (index >= size_) {
            throw std::out_of_range("SmartBuffer: index out of range");
        }
        return data_[index];
    }

    [[nodiscard]] reference operator[](size_t index) noexcept {
        return data_[index];
    }

    // Modifiers
    void push_back(const T& value) {
        ensure_capacity();
        data_[size_++] = value;
    }

    template<typename... Args>
    reference emplace_back(Args&&... args) {
        ensure_capacity();
        data_[size_] = T(std::forward<Args>(args)...);
        return data_[size_++];
    }

    void pop_back() noexcept {
        if (size_ > 0) --size_;
    }

    void clear() noexcept { size_ = 0; }

    // Capacity
    [[nodiscard]] size_t size() const noexcept { return size_; }
    [[nodiscard]] size_t capacity() const noexcept { return capacity_; }
    [[nodiscard]] bool empty() const noexcept { return size_ == 0; }

    // Iterators
    [[nodiscard]] iterator begin() noexcept { return data_.get(); }
    [[nodiscard]] iterator end() noexcept { return data_.get() + size_; }
    [[nodiscard]] const_iterator begin() const noexcept { return data_.get(); }
    [[nodiscard]] const_iterator end() const noexcept { return data_.get() + size_; }

private:
    void ensure_capacity() {
        if (size_ >= capacity_) {
            auto new_capacity = capacity_ * 2;
            auto new_data = std::make_unique<T[]>(new_capacity);
            std::copy(begin(), end(), new_data.get());
            data_ = std::move(new_data);
            capacity_ = new_capacity;
        }
    }
};` 
          },
          { 
            name: 'main.cpp', 
            type: 'file', 
            content: `#include <iostream>
#include <string>
#include "smart_buffer.hpp"

int main() {
    // Integer buffer demonstration
    SmartBuffer<int> numbers;
    
    for (int i = 0; i < 100; ++i) {
        numbers.push_back(i * 2);
    }
    
    std::cout << "Buffer size: " << numbers.size() << std::endl;
    std::cout << "Buffer capacity: " << numbers.capacity() << std::endl;
    std::cout << "First: " << numbers[0] << ", Last: " << numbers[99] << std::endl;
    
    // Range-based for loop (STL compatible)
    int sum = 0;
    for (const auto& num : numbers) {
        sum += num;
    }
    std::cout << "Sum: " << sum << std::endl;
    
    // Move semantics demonstration
    SmartBuffer<int> moved = std::move(numbers);
    std::cout << "After move - original empty: " << numbers.empty() << std::endl;
    std::cout << "After move - new size: " << moved.size() << std::endl;
    
    return 0;
}` 
          },
        ],
      },
      { 
        name: 'README.md', 
        type: 'file', 
        content: `# Smart Buffer

A dynamic buffer with automatic memory management using modern C++ smart pointers.

## Features
- Zero-overhead abstraction
- Move semantics optimized
- STL-compatible iterators
- Bounds-checked access with .at()
- Automatic capacity growth
` 
      },
    ],
  },
  'loop simd': {
    mainFile: 'simd_processor.hpp',
    files: [
      {
        name: 'src',
        type: 'folder',
        children: [
          { 
            name: 'simd_processor.hpp', 
            type: 'file', 
            content: `#pragma once
#include <immintrin.h>
#include <vector>
#include <cstdint>
#include <cstddef>

// SIMD-optimized vector operations
// Supports AVX2 (256-bit) instructions

class SIMDProcessor {
public:
    // AVX2 vector addition (8 floats at a time)
    static void add_vectors_avx2(
        const float* __restrict a,
        const float* __restrict b,
        float* __restrict result,
        size_t n
    ) noexcept {
        size_t i = 0;
        
        // Process 8 floats per iteration (256 bits)
        for (; i + 8 <= n; i += 8) {
            __m256 va = _mm256_loadu_ps(a + i);
            __m256 vb = _mm256_loadu_ps(b + i);
            __m256 vr = _mm256_add_ps(va, vb);
            _mm256_storeu_ps(result + i, vr);
        }
        
        // Scalar fallback for remaining elements
        for (; i < n; ++i) {
            result[i] = a[i] + b[i];
        }
    }

    // Fused multiply-add: result = a * b + c
    static void fma_avx2(
        const float* __restrict a,
        const float* __restrict b,
        const float* __restrict c,
        float* __restrict result,
        size_t n
    ) noexcept {
        size_t i = 0;
        
        for (; i + 8 <= n; i += 8) {
            __m256 va = _mm256_loadu_ps(a + i);
            __m256 vb = _mm256_loadu_ps(b + i);
            __m256 vc = _mm256_loadu_ps(c + i);
            __m256 vr = _mm256_fmadd_ps(va, vb, vc);
            _mm256_storeu_ps(result + i, vr);
        }
        
        for (; i < n; ++i) {
            result[i] = a[i] * b[i] + c[i];
        }
    }

    // Dot product with AVX2
    static float dot_product_avx2(
        const float* __restrict a,
        const float* __restrict b,
        size_t n
    ) noexcept {
        __m256 sum = _mm256_setzero_ps();
        size_t i = 0;
        
        for (; i + 8 <= n; i += 8) {
            __m256 va = _mm256_loadu_ps(a + i);
            __m256 vb = _mm256_loadu_ps(b + i);
            sum = _mm256_fmadd_ps(va, vb, sum);
        }
        
        // Horizontal sum
        __m128 low = _mm256_castps256_ps128(sum);
        __m128 high = _mm256_extractf128_ps(sum, 1);
        __m128 sum128 = _mm_add_ps(low, high);
        sum128 = _mm_hadd_ps(sum128, sum128);
        sum128 = _mm_hadd_ps(sum128, sum128);
        
        float result = _mm_cvtss_f32(sum128);
        
        // Add remaining elements
        for (; i < n; ++i) {
            result += a[i] * b[i];
        }
        
        return result;
    }
};` 
          },
          { 
            name: 'main.cpp', 
            type: 'file', 
            content: `#include <iostream>
#include <vector>
#include <chrono>
#include <random>
#include "simd_processor.hpp"

int main() {
    constexpr size_t N = 10000000;
    
    // Initialize test vectors
    std::vector<float> a(N), b(N), c(N), result(N);
    std::mt19937 gen(42);
    std::uniform_real_distribution<float> dist(0.0f, 1.0f);
    
    for (size_t i = 0; i < N; ++i) {
        a[i] = dist(gen);
        b[i] = dist(gen);
        c[i] = dist(gen);
    }
    
    // Benchmark SIMD addition
    auto start = std::chrono::high_resolution_clock::now();
    SIMDProcessor::add_vectors_avx2(a.data(), b.data(), result.data(), N);
    auto end = std::chrono::high_resolution_clock::now();
    
    auto duration = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
    std::cout << "SIMD add: " << duration.count() << " μs\\n";
    
    // Benchmark dot product
    start = std::chrono::high_resolution_clock::now();
    float dot = SIMDProcessor::dot_product_avx2(a.data(), b.data(), N);
    end = std::chrono::high_resolution_clock::now();
    
    duration = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
    std::cout << "SIMD dot product: " << duration.count() << " μs\\n";
    std::cout << "Result: " << dot << std::endl;
    
    return 0;
}` 
          },
        ],
      },
    ],
  },
  'gerenciador de memória': {
    mainFile: 'pool_allocator.hpp',
    files: [
      {
        name: 'src',
        type: 'folder',
        children: [
          { 
            name: 'pool_allocator.hpp', 
            type: 'file', 
            content: `#pragma once
#include <cstddef>
#include <cstdint>
#include <memory>
#include <mutex>
#include <new>

// Thread-safe memory pool allocator
// Provides O(1) allocation and deallocation

class PoolAllocator {
private:
    struct Block {
        Block* next;
    };

    std::unique_ptr<std::byte[]> memory_;
    Block* free_list_;
    size_t block_size_;
    size_t num_blocks_;
    size_t allocated_count_;
    mutable std::mutex mutex_;

public:
    PoolAllocator(size_t block_size, size_t num_blocks)
        : block_size_(std::max(block_size, sizeof(Block)))
        , num_blocks_(num_blocks)
        , free_list_(nullptr)
        , allocated_count_(0) 
    {
        // Allocate contiguous memory pool
        size_t total_size = block_size_ * num_blocks_;
        memory_ = std::make_unique<std::byte[]>(total_size);

        // Initialize free list (LIFO)
        for (size_t i = 0; i < num_blocks_; ++i) {
            auto* block = reinterpret_cast<Block*>(
                memory_.get() + i * block_size_
            );
            block->next = free_list_;
            free_list_ = block;
        }
    }

    // Non-copyable, non-movable
    PoolAllocator(const PoolAllocator&) = delete;
    PoolAllocator& operator=(const PoolAllocator&) = delete;

    [[nodiscard]] void* allocate() {
        std::lock_guard<std::mutex> lock(mutex_);
        
        if (!free_list_) {
            throw std::bad_alloc(); // Pool exhausted
        }

        Block* block = free_list_;
        free_list_ = block->next;
        ++allocated_count_;
        
        return block;
    }

    void deallocate(void* ptr) noexcept {
        if (!ptr) return;
        
        std::lock_guard<std::mutex> lock(mutex_);
        auto* block = static_cast<Block*>(ptr);
        block->next = free_list_;
        free_list_ = block;
        --allocated_count_;
    }

    // Statistics
    [[nodiscard]] size_t block_size() const noexcept { return block_size_; }
    [[nodiscard]] size_t total_blocks() const noexcept { return num_blocks_; }
    [[nodiscard]] size_t allocated() const noexcept { 
        std::lock_guard<std::mutex> lock(mutex_);
        return allocated_count_; 
    }
    [[nodiscard]] size_t available() const noexcept { 
        std::lock_guard<std::mutex> lock(mutex_);
        return num_blocks_ - allocated_count_; 
    }
};

// Typed allocator wrapper for STL containers
template<typename T>
class PooledAllocator {
    PoolAllocator& pool_;
public:
    using value_type = T;

    explicit PooledAllocator(PoolAllocator& pool) : pool_(pool) {}

    T* allocate(size_t n) {
        if (n != 1) throw std::bad_alloc();
        return static_cast<T*>(pool_.allocate());
    }

    void deallocate(T* p, size_t) noexcept {
        pool_.deallocate(p);
    }
};` 
          },
          { 
            name: 'main.cpp', 
            type: 'file', 
            content: `#include <iostream>
#include <vector>
#include <chrono>
#include "pool_allocator.hpp"

struct GameObject {
    float x, y, z;
    float velocity_x, velocity_y, velocity_z;
    int health;
    bool active;
};

int main() {
    // Create pool for 10000 GameObjects
    PoolAllocator pool(sizeof(GameObject), 10000);
    
    std::cout << "Pool Statistics:\\n";
    std::cout << "  Block size: " << pool.block_size() << " bytes\\n";
    std::cout << "  Total blocks: " << pool.total_blocks() << "\\n";
    std::cout << "  Available: " << pool.available() << "\\n\\n";
    
    // Benchmark pool allocation vs new
    constexpr int ALLOC_COUNT = 10000;
    std::vector<void*> ptrs(ALLOC_COUNT);
    
    // Pool allocation
    auto start = std::chrono::high_resolution_clock::now();
    for (int i = 0; i < ALLOC_COUNT; ++i) {
        ptrs[i] = pool.allocate();
    }
    auto end = std::chrono::high_resolution_clock::now();
    auto pool_alloc = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
    
    std::cout << "Pool allocated: " << pool.allocated() << " blocks\\n";
    std::cout << "Pool allocation time: " << pool_alloc.count() << " μs\\n";
    
    // Deallocation
    start = std::chrono::high_resolution_clock::now();
    for (auto* ptr : ptrs) {
        pool.deallocate(ptr);
    }
    end = std::chrono::high_resolution_clock::now();
    auto pool_dealloc = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
    
    std::cout << "Pool deallocation time: " << pool_dealloc.count() << " μs\\n";
    std::cout << "Available after dealloc: " << pool.available() << "\\n";
    
    return 0;
}` 
          },
        ],
      },
    ],
  },
};

const defaultOutput = sampleOutputs['ordenação paralela'];

const Studio = () => {
  // State
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('generate');
  const [fileTree, setFileTree] = useState<FileNode[]>([]);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['src']));
  const [activeFile, setActiveFile] = useState<string | null>(null);
  const [editorContent, setEditorContent] = useState('');
  const [terminalMessages, setTerminalMessages] = useState<TerminalMessage[]>([
    { type: 'command', content: '$ neuralcpp --init', timestamp: new Date() },
    { type: 'info', content: 'NeuralC++ Studio v1.0.0', timestamp: new Date() },
    { type: 'info', content: 'Ready for code generation...', timestamp: new Date() },
  ]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showTerminal, setShowTerminal] = useState(true);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [isEditing, setIsEditing] = useState(false);

  const terminalRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalMessages]);

  const addTerminalMessage = useCallback((type: TerminalMessage['type'], content: string) => {
    setTerminalMessages(prev => [...prev, { type, content, timestamp: new Date() }]);
  }, []);

  const findFileContent = useCallback((nodes: FileNode[], fileName: string): string | undefined => {
    for (const node of nodes) {
      if (node.type === 'file' && node.name === fileName) {
        return node.content;
      }
      if (node.type === 'folder' && node.children) {
        const found = findFileContent(node.children, fileName);
        if (found) return found;
      }
    }
    return undefined;
  }, []);

  const countFiles = useCallback((nodes: FileNode[]): number => {
    let count = 0;
    for (const node of nodes) {
      if (node.type === 'file') count++;
      if (node.children) count += countFiles(node.children);
    }
    return count;
  }, []);

  const handleGenerate = useCallback(() => {
    if (!prompt.trim()) {
      addTerminalMessage('warning', '⚠ Please describe what you want to generate');
      return;
    }

    setIsGenerating(true);
    setGenerationProgress(0);
    addTerminalMessage('command', `$ neuralcpp generate "${prompt}"`);

    const stages = [
      { progress: 15, message: '→ Parsing requirements...' },
      { progress: 30, message: '→ Designing architecture...' },
      { progress: 50, message: '→ Generating C++ code...' },
      { progress: 70, message: '→ Applying optimizations...' },
      { progress: 85, message: '→ Creating project files...' },
      { progress: 100, message: '→ Finalizing...' },
    ];

    let stageIndex = 0;
    const progressInterval = setInterval(() => {
      if (stageIndex < stages.length) {
        setGenerationProgress(stages[stageIndex].progress);
        addTerminalMessage('info', stages[stageIndex].message);
        stageIndex++;
      } else {
        clearInterval(progressInterval);
        
        const matchedKey = Object.keys(sampleOutputs).find(key =>
          prompt.toLowerCase().includes(key.toLowerCase())
        );
        const output = matchedKey ? sampleOutputs[matchedKey] : defaultOutput;

        setFileTree(output.files);
        
        const mainContent = findFileContent(output.files, output.mainFile);
        if (mainContent) {
          setActiveFile(output.mainFile);
          setEditorContent(mainContent);
        }

        setHasGenerated(true);
        setIsGenerating(false);
        setGenerationProgress(0);
        
        addTerminalMessage('success', `✓ Generated ${countFiles(output.files)} files successfully!`);
        addTerminalMessage('info', `→ Main file: ${output.mainFile}`);
        addTerminalMessage('output', 'Ready to compile and run.');
      }
    }, 500);

    return () => clearInterval(progressInterval);
  }, [prompt, addTerminalMessage, findFileContent, countFiles]);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(editorContent);
    setCopied(true);
    addTerminalMessage('info', '→ Code copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  }, [editorContent, addTerminalMessage]);

  const handleSave = useCallback(() => {
    if (activeFile) {
      addTerminalMessage('success', `✓ Saved ${activeFile}`);
    }
  }, [activeFile, addTerminalMessage]);

  const handleRun = useCallback(() => {
    if (!hasGenerated) {
      addTerminalMessage('warning', '⚠ Generate code first');
      return;
    }
    addTerminalMessage('command', '$ cmake --build . && ./main');
    addTerminalMessage('info', '→ Compiling...');
    setTimeout(() => {
      addTerminalMessage('success', '✓ Build successful (0.42s)');
      addTerminalMessage('output', 'Running program...');
      addTerminalMessage('output', '───────────────────────────────');
      addTerminalMessage('output', 'Sorted 10000000 elements in 245123 microseconds');
      addTerminalMessage('output', 'Verification: PASSED');
      addTerminalMessage('output', '───────────────────────────────');
      addTerminalMessage('success', '✓ Program finished with exit code 0');
    }, 1200);
  }, [hasGenerated, addTerminalMessage]);

  const toggleFolder = useCallback((folderName: string) => {
    setExpandedFolders(prev => {
      const newSet = new Set(prev);
      if (newSet.has(folderName)) {
        newSet.delete(folderName);
      } else {
        newSet.add(folderName);
      }
      return newSet;
    });
  }, []);

  const selectFile = useCallback((fileName: string, content?: string) => {
    setActiveFile(fileName);
    if (content) {
      setEditorContent(content);
    }
    setIsEditing(false);
  }, []);

  const clearTerminal = useCallback(() => {
    setTerminalMessages([]);
    addTerminalMessage('command', '$ clear');
    addTerminalMessage('info', 'Terminal cleared');
  }, [addTerminalMessage]);

  const handleNewProject = useCallback(() => {
    setFileTree([]);
    setActiveFile(null);
    setEditorContent('');
    setHasGenerated(false);
    setPrompt('');
    setTerminalMessages([
      { type: 'command', content: '$ neuralcpp --reset', timestamp: new Date() },
      { type: 'info', content: 'Project reset. Ready for new generation.', timestamp: new Date() },
    ]);
  }, []);

  const getFileIcon = (fileName: string) => {
    if (fileName.endsWith('.cpp') || fileName.endsWith('.hpp') || fileName.endsWith('.h')) {
      return <FileCode className="w-4 h-4 text-sky-400" />;
    }
    if (fileName.endsWith('.txt') || fileName === 'CMakeLists.txt') {
      return <FileText className="w-4 h-4 text-emerald-400" />;
    }
    if (fileName.endsWith('.md')) {
      return <Hash className="w-4 h-4 text-blue-400" />;
    }
    return <File className="w-4 h-4 text-muted-foreground" />;
  };

  const renderFileTree = (nodes: FileNode[], depth = 0) => {
    return nodes.map((node) => (
      <motion.div 
        key={node.name} 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: depth * 0.05 }}
        style={{ paddingLeft: `${depth * 12}px` }}
      >
        {node.type === 'folder' ? (
          <div
            className="flex items-center gap-2 py-1.5 px-2 hover:bg-white/5 rounded-md cursor-pointer text-muted-foreground hover:text-foreground transition-all group"
            onClick={() => toggleFolder(node.name)}
          >
            <motion.div
              animate={{ rotate: expandedFolders.has(node.name) ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronRight className="w-3 h-3" />
            </motion.div>
            {expandedFolders.has(node.name) ? (
              <FolderOpen className="w-4 h-4 text-amber-400" />
            ) : (
              <Folder className="w-4 h-4 text-amber-400" />
            )}
            <span className="text-sm font-mono">{node.name}</span>
          </div>
        ) : (
          <div
            className={`flex items-center gap-2 py-1.5 px-2 rounded-md cursor-pointer transition-all ml-3 ${
              activeFile === node.name
                ? 'bg-primary/10 text-primary border-l-2 border-primary'
                : 'hover:bg-white/5 text-muted-foreground hover:text-foreground'
            }`}
            onClick={() => selectFile(node.name, node.content)}
          >
            {getFileIcon(node.name)}
            <span className="text-sm font-mono truncate">{node.name}</span>
          </div>
        )}
        <AnimatePresence>
          {node.type === 'folder' && expandedFolders.has(node.name) && node.children && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              {renderFileTree(node.children, depth + 1)}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    ));
  };

  const getTerminalMessageStyle = (type: TerminalMessage['type']) => {
    switch (type) {
      case 'success': return 'text-emerald-400';
      case 'error': return 'text-red-400';
      case 'warning': return 'text-amber-400';
      case 'output': return 'text-foreground';
      case 'command': return 'text-cyan-400 font-semibold';
      default: return 'text-muted-foreground';
    }
  };

  // Empty state component
  const EmptyState = () => (
    <div className="h-full flex items-center justify-center bg-gradient-to-br from-background via-background to-card/20">
      <div className="text-center max-w-md px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <motion.div
            animate={{ 
              boxShadow: [
                '0 0 20px hsl(var(--primary) / 0.2)',
                '0 0 40px hsl(var(--primary) / 0.3)',
                '0 0 20px hsl(var(--primary) / 0.2)',
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-primary/30"
          >
            <FileCode className="w-12 h-12 text-primary" />
          </motion.div>
          <div className="space-y-3">
            <h3 className="text-2xl font-bold text-foreground">
              Aguardando geração
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Use o painel de IA à esquerda para descrever o código C++ que você precisa. 
              Os arquivos serão gerados automaticamente aqui.
            </p>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span>Powered by NeuralC++ AI Engine</span>
          </div>
        </motion.div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen bg-background flex flex-col ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      {/* Header */}
      <header className="h-12 border-b border-border/50 flex items-center justify-between px-4 bg-card/80 backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm hidden sm:inline">Voltar</span>
          </Link>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-2">
            <motion.div 
              className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
            >
              <Code2 className="w-4 h-4 text-primary-foreground" />
            </motion.div>
            <span className="font-mono font-bold text-foreground">
              NeuralC++ <span className="text-primary">Studio</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-primary/30 text-primary text-xs gap-1.5">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Sparkles className="w-3 h-3" />
            </motion.div>
            IA Ativa
          </Badge>

          <AnimatePresence>
            {hasGenerated && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-1"
              >
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleNewProject}>
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Novo projeto</TooltipContent>
                </Tooltip>
                
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleSave}>
                      <Save className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Salvar (Ctrl+S)</TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-primary hover:text-primary" 
                      onClick={handleRun}
                    >
                      <Play className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Executar (F5)</TooltipContent>
                </Tooltip>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="h-4 w-px bg-border mx-1" />

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsFullscreen(!isFullscreen)}>
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{isFullscreen ? 'Sair do fullscreen' : 'Fullscreen'}</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Settings className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Configurações</TooltipContent>
          </Tooltip>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        <ResizablePanelGroup direction="horizontal">
          {/* AI Panel */}
          <ResizablePanel defaultSize={hasGenerated ? 28 : 35} minSize={25} maxSize={45}>
            <div className="h-full flex flex-col bg-card/30 border-r border-border/30">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
                <div className="border-b border-border/30 px-2 bg-card/50">
                  <TabsList className="bg-transparent h-11 gap-1 w-full justify-start">
                    <TabsTrigger
                      value="generate"
                      className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-lg px-3"
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Gerar
                    </TabsTrigger>
                    <TabsTrigger
                      value="optimize"
                      className="data-[state=active]:bg-secondary/10 data-[state=active]:text-secondary rounded-lg px-3"
                      disabled={!hasGenerated}
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      Otimizar
                    </TabsTrigger>
                    <TabsTrigger
                      value="debug"
                      className="data-[state=active]:bg-accent/10 data-[state=active]:text-accent rounded-lg px-3"
                      disabled={!hasGenerated}
                    >
                      <Bug className="w-4 h-4 mr-2" />
                      Debug
                    </TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="generate" className="flex-1 m-0 overflow-hidden">
                  <ScrollArea className="h-full">
                    <div className="p-4 space-y-5">
                      <div className="space-y-3">
                        <label className="text-sm font-medium text-foreground flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-primary" />
                          O que você quer criar?
                        </label>
                        <Textarea
                          placeholder="Descreva o código C++ que você precisa...

Ex: 'Crie uma função para ordenação paralela usando threads'
     'Um smart pointer personalizado'
     'Loop otimizado com SIMD'"
                          value={prompt}
                          onChange={(e) => setPrompt(e.target.value)}
                          className="min-h-[160px] bg-background/50 border-border/50 text-foreground placeholder:text-muted-foreground/60 focus:border-primary/50 font-mono text-sm resize-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs text-muted-foreground font-medium">Exemplos rápidos:</span>
                        <div className="flex flex-wrap gap-2">
                          {Object.keys(sampleOutputs).map((sample) => (
                            <motion.button
                              key={sample}
                              onClick={() => setPrompt(sample)}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className="px-3 py-1.5 text-xs rounded-full bg-background/80 border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all capitalize"
                            >
                              {sample}
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      {/* Generation progress */}
                      <AnimatePresence>
                        {isGenerating && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="space-y-3 overflow-hidden"
                          >
                            <div className="h-2 bg-background/50 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-gradient-to-r from-primary to-secondary"
                                initial={{ width: 0 }}
                                animate={{ width: `${generationProgress}%` }}
                                transition={{ duration: 0.3 }}
                              />
                            </div>
                            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                              >
                                <Sparkles className="w-4 h-4 text-primary" />
                              </motion.div>
                              <span>Gerando... {generationProgress}%</span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <Button
                        onClick={handleGenerate}
                        disabled={isGenerating || !prompt.trim()}
                        className="w-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-mono font-bold h-12 text-base"
                      >
                        {isGenerating ? (
                          <motion.span
                            className="flex items-center gap-2"
                            animate={{ opacity: [1, 0.6, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                          >
                            <Sparkles className="w-5 h-5" />
                            Gerando...
                          </motion.span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Rocket className="w-5 h-5" />
                            Gerar Projeto C++
                          </span>
                        )}
                      </Button>

                      {/* Success message */}
                      <AnimatePresence>
                        {hasGenerated && !isGenerating && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-4 rounded-xl border border-primary/30 bg-primary/5"
                          >
                            <div className="flex items-start gap-3">
                              <div className="p-2 rounded-lg bg-primary/20">
                                <Check className="w-4 h-4 text-primary" />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-foreground">
                                  Projeto gerado com sucesso!
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">
                                  Explore os arquivos no editor à direita. Use as abas Otimizar e Debug para melhorar seu código.
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </ScrollArea>
                </TabsContent>

                <TabsContent value="optimize" className="flex-1 m-0 overflow-hidden">
                  <OptimizationPanel 
                    code={editorContent}
                    onOptimize={(opts) => {
                      addTerminalMessage('success', `✓ ${opts.filter(o => o.applied).length} optimizations applied`);
                    }}
                    isGenerating={isGenerating}
                  />
                </TabsContent>

                <TabsContent value="debug" className="flex-1 m-0 overflow-hidden">
                  <DebugPanel 
                    code={editorContent}
                    onDebug={(issues) => {
                      addTerminalMessage('info', `→ Found ${issues.length} potential issues`);
                    }}
                    isGenerating={isGenerating}
                  />
                </TabsContent>
              </Tabs>
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle className="bg-border/30 hover:bg-primary/30 transition-colors" />

          {/* File Explorer */}
          <AnimatePresence>
            {hasGenerated && (
              <>
                <ResizablePanel defaultSize={15} minSize={12} maxSize={25}>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full bg-card/20 border-r border-border/30 flex flex-col"
                  >
                    <div className="p-3 border-b border-border/30 flex items-center justify-between bg-card/50">
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Explorer
                      </span>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <Plus className="w-3 h-3" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Novo arquivo</TooltipContent>
                      </Tooltip>
                    </div>
                    <ScrollArea className="flex-1 p-2">
                      {renderFileTree(fileTree)}
                    </ScrollArea>
                  </motion.div>
                </ResizablePanel>
                <ResizableHandle withHandle className="bg-border/30 hover:bg-primary/30 transition-colors" />
              </>
            )}
          </AnimatePresence>

          {/* Code Editor */}
          <ResizablePanel defaultSize={hasGenerated ? 57 : 65}>
            <div className="h-full flex flex-col bg-background">
              {/* Editor header */}
              <AnimatePresence>
                {hasGenerated && activeFile && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="h-10 border-b border-border/30 flex items-center justify-between px-3 bg-card/50"
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-background/80 rounded-lg border border-border/50">
                        {getFileIcon(activeFile)}
                        <span className="text-xs font-mono text-foreground">{activeFile}</span>
                        <button className="ml-1 text-muted-foreground hover:text-foreground transition-colors">
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={handleCopy}
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Copiar código</TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-7 w-7">
                            <Download className="w-3.5 h-3.5" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Baixar arquivo</TooltipContent>
                      </Tooltip>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Editor area */}
              <div className="flex-1 overflow-hidden">
                <ResizablePanelGroup direction="vertical">
                  <ResizablePanel defaultSize={showTerminal ? 70 : 100}>
                    {hasGenerated && editorContent ? (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="h-full bg-[hsl(220,15%,6%)] overflow-auto"
                      >
                        <div className="p-4 min-w-max">
                          <SyntaxHighlighter code={editorContent} />
                        </div>
                      </motion.div>
                    ) : (
                      <EmptyState />
                    )}
                  </ResizablePanel>

                  {showTerminal && (
                    <>
                      <ResizableHandle withHandle className="bg-border/30" />
                      <ResizablePanel defaultSize={30} minSize={15}>
                        <div className="h-full bg-[hsl(220,15%,4%)] flex flex-col border-t border-border/30">
                          <div className="h-9 border-b border-border/30 flex items-center justify-between px-4 bg-card/30">
                            <div className="flex items-center gap-2">
                              <Terminal className="w-4 h-4 text-primary" />
                              <span className="text-xs font-semibold text-muted-foreground">Terminal</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={clearTerminal}>
                                    <Trash2 className="w-3 h-3" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>Limpar</TooltipContent>
                              </Tooltip>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShowTerminal(false)}>
                                    <X className="w-3 h-3" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>Fechar</TooltipContent>
                              </Tooltip>
                            </div>
                          </div>
                          <ScrollArea className="flex-1 p-3" ref={terminalRef}>
                            <div className="font-mono text-xs space-y-0.5">
                              {terminalMessages.map((msg, i) => (
                                <motion.div 
                                  key={i} 
                                  initial={{ opacity: 0, x: -5 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  className={`flex gap-2 py-0.5 ${getTerminalMessageStyle(msg.type)}`}
                                >
                                  <span className="text-muted-foreground/40 select-none w-16 flex-shrink-0">
                                    {msg.timestamp.toLocaleTimeString('en-US', { hour12: false })}
                                  </span>
                                  <span className="whitespace-pre-wrap">{msg.content}</span>
                                </motion.div>
                              ))}
                              <div className="flex items-center gap-2 text-primary mt-1">
                                <span className="animate-pulse">▋</span>
                              </div>
                            </div>
                          </ScrollArea>
                        </div>
                      </ResizablePanel>
                    </>
                  )}
                </ResizablePanelGroup>
              </div>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      {/* Status bar */}
      <footer className="h-6 border-t border-border/30 flex items-center justify-between px-4 bg-card/50 text-xs text-muted-foreground">
        <div className="flex items-center gap-4">
          {hasGenerated ? (
            <>
              <span className="flex items-center gap-1.5">
                <motion.div 
                  className="w-2 h-2 rounded-full bg-primary"
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                Ready
              </span>
              <span className="text-muted-foreground/60">|</span>
              <span>C++20</span>
              <span className="text-muted-foreground/60">|</span>
              <span>UTF-8</span>
              {activeFile && (
                <>
                  <span className="text-muted-foreground/60">|</span>
                  <span className="text-primary">{activeFile}</span>
                </>
              )}
            </>
          ) : (
            <span className="flex items-center gap-1.5">
              <motion.div 
                className="w-2 h-2 rounded-full bg-amber-400"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              Waiting for generation
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-muted-foreground/60">NeuralC++ Studio v1.0.0</span>
        </div>
      </footer>
    </div>
  );
};

export default Studio;
