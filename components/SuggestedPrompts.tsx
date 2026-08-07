'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Scale, BookOpen, Shield, Landmark, Gavel, FileText } from 'lucide-react';

interface SuggestedPromptsProps {
  onSelect: (prompt: string) => void;
}

const prompts = [
  {
    icon: Gavel,
    title: 'BNS vs IPC',
    prompt: 'What are the key differences between the Bharatiya Nyaya Sanhita 2023 and the Indian Penal Code?',
    color: 'from-purple-500/20 to-purple-600/5',
    border: 'hover:border-purple-500/40',
  },
  {
    icon: Shield,
    title: 'Self Defence',
    prompt: 'What are the legal provisions for self-defence under Indian law? When does it apply?',
    color: 'from-blue-500/20 to-blue-600/5',
    border: 'hover:border-blue-500/40',
  },
  {
    icon: Scale,
    title: 'Bail Provisions',
    prompt: 'Explain the bail provisions under Indian criminal law. What is the difference between bailable and non-bailable offences?',
    color: 'from-amber-500/20 to-amber-600/5',
    border: 'hover:border-amber-500/40',
  },
  {
    icon: BookOpen,
    title: 'Evidence Act',
    prompt: 'What types of evidence are admissible under the Indian Evidence Act? Explain with examples.',
    color: 'from-emerald-500/20 to-emerald-600/5',
    border: 'hover:border-emerald-500/40',
  },
  {
    icon: Landmark,
    title: 'Fundamental Rights',
    prompt: 'Explain the fundamental rights guaranteed under the Indian Constitution and their limitations.',
    color: 'from-rose-500/20 to-rose-600/5',
    border: 'hover:border-rose-500/40',
  },
  {
    icon: FileText,
    title: 'FIR Process',
    prompt: 'What is the process of filing an FIR in India? What are the legal obligations of the police?',
    color: 'from-cyan-500/20 to-cyan-600/5',
    border: 'hover:border-cyan-500/40',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', damping: 20, stiffness: 100 } },
};

export default function SuggestedPrompts({ onSelect }: SuggestedPromptsProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-4 py-8 animated-bg">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-10"
      >
        {/* Emblem with glow */}
        <motion.div
          className="mx-auto mb-5 w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center animate-pulse-glow"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 15, stiffness: 80, delay: 0.1 }}
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
            alt="State Emblem of India"
            className="w-14 h-14 drop-shadow-lg"
          />
        </motion.div>

        <h2 className="font-heading text-4xl md:text-5xl font-bold gradient-text mb-3">
          NyayaMitra
        </h2>
        <p className="text-text-muted text-base md:text-lg max-w-lg mx-auto leading-relaxed">
          Your AI companion for Indian law — grounded in the Constitution, BNS, and Evidence Act.
        </p>
      </motion.div>

      {/* Prompt Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-4xl w-full"
      >
        {prompts.map((p) => (
          <motion.button
            key={p.title}
            variants={item}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(p.prompt)}
            className={`group text-left p-4 rounded-xl bg-gradient-to-br ${p.color} border border-border/50 ${p.border} transition-all duration-300 cursor-pointer`}
          >
            <div className="flex items-start gap-3">
              <p.icon size={20} className="text-text-muted group-hover:text-text-secondary transition-colors flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-text-primary text-sm mb-1">{p.title}</h3>
                <p className="text-text-muted text-xs leading-relaxed line-clamp-2">{p.prompt}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}
