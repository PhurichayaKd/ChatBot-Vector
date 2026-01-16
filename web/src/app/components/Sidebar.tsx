import { Menu, Plus, MessageSquare, Settings, XCircle, Snowflake } from "lucide-react";
import type { Conversation, Theme } from "./types";

type SidebarProps = {
  isOpen: boolean;
  conversations: Conversation[];
  activeConversationId: string;
  onToggle: () => void;
  onNewChat: () => void;
  onSelectConversation: (id: string) => void;
  settingsOpen: boolean;
  onToggleSettings: () => void;
  theme: Theme;
  onChangeTheme: (theme: Theme) => void;
  onDeleteConversation: (id: string) => void;
  showSnow: boolean;
  onToggleSnow: () => void;
};

export function Sidebar({
  isOpen,
  conversations,
  activeConversationId,
  onToggle,
  onNewChat,
  onSelectConversation,
  settingsOpen,
  onToggleSettings,
  theme,
  onChangeTheme,
  onDeleteConversation,
  showSnow,
  onToggleSnow,
}: SidebarProps) {
  return (
    <aside
      className={`${
        isOpen ? "w-[280px]" : "w-0"
      } ${
        theme === "dark"
          ? "bg-[#050816] border-r border-white/10"
          : "bg-[#f3f6fb] border-r border-black/5"
      } text-[var(--foreground)] transition-all duration-300 ease-in-out flex flex-col flex-shrink-0 overflow-hidden relative`}
    >
      <div className="p-4 flex items-center justify-between">
        <button
          type="button"
          className="flex items-center gap-2 cursor-pointer"
          onClick={onToggle}
        >
          <Menu className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <div className="px-3">
        <button
          type="button"
          onClick={onNewChat}
          className={`flex items-center gap-3 transition-colors rounded-full px-4 py-3 w-full text-sm font-medium mb-6 ${
            theme === "dark"
              ? "bg-[#111827] hover:bg-[#1f2937] text-white shadow-sm"
              : "bg-[#1d4ed8] hover:bg-[#1e40af] text-white shadow-sm"
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>New chat</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3">
        <div className="mb-4">
          <h3
            className={`px-3 text-xs font-medium mb-2 ${
              theme === "dark" ? "text-gray-400" : "text-gray-500"
            }`}
          >
            Recent
          </h3>
          <div className="space-y-1">
            {conversations.length === 0 && (
              <div className="px-3 py-2 text-xs text-gray-500">
                ยังไม่มีประวัติการสนทนา
              </div>
            )}
            {conversations.map((item) => (
              <div
                key={item.id}
                className={`flex items-center gap-2 w-full px-3 py-2 rounded-2xl text-sm transition-colors ${
                  theme === "dark"
                    ? item.id === activeConversationId
                      ? "bg-[#1f2937] text-white"
                      : "hover:bg-[#111827]"
                    : item.id === activeConversationId
                      ? "bg-white text-[#111827] shadow-sm"
                      : "hover:bg-[#e5ecf7]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectConversation(item.id)}
                  className="flex items-center gap-3 flex-1 text-left truncate"
                >
                  <MessageSquare
                    className={`w-4 h-4 flex-shrink-0 ${
                      theme === "dark" ? "text-gray-400" : "text-gray-500"
                    }`}
                  />
                  <span className="truncate">
                    {item.title}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteConversation(item.id)}
                  className={`transition-colors ${
                    theme === "dark"
                      ? "text-gray-500 hover:text-red-400"
                      : "text-gray-300 hover:text-red-500"
                  }`}
                  aria-label="ลบแชทนี้"
                >
                  <XCircle className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-3 mt-auto">
        <div className="relative">
          <button
            type="button"
            onClick={onToggleSettings}
            className={`flex items-center gap-3 w-full px-3 py-2 rounded-2xl text-sm transition-colors ${
              theme === "dark"
                ? "hover:bg-[#111827] text-gray-200"
                : "hover:bg-[#e5ecf7] text-[#111827]"
            }`}
          >
            <Settings
              className={`w-4 h-4 ${
                theme === "dark" ? "text-gray-400" : "text-gray-500"
              }`}
            />
            <span>Settings</span>
          </button>
          {settingsOpen && (
            <div
              className={`absolute left-3 right-3 bottom-full mb-2 rounded-xl border z-10 p-3 shadow-lg ${
                theme === "dark"
                  ? "bg-[#020617] border-white/10 text-gray-100"
                  : "bg-white border-gray-200 text-[var(--foreground)]"
              }`}
            >
              <div
                className={`text-xs font-medium mb-2 ${
                  theme === "dark" ? "text-gray-400" : "text-gray-500"
                }`}
              >
                Theme
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onChangeTheme("light")}
                  className={`flex-1 px-3 py-2 rounded-lg border text-xs ${
                    theme === "light"
                      ? "border-blue-500 bg-blue-50 text-blue-600"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  Light
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTheme("dark")}
                  className={`flex-1 px-3 py-2 rounded-lg border text-xs ${
                    theme === "dark"
                      ? "border-blue-500 bg-blue-50 text-blue-600"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  Dark
                </button>
              </div>

              <div className="my-3 border-t border-gray-100 dark:border-white/10" />

              <div className="flex items-center justify-between">
                <div className={`flex items-center gap-2 text-xs font-medium ${
                  theme === "dark" ? "text-gray-400" : "text-gray-500"
                }`}>
                  <Snowflake className="w-3.5 h-3.5" />
                  <span>Snow Effect</span>
                </div>
                <button
                  type="button"
                  onClick={onToggleSnow}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none ${
                    showSnow 
                      ? "bg-blue-600" 
                      : theme === "dark" ? "bg-gray-700" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                      showSnow ? "translate-x-5" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="px-3 py-2 text-xs text-gray-500 flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          Demo n8n RAG
        </div>
      </div>
    </aside>
  );
}
