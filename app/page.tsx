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
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mounted, setMounted] = useState(false);
  const savingRef = useRef(false);

  // Load conversations from localStorage on mount
  useEffect(() => {
    const stored = loadConversations();
    setConversations(stored);
    if (stored.length > 0) {
      setActiveId(stored[0].id);
    }
    setMounted(true);
  }, []);

  // Get the active conversation
  const activeConversation = conversations.find((c) => c.id === activeId);

  // Vercel AI SDK useChat hook
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit: aiHandleSubmit,
    isLoading,
    setMessages,
  } = useChat({
    api: '/api/chat',
    initialMessages: [],
    onFinish: () => {
      // Trigger save after response completes
      savingRef.current = true;
    },
  });

  // Load messages when switching conversations
  useEffect(() => {
    if (activeConversation && mounted) {
      setMessages(
        activeConversation.messages.map((m) => ({
          id: m.id,
          role: m.role,
          content: m.content,
        }))
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId, mounted]);

  // Save messages when a response finishes
  useEffect(() => {
    if (savingRef.current && activeId && messages.length > 0) {
      savingRef.current = false;
      setConversations((prev) => {
        const updated = prev.map((c) => {
          if (c.id !== activeId) return c;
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
    }
  }, [messages, activeId]);

  // Handle sending a message — create conversation if needed
  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!input.trim()) return;

      if (!activeId) {
        // Create a new conversation
        const newId = generateId();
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
      }

      // Let useChat handle the actual API call
      aiHandleSubmit(e);
      savingRef.current = true;
    },
    [input, activeId, aiHandleSubmit]
  );

  // Handle selecting a suggested prompt
  const handleSelectPrompt = useCallback(
    (prompt: string) => {
      // Create new conversation
      const newId = generateId();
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

      // Slight delay to allow state to settle, then send
      setTimeout(() => {
        const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
        // Programmatically set input and submit
        const textarea = document.querySelector('textarea');
        if (textarea) {
          const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
            window.HTMLTextAreaElement.prototype,
            'value'
          )?.set;
          nativeInputValueSetter?.call(textarea, prompt);
          textarea.dispatchEvent(new Event('input', { bubbles: true }));

          // Submit after input is set
          setTimeout(() => {
            const form = textarea.closest('form');
            if (form) {
              form.requestSubmit();
            }
          }, 50);
        }
      }, 100);
    },
    [setMessages]
  );

  // New chat
  const handleNewChat = useCallback(() => {
    // Save current conversation's messages
    if (activeId && messages.length > 0) {
      setConversations((prev) => {
        const updated = prev.map((c) =>
          c.id === activeId
            ? {
                ...c,
                messages: messages.map((m) => ({
                  id: m.id,
                  role: m.role as 'user' | 'assistant',
                  content: m.content,
                })),
                updatedAt: Date.now(),
              }
            : c
        );
        saveConversations(updated);
        return updated;
      });
    }
    setActiveId(null);
    setMessages([]);
  }, [activeId, messages, setMessages]);

  // Switch conversation
  const handleSelectConversation = useCallback(
    (id: string) => {
      if (id === activeId) return;
      // Save current
      if (activeId && messages.length > 0) {
        setConversations((prev) => {
          const updated = prev.map((c) =>
            c.id === activeId
              ? {
                  ...c,
                  messages: messages.map((m) => ({
                    id: m.id,
                    role: m.role as 'user' | 'assistant',
                    content: m.content,
                  })),
                  updatedAt: Date.now(),
                }
              : c
          );
          saveConversations(updated);
          return updated;
        });
      }
      setActiveId(id);
    },
    [activeId, messages]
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
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        conversations={conversations}
        activeId={activeId}
        onSelect={handleSelectConversation}
        onNew={handleNewChat}
        onDelete={handleDelete}
        onRename={handleRename}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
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
          input={input}
          isLoading={isLoading}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
