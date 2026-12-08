import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { QUICK_PROMPTS, getChatbotReply } from "../data/chatbotKnowledge";

const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: "bot",
    text: "Hi! I'm Harshal's AI Assistant. Ask me how to contact Harshal, his phone/email, skills, Cod Wizard experience, projects, or certifications.",
    actions: [
      { label: "Go to Contact Form", href: "#contact" },
      { label: "Email Harshal", href: "mailto:harshalhonade@gmail.com" },
    ],
  },
];

function FormattedMessage({ text }) {
  const lines = text.split("\n");

  return (
    <div className="space-y-1.5">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={idx} className="h-1" />;
        }

        const isBullet = trimmed.startsWith("• ");
        const content = isBullet ? trimmed.slice(2) : trimmed;
        const colonIdx = content.indexOf(":");
        const hasLabel =
          colonIdx > 0 && colonIdx < 24 && !content.startsWith("http");

        return (
          <div
            key={idx}
            className={isBullet ? "flex items-start gap-2 pl-0.5" : undefined}
          >
            {isBullet && (
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
            )}
            <span>
              {hasLabel ? (
                <>
                  <span className="font-semibold text-foreground">
                    {content.slice(0, colonIdx + 1)}
                  </span>
                  {content.slice(colonIdx + 1)}
                </>
              ) : (
                content
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export const PortfolioChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const replyTimerRef = useRef(null);
  const nextIdRef = useRef(2);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const sendMessage = (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    const userMsg = {
      id: nextIdRef.current++,
      sender: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    replyTimerRef.current = setTimeout(() => {
      const response = getChatbotReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: nextIdRef.current++,
          sender: "bot",
          text: response.text,
          actions: response.actions,
        },
      ]);
      setIsTyping(false);
    }, 320);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current);
    }
    setIsTyping(false);
    setMessages(INITIAL_MESSAGES);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div
          className="w-[calc(100vw-2rem)] sm:w-[400px] h-[540px] max-h-[82vh] flex flex-col bg-[#11171c]/95 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.65),0_0_32px_rgba(32,178,166,0.14)] overflow-hidden animate-fade-in"
          role="dialog"
          aria-label="Harshal AI Portfolio Assistant"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-gradient-to-r from-[#17222b] via-[#131c23] to-[#11181e]">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-2xl bg-primary/15 border border-primary/35 flex items-center justify-center shadow-inner">
                <Bot className="w-5 h-5 text-primary" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#131c23]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-semibold text-sm text-foreground tracking-tight">
                  <span>Harshal AI</span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/15 text-primary border border-primary/25">
                    <Sparkles className="w-2.5 h-2.5" />
                    Assistant
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Contact guide, resume &amp; portfolio Q&amp;A
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors cursor-pointer"
                title="Reset conversation"
                aria-label="Reset conversation"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors cursor-pointer"
                title="Close chat"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto chat-scrollbar px-4 py-4 space-y-4">
            {messages.map((msg) => {
              const isUser = msg.sender === "user";

              return (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <div className="w-7 h-7 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Bot className="w-3.5 h-3.5 text-primary" />
                    </div>
                  )}

                  <div
                    className={`flex flex-col max-w-[82%] ${
                      isUser ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                        isUser
                          ? "bg-primary text-primary-foreground font-medium rounded-br-md shadow-md shadow-primary/20"
                          : "bg-[#1a232b] text-slate-200 border border-white/8 rounded-tl-md shadow-sm"
                      }`}
                    >
                      {isUser ? msg.text : <FormattedMessage text={msg.text} />}
                    </div>

                    {msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {msg.actions.map((action, idx) => (
                          <a
                            key={idx}
                            href={action.href}
                            download={action.download}
                            target={action.external ? "_blank" : undefined}
                            rel={
                              action.external
                                ? "noopener noreferrer"
                                : undefined
                            }
                            onClick={() => {
                              if (action.href.startsWith("#")) {
                                setIsOpen(false);
                              }
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-medium bg-primary/10 text-primary border border-primary/25 hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                          >
                            <span>{action.label}</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  {isUser && (
                    <div className="w-7 h-7 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <User className="w-3.5 h-3.5 text-muted-foreground" />
                    </div>
                  )}
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="bg-[#1a232b] border border-white/8 rounded-2xl rounded-tl-md px-4 py-3 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce animation-delay-100" />
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce animation-delay-200" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-4 py-2.5 border-t border-white/6 bg-[#0e1419]/80 flex gap-1.5 overflow-x-auto no-scrollbar">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="flex-shrink-0 px-3 py-1.5 rounded-full text-[11px] font-medium bg-white/5 border border-white/10 text-slate-300 hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-all cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-white/10 bg-[#0d1216]"
          >
            <div className="flex items-center gap-2 bg-[#161e25] border border-white/10 focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/20 rounded-2xl p-1.5 transition-all">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Harshal or how to contact..."
                aria-label="Ask Harshal AI Assistant"
                className="flex-1 bg-transparent px-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
        className="group relative flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-primary text-primary-foreground font-medium shadow-[0_10px_30px_rgba(32,178,166,0.35)] hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
      >
        {isOpen ? (
          <>
            <X className="w-5 h-5" />
            <span className="text-sm font-semibold">Close</span>
          </>
        ) : (
          <>
            <span className="relative flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-300 ring-2 ring-primary animate-pulse" />
            </span>
            <span className="text-sm font-semibold">Ask AI</span>
          </>
        )}
      </button>
    </div>
  );
};
