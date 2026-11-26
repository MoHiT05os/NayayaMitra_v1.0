'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useChat } from 'ai/react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import ChatArea from '@/components/ChatArea';
import ChatInput from '@/components/ChatInput';
import {
  Conversation,
  generateId,
  generateTitle,
  loadConversations,
  saveConversations,
} from '@/lib/conversations';

export default function Home() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const activeIdRef = useRef<string | null>(null);

  // Keep ref in sync
  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  // Load conversations from localStorage on mount & set responsive sidebar state
  useEffect(() => {
    const stored = loadConversations();
    setConversations(stored);
    if (stored.length > 0) {
      setActiveId(stored[0].id);
      activeIdRef.current = stored[0].id;
    }
    // Only open sidebar by default on desktop screens
    if (typeof window !== 'undefined' && window.innerWidth >= 768) {
      setSidebarOpen(true);
    }
    setMounted(true);
  }, []);

  // Vercel AI SDK useChat hook
  const {
    messages,
    isLoading,
    setMessages,
    append,
  } = useChat({
    api: '/api/chat',
    initialMessages: [],
    onFinish: (message) => {
      // Save conversation after response completes
      const currentActiveId = activeIdRef.current;
      if (!currentActiveId) return;
      
      setConversations((prev) => {
        const updated = prev.map((c) => {
          if (c.id !== currentActiveId) return c;
          return {
            ...c,
            updatedAt: Date.now(),
          };
        });
        saveConversations(updated);
        return updated;
      });
    },
    onError: (error) => {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: generateId(),
          role: 'assistant',
          content: '⚠️ I encountered an issue connecting to the AI service. Please check your OpenRouter API key or try again in a moment.',
        },
      ]);
    },
  });

  // Save messages to active conversation whenever they change
  useEffect(() => {
    const curId = activeIdRef.current || activeId;
    if (!curId || messages.length === 0 || !mounted) return;

    setConversations((prev) => {
      const updated = prev.map((c) => {
        if (c.id !== curId) return c;
        const title =
          c.title === 'New Chat' && messages.length > 0
            ? generateTitle(messages[0].content)
            : c.title;
        return {
          ...c,
          title,
          messages: messages.map((m) => ({
            id: m.id,
            role: m.role as 'user' | 'assistant',
            content: m.content,
          })),
          updatedAt: Date.now(),
        };
      });
      saveConversations(updated);
      return updated;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.length, activeId, mounted]);

  // Ensure a conversation exists before sending
  const ensureConversation = useCallback((): string => {
    if (activeIdRef.current) return activeIdRef.current;

    const newId = generateId();
    activeIdRef.current = newId;
    const newConv: Conversation = {
      id: newId,
      title: 'New Chat',
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setConversations((prev) => {
      const updated = [newConv, ...prev];
      saveConversations(updated);
      return updated;
    });
    setActiveId(newId);
    return newId;
  }, []);

  // Handle Input Change manually for rock-solid UI
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
  }, []);

  // Handle sending a message
  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!inputValue.trim() || isLoading) return;
      
      const currentInput = inputValue.trim();
      setInputValue(''); // Clear input instantly
      ensureConversation();
      
      append({
        role: 'user',
        content: currentInput,
      });
    },
    [inputValue, isLoading, ensureConversation, append]
  );

  // Handle selecting a suggested prompt
  const handleSelectPrompt = useCallback(
    (prompt: string) => {
      const newId = generateId();
      activeIdRef.current = newId;
      const newConv: Conversation = {
        id: newId,
        title: generateTitle(prompt),
        messages: [],
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      setConversations((prev) => {
        const updated = [newConv, ...prev];
        saveConversations(updated);
        return updated;
      });
      setActiveId(newId);
      setMessages([]);

      // Auto-close sidebar on mobile
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
        setSidebarOpen(false);
      }

      setTimeout(() => {
        append({
          role: 'user',
          content: prompt,
        });
      }, 50);
    },
    [setMessages, append]
  );

  // New chat
  const handleNewChat = useCallback(() => {
    setActiveId(null);
    activeIdRef.current = null;
    setMessages([]);
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  }, [setMessages]);

  // Switch conversation
  const handleSelectConversation = useCallback(
    (id: string) => {
      if (id === activeId) {
        if (typeof window !== 'undefined' && window.innerWidth < 768) {
          setSidebarOpen(false);
        }
        return;
      }
      setActiveId(id);
      activeIdRef.current = id;
      
      const conv = conversations.find(c => c.id === id);
      if (conv) {
        setMessages(
          conv.messages.map((m) => ({
            id: m.id,
            role: m.role,
            content: m.content,
          }))
        );
      }
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
        setSidebarOpen(false);
      }
    },
    [activeId, conversations, setMessages]
  );

  // Delete conversation
  const handleDelete = useCallback(
    (id: string) => {
      setConversations((prev) => {
        const updated = prev.filter((c) => c.id !== id);
        saveConversations(updated);
        return updated;
      });
      if (activeId === id) {
        setActiveId(null);
        activeIdRef.current = null;
        setMessages([]);
      }
    },
    [activeId, setMessages]
  );

  // Rename conversation
  const handleRename = useCallback((id: string, title: string) => {
    setConversations((prev) => {
      const updated = prev.map((c) => (c.id === id ? { ...c, title } : c));
      saveConversations(updated);
      return updated;
    });
  }, []);

  if (!mounted) {
    return (
      <div className="h-[100dvh] bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex h-[100dvh] bg-background overflow-hidden relative w-full">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        conversations={conversations}
        activeId={activeId}
        onSelect={handleSelectConversation}
        onNew={handleNewChat}
        onDelete={handleDelete}
        onRename={handleRename}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <Header
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onNewChat={handleNewChat}
        />

        <ChatArea
          messages={messages.map((m) => ({
            id: m.id,
            role: m.role as 'user' | 'assistant',
            content: m.content,
          }))}
          isLoading={isLoading}
          onSelectPrompt={handleSelectPrompt}
        />

        <ChatInput
          input={inputValue}
          isLoading={isLoading}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
