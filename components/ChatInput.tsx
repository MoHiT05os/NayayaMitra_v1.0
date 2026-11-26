'use client';

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2 } from 'lucide-react';

interface ChatInputProps {
  input: string;
  isLoading: boolean;
  onInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function ChatInput({ input = '', isLoading, onInputChange, onSubmit }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 140) + 'px';
    }
  }, [input]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !isLoading) {
        onSubmit(e as unknown as React.FormEvent);
      }
    }
  };

  return (
    <div className="flex-shrink-0 border-t border-border/30 bg-background/95 backdrop-blur-xl z-20 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <div className="max-w-4xl mx-auto px-3 sm:px-4 py-2 sm:py-3">
        <form onSubmit={onSubmit} className="relative">
          <div className="flex items-end gap-2 bg-surface border border-border/50 rounded-2xl px-3 sm:px-4 py-1.5 sm:py-2 focus-within:border-primary/50 transition-colors shadow-lg">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={onInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Ask NyayaMitra about Indian law..."
              rows={1}
              disabled={isLoading}
              className="flex-1 bg-transparent text-text-primary placeholder-text-muted text-base sm:text-sm resize-none outline-none py-1.5 max-h-36 min-h-[24px]"
            />
            <motion.button
              type="submit"
              disabled={!input.trim() || isLoading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl gradient-purple disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer shadow-md mb-0.5"
              aria-label="Send message"
            >
              {isLoading ? (
                <Loader2 size={17} className="animate-spin text-white" />
              ) : (
                <Send size={17} className="text-white" />
              )}
            </motion.button>
          </div>
        </form>
        <p className="text-[10px] sm:text-[11px] text-text-muted text-center mt-1.5">
          NyayaMitra provides informational analysis only — not professional legal advice.
        </p>
      </div>
    </div>
  );
}
