"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import type { FormEvent, ChangeEvent } from "react";
import Image from "next/image";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { 
  Send, 
  Menu, 
  History,
  Sparkles,
  Image as ImageIcon,
  Mic
} from "lucide-react";
import type { Conversation, Message, Theme } from "./components/types";
import { Sidebar } from "./components/Sidebar";
import { Snow } from "./components/Snow";

const markdownComponents: Components = {
  h1: ({ node, ...props }) => (
    <h1 className="text-2xl font-bold mb-4 mt-6 first:mt-0 text-blue-600 dark:text-blue-400" {...props} />
  ),
  h2: ({ node, ...props }) => (
    <h2 className="text-xl font-bold mb-3 mt-5 first:mt-0 text-gray-800 dark:text-gray-100" {...props} />
  ),
  h3: ({ node, ...props }) => (
    <h3 className="text-lg font-bold mb-2 mt-4 first:mt-0" {...props} />
  ),
  p: ({ node, ...props }) => (
    <p className="mb-4 last:mb-0 leading-7" {...props} />
  ),
  ul: ({ node, ...props }) => (
    <ul className="list-disc pl-5 mb-4 space-y-1" {...props} />
  ),
  ol: ({ node, ...props }) => (
    <ol className="list-decimal pl-5 mb-4 space-y-1" {...props} />
  ),
  li: ({ node, ...props }) => (
    <li className="pl-1" {...props} />
  ),
  strong: ({ node, ...props }) => (
    <strong className="font-semibold text-blue-600 dark:text-blue-400" {...props} />
  ),
  blockquote: ({ node, ...props }) => (
    <blockquote className="border-l-4 border-gray-300 dark:border-gray-600 pl-4 italic my-4 text-gray-600 dark:text-gray-300" {...props} />
  ),
  pre: ({ node, ...props }) => (
    <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto my-4 text-sm" {...props} />
  ),
  code: ({ node, className, ...props }) => {
    const isInline = !String(className || "").includes("language-");
    return isInline
      ? (
        <code className="bg-black/5 dark:bg-white/10 px-1.5 py-0.5 rounded text-sm font-mono text-pink-600 dark:text-pink-400" {...props} />
      )
      : (
        <code className="font-mono text-sm" {...props} />
      );
  },
  a: ({ node, ...props }) => (
    <a className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer" {...props} />
  ),
};

export default function Home() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "initial",
      title: "การสนทนาใหม่",
      messages: [
        {
          id: 1,
          role: "assistant",
          content:
            "สวัสดีครับ ผมคือ Oak Bot ผู้ช่วยอัจฉริยะของคุณ วันนี้ให้ผมช่วยค้นหาข้อมูลอะไรดีครับ?",
        },
      ],
      createdAt: 0,
    },
  ]);

  const [activeConversationId, setActiveConversationId] = useState("initial");
  
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  const [showSnow, setShowSnow] = useState(true);
  const [userName, setUserName] = useState("You");
  const [userAvatar, setUserAvatar] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("oak_bot_conversations");
      const parsed: Conversation[] = saved ? JSON.parse(saved) : [];
      const savedConversations = parsed.filter(
        (c) => !(c.title === "การสนทนาใหม่" && c.messages.length <= 1)
      );

      const hasSession = sessionStorage.getItem("oak_bot_session_active") === "1";

      let nextConversations: Conversation[] = [];
      let nextActiveId = "initial";

      if (hasSession && savedConversations.length > 0) {
        nextConversations = savedConversations;
        const storedActiveId = localStorage.getItem("oak_bot_active_id");
        if (storedActiveId && savedConversations.some((c) => c.id === storedActiveId)) {
          nextActiveId = storedActiveId;
        } else {
          nextActiveId = savedConversations[0].id;
        }
      } else {
        const now = Date.now();
        const id = `conv-${now}`;
        const firstMessage: Message = {
          id: now,
          role: "assistant",
          content:
            "สวัสดีครับ ผมคือ Oak Bot ผู้ช่วยอัจฉริยะของคุณ วันนี้ให้ผมช่วยค้นหาข้อมูลอะไรดีครับ?",
        };
        const newConversation: Conversation = {
          id,
          title: "การสนทนาใหม่",
          messages: [firstMessage],
          createdAt: now,
        };
        nextConversations = [newConversation, ...savedConversations];
        nextActiveId = id;
        sessionStorage.setItem("oak_bot_session_active", "1");
      }

      setConversations(nextConversations);
      setActiveConversationId(nextActiveId);
    } catch (e) {
    }
  }, []);

  useEffect(() => {
    try {
      const name = localStorage.getItem("oak_bot_user_name");
      const avatar = localStorage.getItem("oak_bot_user_avatar");
      if (name) setUserName(name);
      if (avatar) setUserAvatar(avatar);
    } catch (e) {
    }
  }, []);

  // Persist conversations to localStorage
  useEffect(() => {
    localStorage.setItem("oak_bot_conversations", JSON.stringify(conversations));
  }, [conversations]);

  // Persist activeConversationId to localStorage
  useEffect(() => {
    localStorage.setItem("oak_bot_active_id", activeConversationId);
  }, [activeConversationId]);

  useEffect(() => {
    localStorage.setItem("oak_bot_user_name", userName);
  }, [userName]);

  useEffect(() => {
    if (userAvatar) {
      localStorage.setItem("oak_bot_user_avatar", userAvatar);
    } else {
      localStorage.removeItem("oak_bot_user_avatar");
    }
  }, [userAvatar]);

  const activeConversation = useMemo(
    () =>
      conversations.find((c) => c.id === activeConversationId) ??
      conversations[0],
    [conversations, activeConversationId]
  );

  const messages = activeConversation?.messages ?? [];

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages.length, isThinking]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const value = input.trim();
    if (!value || isThinking || !activeConversation) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: value,
    };

    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === activeConversation.id
          ? {
              ...conv,
              title:
                conv.title === "การสนทนาใหม่"
                  ? value.slice(0, 40)
                  : conv.title,
              messages: [...conv.messages, userMessage],
            }
          : conv
      )
    );
    setInput("");
    setIsThinking(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: value,
          history: messages,
          sessionId: activeConversation.id,
        }),
      });

      if (!response.ok) {
        let errorMsg = "API Error";
        try {
          const errorData = await response.json();
          errorMsg = errorData.detail || errorData.error || "API Error";
        } catch {
          // ignore json parse error
        }
        throw new Error(errorMsg);
      }

      const data = await response.json();
      const fullAnswer =
        typeof data.answer === "string" ? data.answer :
        typeof data.result === "string" ? data.result :
        typeof data.output === "string" ? data.output :
        JSON.stringify(data);

      await playTypingAnimation(fullAnswer);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "ไม่สามารถเชื่อมต่อกับระบบได้";
      const errorMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content: `เกิดข้อผิดพลาด: ${message}`,
      };
      if (activeConversation) {
        setConversations((prev) =>
          prev.map((conv) =>
            conv.id === activeConversation.id
              ? { ...conv, messages: [...conv.messages, errorMessage] }
              : conv
          )
        );
      }
    } finally {
      setIsThinking(false);
    }
  }

  async function playTypingAnimation(text: string) {
    if (!activeConversation) return;

    const messageId = Date.now() + 2;
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === activeConversation.id
          ? {
              ...conv,
              messages: [
                ...conv.messages,
                { id: messageId, role: "assistant", content: "" },
              ],
            }
          : conv
      )
    );

    const characters = Array.from(text);
    let currentText = "";
    
    // Typing speed adjustment (faster for long text)
    const speed = text.length > 200 ? 5 : 15;

    await new Promise<void>((resolve) => {
      let index = 0;
      const interval = setInterval(() => {
        currentText += characters[index];
        setConversations((prev) =>
          prev.map((conv) =>
            conv.id === activeConversation.id
              ? {
                  ...conv,
                  messages: conv.messages.map((msg) =>
                    msg.id === messageId
                      ? { ...msg, content: currentText }
                      : msg
                  ),
                }
              : conv
          )
        );
        index++;
        if (index >= characters.length) {
          clearInterval(interval);
          resolve();
        }
      }, speed);
    });
  }

  function handleNewChat() {
    const id = `conv-${Date.now()}`;
    const firstMessage: Message = {
      id: Date.now(),
      role: "assistant",
      content:
        "สวัสดีครับ ผมคือ Oak Bot ผู้ช่วยอัจฉริยะของคุณ วันนี้ให้ผมช่วยค้นหาข้อมูลอะไรดีครับ?",
    };
    setConversations((prev) => [
      {
        id,
        title: "การสนทนาใหม่",
        messages: [firstMessage],
        createdAt: Date.now(),
      },
      ...prev,
    ]);
    setActiveConversationId(id);
  }

  function handleSelectConversation(id: string) {
    setActiveConversationId(id);
  }

  function handleAvatarFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === "string") setUserAvatar(result);
    };
    reader.readAsDataURL(file);
  }

  function handleDeleteConversation(id: string) {
    setConversations((prev) => {
      if (prev.length <= 1) {
        return prev;
      }
      const filtered = prev.filter((conv) => conv.id !== id);
      const nextActive =
        activeConversationId === id ? filtered[0]?.id ?? "" : activeConversationId;
      if (nextActive) {
        setActiveConversationId(nextActive);
      }
      return filtered;
    });
  }

  function handleImageClick() {
    alert("ฟังก์ชันอัปโหลดไฟล์จะเชื่อมกับ n8n ในขั้นถัดไป");
  }

  function handleMicClick() {
    alert("ฟังก์ชันไมโครโฟนยังไม่เปิดใช้งานในเวอร์ชันนี้");
  }

  return (
    <div
      className="flex h-screen w-full font-sans overflow-hidden"
      data-theme={theme}
    >
      {showSnow && <Snow theme={theme} />}
      <Sidebar
        isOpen={isSidebarOpen}
        conversations={conversations}
        activeConversationId={activeConversationId}
        onToggle={() => setIsSidebarOpen((prev) => !prev)}
        onNewChat={handleNewChat}
        onSelectConversation={handleSelectConversation}
        settingsOpen={settingsOpen}
        onToggleSettings={() => setSettingsOpen((prev) => !prev)}
        theme={theme}
        onChangeTheme={setTheme}
        onDeleteConversation={handleDeleteConversation}
        showSnow={showSnow}
        onToggleSnow={() => setShowSnow(prev => !prev)}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full relative z-10 bg-[var(--background)]">
        {/* Top Navigation */}
        <header className="flex items-center justify-between px-4 py-3 sticky top-0 bg-[var(--background)] backdrop-blur-sm z-10">
          <div className="flex items-center gap-3">
            {!isSidebarOpen && (
              <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Menu className="w-5 h-5 text-gray-500" />
              </button>
            )}
            <div className="flex items-center gap-2 text-lg font-medium text-[var(--foreground)]">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ring-1 logo-appear logo-hover ${
                theme === "dark" ? "bg-white/5 ring-white/10" : "bg-white ring-black/5"
              }`}>
                <Image
                  src={theme === "dark" ? "/ai-o-dark.svg" : "/ai-o-light.svg"}
                  alt="Oak Bot Logo"
                  width={36}
                  height={36}
                  priority
                  className="w-9 h-9 object-contain"
                />
              </div>
              <span className="oakbot-title">Oak Bot</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsSidebarOpen((prev) => !prev)}
              className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
            >
              <History className="w-5 h-5" />
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                className="w-8 h-8 rounded-full overflow-hidden ring-1 ring-black/5"
              >
                {userAvatar ? (
                  <img src={userAvatar} className="w-8 h-8 object-cover" />
                ) : (
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                    {userName?.trim()?.[0]?.toUpperCase() || "U"}
                  </div>
                )}
              </button>
              {profileOpen && (
                <div
                  className={`absolute right-0 mt-2 w-64 rounded-xl p-3 shadow-lg border ${
                    theme === "dark"
                      ? "bg-slate-800/95 border-white/20"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <label
                      htmlFor="avatar-upload"
                      className="relative w-10 h-10 rounded-full overflow-hidden ring-1 ring-black/5 cursor-pointer group"
                    >
                      {userAvatar ? (
                        <>
                          <img src={userAvatar} className="w-10 h-10 object-cover" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <ImageIcon className="w-4 h-4 text-white" />
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                            {userName?.trim()?.[0]?.toUpperCase() || "U"}
                          </div>
                          <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <ImageIcon className="w-4 h-4 text-white" />
                          </div>
                        </>
                      )}
                    </label>
                    <div className="text-sm font-medium text-[var(--foreground)]">
                      {userName || "You"}
                    </div>
                  </div>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="ชื่อที่จะแสดง"
                    className="w-full px-3 py-2 rounded-lg bg-[var(--background)] border border-black/10 text-[var(--foreground)] text-sm"
                  />
                  <div className="mt-2">
                    <input
                      id="avatar-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarFile}
                      className="hidden"
                    />
                    <label
                      htmlFor="avatar-upload"
                      className="inline-block text-xs text-blue-600 hover:underline cursor-pointer"
                    >
                      เปลี่ยนรูปโปรไฟล์
                    </label>
                  </div>
                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setProfileOpen(false)}
                      className="px-3 py-1 rounded-md bg-blue-600 text-white text-xs"
                    >
                      บันทึก
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Chat Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-4 py-6 scroll-smooth"
        >
          <div className="max-w-3xl mx-auto space-y-8">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${
                  msg.role === "assistant" 
                    ? (theme === "dark" ? "bg-blue-900/20 border border-blue-500/20" : "bg-white")
                    : "bg-blue-600"
                }`}>
                  {msg.role === "assistant" ? (
                    <Sparkles className={`w-5 h-5 ${
                      theme === "dark" ? "text-blue-400 fill-blue-400/10" : "text-blue-500 fill-blue-100"
                    }`} />
                  ) : (
                    <span className="text-white text-xs">U</span>
                  )}
                </div>

                {/* Message Bubble */}
                <div className={`flex flex-col max-w-[80%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
                  <div className="font-medium text-sm text-[var(--foreground)] mb-1">
                    {msg.role === "assistant" ? "Oak Bot" : userName || "You"}
                  </div>
                  {msg.role === "user" ? (
                    <div
                      className={`text-[0.95rem] leading-7 px-5 py-3 rounded-2xl rounded-tr-sm border ${
                        theme === "dark"
                          ? "bg-[#020617]/80 border-white/10 text-gray-100"
                          : "bg-[#f0f4f9] border-transparent text-[var(--foreground)]"
                      }`}
                    >
                      {msg.content}
                    </div>
                  ) : (
                    <div className="text-[0.95rem] leading-7 text-[var(--foreground)] pr-4 markdown-content">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={markdownComponents}
                      >
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isThinking && (
              <div className="flex gap-4">
                <div className="w-8 h-8 flex items-center justify-center mt-1">
                   <Sparkles className="w-6 h-6 text-blue-500 animate-pulse" />
                </div>
                <div className="flex items-center gap-1 h-8">
                  <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></span>
                </div>
              </div>
            )}
            
            <div className="h-4" /> {/* Spacer */}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-[var(--background)]">
          <div className="max-w-3xl mx-auto">
            <form
              onSubmit={handleSubmit}
              className={`relative rounded-3xl transition-colors focus-within:shadow-md focus-within:ring-1 ${
                theme === "dark"
                  ? "bg-[#020617]/80 hover:bg-[#020617] focus-within:bg-[#020617] focus-within:ring-white/10"
                  : "bg-[#f0f4f9] hover:bg-[#e9eef6] focus-within:bg-white focus-within:ring-gray-200"
              }`}
            >
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isThinking ? "Oak Bot กำลังตอบ โปรดรอ..." : "ถาม Oak Bot เกี่ยวกับเอกสารของคุณ..."}
                rows={1}
                className={`w-full bg-transparent border-none px-6 py-4 pr-14 resize-none outline-none text-[var(--foreground)] placeholder:text-gray-500 max-h-32 ${isThinking ? "opacity-70 cursor-not-allowed" : ""}`}
                disabled={isThinking}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    if (!isThinking) handleSubmit(e);
                  }
                }}
              />
              
              <div className="absolute right-2 bottom-2 flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleImageClick}
                  className="p-2 text-gray-500 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <ImageIcon className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleMicClick}
                  className="p-2 text-gray-500 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <Mic className="w-5 h-5" />
                </button>
                {input.trim() && !isThinking && (
                  <button 
                    type="submit" 
                    className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                )}
                {isThinking && (
                  <button 
                    type="button" 
                    className="p-2 bg-gray-300 text-white rounded-full cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
            <p className="text-center text-[11px] text-gray-400 mt-3">
              Oak Bot อาจให้ข้อมูลไม่ครบถ้วน โปรดตรวจสอบความถูกต้องอีกครั้งก่อนใช้งานจริง
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
