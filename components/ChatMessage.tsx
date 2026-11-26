'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Copy, Check, User } from 'lucide-react';
import type { Message } from '@/lib/conversations';

interface ChatMessageProps {
  message: Message;
  isLatest?: boolean;
}

export default function ChatMessage({ message, isLatest }: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={isLatest ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`group flex gap-2 sm:gap-3 px-3 sm:px-4 md:px-6 py-2.5 sm:py-3.5 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      {/* Avatar */}
      <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser
          ? 'bg-primary/20'
          : 'bg-accent/15'
      }`}>
        {isUser ? (
          <User size={15} className="text-primary" />
        ) : (
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="NyayaMitra" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        )}
      </div>

      {/* Message Bubble */}
      <div className={`relative max-w-[90%] sm:max-w-[85%] md:max-w-[75%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 break-words shadow-sm ${
          isUser
            ? 'bg-primary/20 border border-primary/30 rounded-tr-sm'
            : 'bg-surface border border-border/50 rounded-tl-sm'
        }`}>
          {/* Label */}
          <p className={`text-[11px] sm:text-xs font-medium mb-1 ${isUser ? 'text-primary text-right' : 'text-accent'}`}>
            {isUser ? 'You' : 'NyayaMitra'}
          </p>

          {/* Content */}
          {isUser ? (
            <p className="text-text-primary text-sm leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          ) : (
            <div className="prose-chat text-text-primary">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
            </div>
          )}
        </div>

        {/* Copy button for assistant messages */}
        {!isUser && message.content && (
          <button
            onClick={handleCopy}
            className="absolute -bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg bg-surface-hover border border-border/50 text-text-muted hover:text-text-secondary cursor-pointer"
            aria-label="Copy response"
          >
            {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
          </button>
        )}
      </div>
    </motion.div>
  );
}
