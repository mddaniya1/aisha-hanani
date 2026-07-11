import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Sparkles, AlertCircle, HelpCircle, RefreshCw, ArrowRight, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

export default function SupportChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Asalaam-o-Alaikum, and welcome to Aisha Hanani Atelier Customer Concierge. I am Aisha, your digital luxury assistant. \n\nHow may I help you explore our design heritage, size charts, shipping guidelines, returns policies, or terms of service today?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickTopics = [
    { label: "FAQs & Enquiries", query: "I would like to enquire about sizing, delivery times, and shipping charges." },
    { label: "Track Your Order", query: "How do I track my order, and what do my status coordinates mean?" },
    { label: "Exchanges & Returns", query: "What is your policy regarding garment size or article exchange and returns?" },
    { label: "Disclaimers & Privacy", query: "Can you explain the color variances, hand-embroidery disclaimers, and privacy terms?" },
    { label: "Terms of Service", query: "What are your terms of service regarding order cancellation and payment coordinates?" },
  ];

  // Auto-scroll to bottom on message updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Global event listener to open chatbot from external components
  useEffect(() => {
    const handleOpenChat = (e: CustomEvent<{ topic?: string }>) => {
      setIsOpen(true);
      if (e.detail?.topic) {
        const foundTopic = quickTopics.find(t => t.label.toLowerCase() === e.detail.topic?.toLowerCase());
        if (foundTopic) {
          handleSendMessage(foundTopic.query);
        } else {
          handleSendMessage(e.detail.topic);
        }
      }
    };

    window.addEventListener("open-support-chat" as any, handleOpenChat);
    return () => {
      window.removeEventListener("open-support-chat" as any, handleOpenChat);
    };
  }, [messages]);

  const handleSendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: "user",
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/support/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok) {
        throw new Error("Our concierge system is currently experiencing high demand. Please try again shortly.");
      }

      const data = await response.json();
      
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "bot",
          text: data.text || "I was unable to retrieve that information from our archives.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to connect to the atelier servers.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputMessage);
  };

  // Luxury Formatter to style markdown bullets and bold keywords beautifully
  const formatResponseText = (text: string) => {
    return text.split("\n").map((line, index) => {
      const isBullet = line.trim().startsWith("-") || line.trim().startsWith("*");
      let content = line.trim();
      if (isBullet) {
        content = content.replace(/^[-*]\s*/, "");
      }

      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts: React.ReactNode[] = [];
      let lastIndex = 0;
      let match;
      while ((match = boldRegex.exec(content)) !== null) {
        if (match.index > lastIndex) {
          parts.push(content.substring(lastIndex, match.index));
        }
        parts.push(
          <strong key={match.index} className="text-[#7D1A1A] font-bold">
            {match[1]}
          </strong>
        );
        lastIndex = boldRegex.lastIndex;
      }
      if (lastIndex < content.length) {
        parts.push(content.substring(lastIndex));
      }

      if (isBullet) {
        return (
          <li key={index} className="ml-3 list-none relative pl-4 text-xs text-gray-700 leading-relaxed my-1">
            <span className="absolute left-0 top-1.5 w-1.5 h-1.5 rounded-full bg-brand-gold" />
            {parts.length > 0 ? parts : content}
          </li>
        );
      }

      if (line.trim() === "") {
        return <div key={index} className="h-2" />;
      }

      return (
        <p key={index} className="text-xs text-gray-700 leading-relaxed my-1.5">
          {parts.length > 0 ? parts : content}
        </p>
      );
    });
  };

  return (
    <div id="support-chatbot-container">
      {/* Floating Chat Trigger Button */}
      <motion.button
        id="support-chatbot-trigger"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 bg-[#7D1A1A] hover:bg-[#5A1212] text-white p-4 rounded-full shadow-2xl transition-all border border-brand-gold/30 flex items-center justify-center cursor-pointer group"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageSquare className="w-6 h-6 text-[#FCFAF6] group-hover:rotate-12 transition-transform" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-32 group-hover:ml-2 transition-all duration-300 text-xs font-sans font-bold uppercase tracking-widest text-[#FCFAF6] hidden sm:inline-block whitespace-nowrap">
          Atelier Chat
        </span>
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-brand-gold rounded-full border border-[#FCFAF6] animate-pulse" />
      </motion.button>

      {/* Chat Pane Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="support-chatbot-pane"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="fixed bottom-24 right-4 sm:right-6 w-[calc(100vw-32px)] sm:w-[400px] h-[550px] bg-[#FCFAF6] text-[#1A1A1A] rounded-sm border border-brand-gold/40 shadow-2xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#7D1A1A] p-4 text-white flex items-center justify-between border-b border-brand-gold/30 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-9 h-9 rounded-full bg-brand-gold/20 flex items-center justify-center border border-brand-gold/40">
                    <Sparkles className="w-4 h-4 text-brand-gold" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#7D1A1A]" />
                </div>
                <div className="text-left">
                  <h4 className="font-serif text-sm tracking-wider font-semibold uppercase">
                    Aisha Concierge
                  </h4>
                  <p className="text-[9px] font-mono tracking-wider text-brand-gold uppercase">
                    Atelier Stylist & Support Active
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white cursor-pointer"
                aria-label="Close support chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin bg-gradient-to-b from-transparent to-brand-clay/10">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-sm p-3.5 shadow-xs text-left ${
                      msg.sender === "user"
                        ? "bg-brand-maroon text-white font-sans rounded-br-none"
                        : "bg-white text-brand-charcoal font-sans rounded-bl-none border border-brand-clay/30"
                    }`}
                  >
                    {/* Role Tag for branding */}
                    <div className="flex items-center justify-between gap-4 mb-1 text-[8px] font-mono tracking-wider uppercase opacity-60">
                      <span className="flex items-center gap-1">
                        {msg.sender === "user" ? <User className="w-2.5 h-2.5" /> : <Sparkles className="w-2.5 h-2.5 text-brand-gold" />}
                        {msg.sender === "user" ? "Guest Coordinates" : "Atelier Representative"}
                      </span>
                      <span>{msg.timestamp}</span>
                    </div>

                    <div className="space-y-1">
                      {msg.sender === "user" ? (
                        <p className="text-xs leading-relaxed">{msg.text}</p>
                      ) : (
                        formatResponseText(msg.text)
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-sm p-4 border border-brand-clay/30 flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 bg-brand-maroon rounded-full animate-bounce delay-75" />
                    <span className="w-1.5 h-1.5 bg-brand-maroon rounded-full animate-bounce delay-150" />
                    <span className="w-1.5 h-1.5 bg-brand-maroon rounded-full animate-bounce delay-225" />
                  </div>
                </div>
              )}

              {/* Error Frame */}
              {error && (
                <div className="p-3 bg-red-50 text-red-800 text-xs rounded-sm border border-red-200 flex items-start gap-2 text-left">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  <div className="space-y-1">
                    <p className="font-bold">System Connection Interrupted</p>
                    <p>{error}</p>
                    <button
                      onClick={() => handleSendMessage(messages[messages.length - 1]?.text || "Hello")}
                      className="text-red-700 underline font-semibold flex items-center gap-1 hover:text-red-950 mt-1"
                    >
                      <RefreshCw className="w-3 h-3" /> Retry Consultation
                    </button>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Topic Prompts */}
            <div className="p-3 bg-[#F4F1EA] border-t border-brand-clay/30 overflow-x-auto whitespace-nowrap scrollbar-none shrink-0 flex gap-2">
              {quickTopics.map((topic, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(topic.query)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-brand-maroon hover:text-white text-brand-charcoal text-[10px] font-sans font-semibold border border-brand-clay/40 rounded-full transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  <HelpCircle className="w-3 h-3 text-brand-gold shrink-0" />
                  {topic.label}
                  <ArrowRight className="w-2.5 h-2.5 shrink-0 opacity-50" />
                </button>
              ))}
            </div>

            {/* Form Input */}
            <form
              onSubmit={handleFormSubmit}
              className="p-3 bg-white border-t border-brand-clay/35 shrink-0 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask our Atelier concierge..."
                className="flex-1 bg-[#FCFAF6] border border-brand-clay/80 focus:border-[#7D1A1A] p-2.5 text-xs font-sans outline-none rounded-sm text-brand-charcoal"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isLoading}
                className={`p-2.5 rounded-sm transition-colors text-white ${
                  !inputMessage.trim() || isLoading
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-[#7D1A1A] hover:bg-[#5A1212] cursor-pointer"
                }`}
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
