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
      initial={{ y: -15, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex-shrink-0 flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 glass border-b border-border/50 z-30"
    >
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-1.5 sm:p-2 rounded-lg hover:bg-surface-hover text-text-secondary transition-colors cursor-pointer"
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
              alt="State Emblem"
              className="w-4 h-4 sm:w-5 sm:h-5"
            />
          </div>
          <h1 className="font-heading text-lg sm:text-xl font-bold gradient-text whitespace-nowrap">
            NyayaMitra
          </h1>
        </div>
      </div>

      <button
        onClick={onNewChat}
        className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg gradient-purple hover:opacity-90 transition-all cursor-pointer text-xs sm:text-sm font-medium shadow-sm"
      >
        <Plus size={16} />
        <span className="hidden sm:inline">New Chat</span>
      </button>
    </motion.header>
  );
}
