"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Loader2, Plus, Trash2, ChevronLeft, MessageSquare, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import hljs from "highlight.js";
import "highlight.js/styles/github-dark.css";

// Copy code function
function copyCode(button: HTMLElement) {
  const code = button.getAttribute("data-code");
  if (code) {
    navigator.clipboard.writeText(code);
    button.textContent = "Copiato!";
    setTimeout(() => (button.textContent = "Copia"), 2000);
  }
}

// Markdown renderer: bold, inline code, code blocks with copy button
function renderMarkdown(text: string): string {
  let codeBlockId = 0;
  const codeBlocks: string[] = [];

  // Extract and store code blocks first
  text = text.replace(/```(\w*)\n?([\s\S]*?)```/g, (match, lang, code) => {
    const id = `code-${codeBlockId++}`;
    codeBlocks.push(code.trim());
    return `__CODE_BLOCK_${codeBlocks.length - 1}__`;
  });

  // Process other markdown
  text = text
    // Inline code (single backtick)
    .replace(
      /`([^`]+)`/g,
      '<code class="bg-black/10 px-1 rounded text-xs font-mono">$1</code>',
    )
    // Bold text - using amber/orange color for better visibility
    .replace(
      /\*\*([^*]+)\*\*/g,
      '<strong class="text-amber-500 font-bold text-base">$1</strong>',
    )
    // Line breaks
    .replace(/\n/g, "<br />");

  // Restore code blocks with copy button and syntax highlighting
  codeBlocks.forEach((code, index) => {
    // Try to auto-detect language or default to typescript
    const highlighted = hljs.highlightAuto(code, [
      "typescript",
      "javascript",
      "tsx",
      "jsx",
      "json",
      "css",
      "html",
    ]).value;
    const escapedCode = code
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    text = text.replace(
      `__CODE_BLOCK_${index}__`,
      `<div class="relative my-2">` +
        `<button onclick="(function(btn){const code=btn.getAttribute('data-code');navigator.clipboard.writeText(code);btn.textContent='Copiato!';setTimeout(()=>btn.textContent='Copia',2000)})(this)" ` +
        `data-code="${escapedCode}" ` +
        `class="absolute top-2 right-2 bg-primary/20 hover:bg-primary/30 text-xs px-2 py-1 rounded transition-colors z-10">Copia</button>` +
        `<pre class="bg-slate-900 p-3 pt-10 rounded overflow-x-auto max-w-full"><code class="text-xs font-mono block whitespace-pre-wrap hljs">${highlighted}</code></pre>` +
        `</div>`,
    );
  });

  return text;
}

interface Message {
  role: "user" | "model";
  content: string;
  timestamp: number;
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}

interface ChatboxProps {
  currentChapter?: string;
}

const STORAGE_KEY = "docs-chat-conversations";

export function Chatbox({ currentChapter }: ChatboxProps = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [showConversationsList, setShowConversationsList] = useState(true);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Get current conversation
  const currentConversation = conversations.find(c => c.id === activeConversationId);
  const messages = currentConversation?.messages || [];

  // Generate title from first user message
  const generateTitle = (msgs: Message[]): string => {
    const firstUserMsg = msgs.find(m => m.role === "user");
    if (firstUserMsg) {
      const title = firstUserMsg.content.slice(0, 40);
      return title.length < firstUserMsg.content.length ? title + "..." : title;
    }
    return "Nuova conversazione";
  };

  // Load conversations from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setConversations(parsed);
        if (parsed.length > 0) {
          const mostRecent = parsed.sort((a: Conversation, b: Conversation) => 
            b.updatedAt - a.updatedAt
          )[0];
          setActiveConversationId(mostRecent.id);
        }
      } catch {
        // Ignore parse errors
      }
    }
  }, []);

  // Save conversations to localStorage
  useEffect(() => {
    if (conversations.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    }
  }, [conversations]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Focus input when opening
  useEffect(() => {
    if (isOpen && !showConversationsList) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, showConversationsList]);

  // Create new conversation
  const createNewConversation = () => {
    const newConversation: Conversation = {
      id: Date.now().toString(),
      title: "Nuova conversazione",
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setConversations(prev => [newConversation, ...prev]);
    setActiveConversationId(newConversation.id);
    setShowConversationsList(false);
    setInput("");
  };

  // Delete conversation
  const deleteConversation = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setConversations(prev => {
      const filtered = prev.filter(c => c.id !== id);
      if (activeConversationId === id) {
        setActiveConversationId(filtered.length > 0 ? filtered[0].id : null);
        if (filtered.length === 0) {
          setShowConversationsList(true);
        }
      }
      return filtered;
    });
  };

  // Select conversation
  const selectConversation = (id: string) => {
    setActiveConversationId(id);
    setShowConversationsList(false);
  };

  // Update conversation messages
  const updateConversationMessages = (conversationId: string, newMessages: Message[]) => {
    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        return {
          ...conv,
          messages: newMessages,
          title: conv.title === "Nuova conversazione" && newMessages.length > 0 
            ? generateTitle(newMessages) 
            : conv.title,
          updatedAt: Date.now(),
        };
      }
      return conv;
    }));
  };

  const sendMessage = async () => {
    if (!input.trim() || loading || !activeConversationId) return;

    const userMessage: Message = {
      role: "user",
      content: input.trim(),
      timestamp: Date.now(),
    };

    const updatedMessages = [...messages, userMessage];
    updateConversationMessages(activeConversationId, updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage.content,
          history: messages.slice(-10), // Last 10 messages for context
          context: currentChapter,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();

      const modelMessage: Message = {
        role: "model",
        content: data.response,
        timestamp: Date.now(),
      };

      updateConversationMessages(activeConversationId, [...updatedMessages, modelMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage: Message = {
        role: "model",
        content: "Mi dispiace, ho avuto un problema di connessione. Riprova tra poco!",
        timestamp: Date.now(),
      };
      updateConversationMessages(activeConversationId, [...updatedMessages, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Format date
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return date.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
    } else if (diffDays === 1) {
      return "Ieri";
    } else if (diffDays < 7) {
      return date.toLocaleDateString("it-IT", { weekday: "short" });
    } else {
      return date.toLocaleDateString("it-IT", { day: "numeric", month: "short" });
    }
  };

  // Delete all conversations
  const deleteAllConversations = () => {
    setConversations([]);
    setActiveConversationId(null);
    setShowConversationsList(true);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="fixed right-6 bottom-6 z-50">
      {/* Floating Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full shadow-lg transition-shadow hover:shadow-xl"
          aria-label="Open AI tutor chat"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chat Drawer */}
      {isOpen && (
        <div className="flex h-[550px] w-[420px] animate-in flex-col overflow-hidden rounded-xl border bg-background shadow-2xl duration-200 fade-in slide-in-from-bottom-4">
          {/* Header */}
          <div className="flex items-center justify-between border-b bg-muted/50 p-3">
            {showConversationsList ? (
              <>
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold">AI Tutor</span>
                    <p className="text-xs text-muted-foreground">Le tue conversazioni</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={createNewConversation}
                    title="Nuova chat"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                  {conversations.length > 0 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={deleteAllConversations}
                      title="Cancella tutte"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setIsOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 -ml-2"
                    onClick={() => setShowConversationsList(true)}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                  <div className="max-w-[180px]">
                    <span className="text-sm font-semibold truncate block">
                      {currentConversation?.title || "Chat"}
                    </span>
                    <p className="text-xs text-muted-foreground">
                      {currentChapter ? `Capitolo: ${currentChapter}` : "Chiedi sulla doc"}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={createNewConversation}
                    title="Nuova chat"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setIsOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </>
            )}
          </div>

          {/* Conversations List */}
          {showConversationsList ? (
            <div className="flex-1 overflow-hidden">
              {conversations.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center space-y-4 p-6 text-center text-muted-foreground">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <MessageSquare className="h-8 w-8 text-primary/60" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Nessuna conversazione</p>
                    <p className="text-xs">Inizia una nuova chat per parlare con l&apos;AI</p>
                  </div>
                  <Button onClick={createNewConversation} className="gap-2">
                    <Plus className="h-4 w-4" />
                    Nuova chat
                  </Button>
                </div>
              ) : (
                <ScrollArea className="h-full">
                  <div className="space-y-1 p-2">
                    {conversations
                      .sort((a, b) => b.updatedAt - a.updatedAt)
                      .map((conv) => (
                        <button
                          key={conv.id}
                          onClick={() => selectConversation(conv.id)}
                          className={cn(
                            "w-full flex items-center gap-3 rounded-lg p-3 text-left transition-colors",
                            conv.id === activeConversationId
                              ? "bg-primary/10 border border-primary/20"
                              : "hover:bg-muted border border-transparent"
                          )}
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
                            <MessageSquare className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium truncate">{conv.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {conv.messages.length} messaggi • {formatDate(conv.updatedAt)}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 shrink-0 opacity-0 group-hover:opacity-100 hover:opacity-100"
                            onClick={(e) => deleteConversation(conv.id, e)}
                            style={{ opacity: 1 }}
                          >
                            <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                          </Button>
                        </button>
                      ))}
                  </div>
                </ScrollArea>
              )}
            </div>
          ) : (
            <>
              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                {messages.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center space-y-3 text-center text-muted-foreground">
                    <Bot className="h-12 w-12 opacity-20" />
                    <p className="text-sm">
                      Ciao! Sono il tuo tutor AI.
                      <br />
                      Chiedimi qualsiasi cosa sulla documentazione!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={cn(
                          "flex gap-3",
                          msg.role === "user" ? "flex-row-reverse" : "",
                        )}
                      >
                        <div
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                            msg.role === "user"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted",
                          )}
                        >
                          {msg.role === "user" ? (
                            <User className="h-4 w-4" />
                          ) : (
                            <Bot className="h-4 w-4" />
                          )}
                        </div>
                        <div
                          className={cn(
                            "max-w-[75%] rounded-2xl px-4 py-2 text-sm leading-relaxed",
                            msg.role === "user"
                              ? "rounded-br-md bg-primary text-primary-foreground"
                              : "rounded-bl-md bg-muted",
                          )}
                          dangerouslySetInnerHTML={
                            msg.role === "model"
                              ? { __html: renderMarkdown(msg.content) }
                              : undefined
                          }
                        >
                          {msg.role === "user" ? msg.content : null}
                        </div>
                      </div>
                    ))}
                    {loading && (
                      <div className="flex gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                          <Bot className="h-4 w-4" />
                        </div>
                        <div className="rounded-2xl rounded-bl-md bg-muted px-4 py-3">
                          <Loader2 className="h-4 w-4 animate-spin" />
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                )}
              </ScrollArea>

              {/* Input */}
              <div className="border-t bg-muted/30 p-4">
                <div className="flex gap-2">
                  <Input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Chiedi qualcosa..."
                    disabled={loading}
                    className="flex-1"
                  />
                  <Button
                    onClick={sendMessage}
                    disabled={loading || !input.trim()}
                    size="icon"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  Powered by Google Gemini
                </p>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
