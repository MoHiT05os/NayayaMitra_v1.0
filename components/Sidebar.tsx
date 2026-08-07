'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Plus, Trash2, Pencil, Check, X } from 'lucide-react';
import type { Conversation } from '@/lib/conversations';

interface SidebarProps {
  isOpen: boolean;
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
  onClose: () => void;
}

export default function Sidebar({ isOpen, conversations, activeId, onSelect, onNew, onDelete, onRename, onClose }: SidebarProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const startEditing = (id: string, currentTitle: string) => {
    setEditingId(id);
    setEditTitle(currentTitle);
  };

  const confirmEdit = () => {
    if (editingId && editTitle.trim()) {
      onRename(editingId, editTitle.trim());
    }
    setEditingId(null);
    setEditTitle('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Mobile Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-30 md:hidden"
          />
          
          <motion.aside
            initial={{ width: 0, opacity: 0, x: -50 }}
            animate={{ width: 300, opacity: 1, x: 0 }}
            exit={{ width: 0, opacity: 0, x: -50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed md:relative top-0 left-0 bottom-0 z-40 h-[100dvh] md:h-full bg-surface border-r border-border/50 flex flex-col overflow-hidden flex-shrink-0"
          >
            {/* Header / Close on mobile */}
            <div className="md:hidden flex justify-end p-2 border-b border-border/30">
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-surface-hover text-text-muted">
                <X size={20} />
              </button>
            </div>
          {/* New Chat Button */}
          <div className="p-3">
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={onNew}
              className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl gradient-purple text-white font-medium text-sm transition-all cursor-pointer"
            >
              <Plus size={18} />
              New Conversation
            </motion.button>
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto px-2 pb-4">
            {conversations.length === 0 ? (
              <div className="text-center text-text-muted text-sm py-8 px-4">
                <MessageSquare size={32} className="mx-auto mb-3 opacity-40" />
                <p>No conversations yet.</p>
                <p className="text-xs mt-1">Start a new chat to begin!</p>
              </div>
            ) : (
              <div className="space-y-0.5">
                {conversations.map((conv) => (
                  <motion.div
                    key={conv.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className={`group relative flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 ${
                      activeId === conv.id
                        ? 'bg-primary/15 border border-primary/30'
                        : 'hover:bg-surface-hover border border-transparent'
                    }`}
                    onClick={() => editingId !== conv.id && onSelect(conv.id)}
                  >
                    <MessageSquare size={15} className="text-text-muted flex-shrink-0" />

                    {editingId === conv.id ? (
                      <div className="flex-1 flex items-center gap-1">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') confirmEdit();
                            if (e.key === 'Escape') cancelEdit();
                          }}
                          autoFocus
                          className="flex-1 bg-background/50 text-text-primary text-sm px-2 py-1 rounded border border-border outline-none focus:border-primary"
                        />
                        <button onClick={confirmEdit} className="p-1 text-green-400 hover:text-green-300 cursor-pointer">
                          <Check size={14} />
                        </button>
                        <button onClick={cancelEdit} className="p-1 text-red-400 hover:text-red-300 cursor-pointer">
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-text-primary truncate">{conv.title}</p>
                          <p className="text-xs text-text-muted">{formatDate(conv.updatedAt)}</p>
                        </div>

                        {/* Action buttons on hover */}
                        <div className="hidden group-hover:flex items-center gap-0.5">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              startEditing(conv.id, conv.title);
                            }}
                            className="p-1.5 rounded hover:bg-surface-light text-text-muted hover:text-text-secondary transition-colors cursor-pointer"
                            aria-label="Rename conversation"
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onDelete(conv.id);
                            }}
                            className="p-1.5 rounded hover:bg-destructive/10 text-text-muted hover:text-destructive transition-colors cursor-pointer"
                            aria-label="Delete conversation"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-border/30">
            <p className="text-[10px] text-text-muted text-center leading-relaxed">
              NyayaMitra — AI Legal Assistant
              <br />
              Informational purposes only
            </p>
          </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
