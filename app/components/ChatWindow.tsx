"use client";
import React, { useState, useEffect, useRef } from "react";
import { Bot } from "lucide-react";

interface Message {
  role: "bot" | "user";
  text: string;
}

interface ChatWindowProps {
  initialDelay?: number;
  script: Message[];
  className?: string;
}

const ChatWindow: React.FC<ChatWindowProps> = ({
  initialDelay = 1000,
  script,
  className = "",
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeoutIds: ReturnType<typeof setTimeout>[] = [];
    let currentDelay = initialDelay;

    script.forEach((msg) => {
      // Time to start showing typing indicator (if bot) or just delay (if user)
      const typingStartDelay = currentDelay;

      if (msg.role === "bot") {
        // Show typing indicator
        const typeId = setTimeout(() => {
          setIsTyping(true);
          if (scrollRef.current)
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }, typingStartDelay);
        timeoutIds.push(typeId);

        // Add reading/typing time based on text length
        const typingDuration = 800 + msg.text.length * 20;
        currentDelay += typingDuration;

        // Show message
        const showId = setTimeout(() => {
          setIsTyping(false);
          setMessages((prev) => [...prev, msg]);
        }, currentDelay);
        timeoutIds.push(showId);
      } else {
        // User message appears "instantly" after a pause
        const userPause = 1500;
        currentDelay += userPause;

        const showId = setTimeout(() => {
          setMessages((prev) => [...prev, msg]);
        }, currentDelay);
        timeoutIds.push(showId);
      }

      // Add pause after message is shown
      currentDelay += 1000;
    });

    return () => {
      timeoutIds.forEach(clearTimeout);
    };
  }, [script, initialDelay]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <div
      className={`bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col ${className}`}
    >
      {/* Header */}
      <div className="bg-slate-50 border-b border-slate-100 p-4 flex items-center justify-between">
        <div className="flex items-center">
          <div className="relative">
            <div className="bg-blue-600 p-1.5 rounded-lg text-white">
              <Bot className="h-5 w-5" />
            </div>
            <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div className="ml-3">
            <p className="text-sm font-bold text-slate-900">
              NovaBot Assistant
            </p>
            <p className="text-xs text-blue-600 font-medium">Online</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="grow p-4 space-y-4 overflow-y-auto bg-slate-50/50 min-h-75 max-h-100"
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-white border border-slate-200 text-slate-700 rounded-bl-none shadow-sm"
              } animate-in fade-in zoom-in-95 duration-300`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-bl-none shadow-sm flex space-x-1 h-10 items-center">
              <div
                className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"
                style={{ animationDelay: "0ms" }}
              ></div>
              <div
                className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"
                style={{ animationDelay: "150ms" }}
              ></div>
              <div
                className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"
                style={{ animationDelay: "300ms" }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* Input Placeholder */}
      <div className="p-3 bg-white border-t border-slate-100">
        <div className="bg-slate-100 rounded-full h-10 w-full animate-pulse opacity-50"></div>
      </div>
    </div>
  );
};

export default ChatWindow;
