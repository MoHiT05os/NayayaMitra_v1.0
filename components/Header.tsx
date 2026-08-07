'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Menu, Plus } from 'lucide-react';

interface HeaderProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onNewChat: () => void;
}

export default function Header({ sidebarOpen, onToggleSidebar, onNewChat }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex-shrink-0 flex items-center justify-between px-2 sm:px-4 py-3 glass border-b border-border/50 z-30"
    >
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-lg hover:bg-surface-hover transition-colors cursor-pointer"
          aria-label="Toggle sidebar"
        >
          <Menu size={20} className="text-text-secondary" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
              alt="State Emblem"
              className="w-5 h-5"
            />
          </div>
          <h1 className="font-heading text-xl font-bold gradient-text">
            NyayaMitra
          </h1>
        </div>
      </div>

      <button
        onClick={onNewChat}
        className="flex items-center gap-2 px-3 py-2 rounded-lg gradient-purple hover:opacity-90 transition-all cursor-pointer text-sm font-medium"
      >
        <Plus size={16} />
        <span className="hidden sm:inline">New Chat</span>
      </button>
    </motion.header>
  );
}
