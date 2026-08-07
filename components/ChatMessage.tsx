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
      initial={isLatest ? { opacity: 0, y: 15 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`group flex gap-3 px-4 md:px-6 py-4 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser
          ? 'bg-primary/20'
          : 'bg-accent/15'
      }`}>
        {isUser ? (
          <User size={16} className="text-primary" />
        ) : (
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="NyayaMitra" className="w-4 h-4" />
        )}
      </div>

      {/* Message Bubble */}
      <div className={`relative max-w-[85%] md:max-w-[75%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-primary/20 border border-primary/30 rounded-tr-sm'
            : 'bg-surface border border-border/50 rounded-tl-sm'
        }`}>
          {/* Label */}
          <p className={`text-xs font-medium mb-1.5 ${isUser ? 'text-primary text-right' : 'text-accent'}`}>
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
            {copied ? <Check size={13} className="text-green-400" /> : <Copy size={13} />}
          </button>
        )}
      </div>
    </motion.div>
  );
}
