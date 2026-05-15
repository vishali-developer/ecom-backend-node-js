import { useState, useRef, useEffect } from "react";
import {
  MessageSquare, FolderOpen, LayoutTemplate, FileText,
  Users, Clock, Settings, HelpCircle, Sun, Moon, Search,
  Plus, Paperclip, Mic, BookOpen, Send, ChevronRight,
  MoreHorizontal, Zap, Image, Code, User, Bot, Menu, X,
  Sparkles, PenLine, Hash
} from "lucide-react";

const sidebarNav = [
  { icon: MessageSquare, label: "AI Chat", active: true },
  { icon: FolderOpen, label: "Projects" },
  { icon: LayoutTemplate, label: "Templates" },
  { icon: FileText, label: "Documents", hasAdd: true },
  { icon: Users, label: "Community", badge: "NEW" },
  { icon: Clock, label: "History" },
];

const sidebarBottom = [
  { icon: Settings, label: "Settings" },
  { icon: HelpCircle, label: "Help" },
];

const quickActions = [
  { icon: PenLine, label: "Write copy", color: "bg-amber-100 text-amber-600", border: "border-amber-200" },
  { icon: Image, label: "Image generation", color: "bg-purple-100 text-purple-600", border: "border-purple-200" },
  { icon: User, label: "Create avatar", color: "bg-emerald-100 text-emerald-600", border: "border-emerald-200" },
  { icon: Code, label: "Write code", color: "bg-rose-100 text-rose-600", border: "border-rose-200" },
];

const recentProjects = [
  { title: "Learning From 100 Years o...", desc: "For athletes, high altitude prod..." },
  { title: "Research officiants", desc: "Maxwell's equations—the foun..." },
  { title: "What does a senior lead de...", desc: "Physiological respiration invol..." },
  { title: "Write a sweet note to your...", desc: "In the eighteenth century the G..." },
  { title: "Meet with cake bakers", desc: "Physical space is often conceiv..." },
  { title: "Meet with cake bakers", desc: "Physical space is often conceiv..." },
];

const INITIAL_MESSAGES = [];

export default function ScriptChat() {
  const [dark, setDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);
  const [input, setInput] = useState("Summarize the latest");
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [loading, setLoading] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const messagesEndRef = useRef(null);

  const t = dark
    ? {
        bg: "bg-[#111113]", sidebar: "bg-[#18181b]", border: "border-zinc-800",
        text: "text-zinc-100", muted: "text-zinc-500", card: "bg-[#1e1e22]",
        input: "bg-[#1e1e22] border-zinc-700 text-zinc-100 placeholder-zinc-500",
        hover: "hover:bg-zinc-800", active: "bg-zinc-800", badge: "bg-zinc-700 text-zinc-300",
        right: "bg-[#18181b]", msgUser: "bg-zinc-800 text-zinc-100",
        msgBot: "bg-[#1e1e22] text-zinc-200", pill: "bg-zinc-800 text-zinc-300"
      }
    : {
        bg: "bg-[#f5f5f7]", sidebar: "bg-white", border: "border-zinc-200",
        text: "text-zinc-900", muted: "text-zinc-500", card: "bg-white",
        input: "bg-white border-zinc-200 text-zinc-900 placeholder-zinc-400",
        hover: "hover:bg-zinc-100", active: "bg-zinc-100", badge: "bg-blue-100 text-blue-600",
        right: "bg-white", msgUser: "bg-blue-600 text-white",
        msgBot: "bg-white text-zinc-800", pill: "bg-zinc-100 text-zinc-600"
      };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput("");
    setShowWelcome(false);
    setMessages((prev) => [...prev, { role: "user", content: msg }]);
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            ...messages.map((m) => ({ role: m.role, content: m.content })),
            { role: "user", content: msg },
          ],
        }),
      });
      const data = await res.json();
      const reply = data.content?.map((b) => b.text || "").join("") || "Sorry, something went wrong.";
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "Something went wrong. Please try again." }]);
    }
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  // Sidebar content
  const Sidebar = ({ mobile }) => (
    <div className={`flex flex-col h-full ${t.sidebar} ${mobile ? "" : ""}`}>
      {/* Logo */}
      <div className={`flex items-center gap-2 px-4 py-4 border-b ${t.border}`}>
        <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
          <Hash className="w-4 h-4 text-white" />
        </div>
        <span className={`font-semibold text-base ${t.text}`}>Value4Brand</span>
        {mobile && (
          <button onClick={() => setSidebarOpen(false)} className={`ml-auto ${t.muted} ${t.hover} rounded p-1`}>
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      {/* Search */}
      <div className="px-3 py-3">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${t.card} border ${t.border}`}>
          <Search className={`w-3.5 h-3.5 ${t.muted}`} />
          <span className={`text-xs ${t.muted} flex-1`}>Search</span>
          <span className={`text-xs ${t.muted}`}>⌘K</span>
        </div>
      </div>
      {/* Nav */}
      <nav className="flex-1 px-2 overflow-y-auto space-y-0.5">
        {sidebarNav.map(({ icon: Icon, label, active, hasAdd, badge }) => (
          <button
            key={label}
            onClick={() => { if (label === "AI Chat") { setShowWelcome(messages.length === 0); if (mobile) setSidebarOpen(false); } }}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors
              ${active ? `${t.active} ${t.text} font-medium` : `${t.muted} ${t.hover}`}`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="flex-1 text-left">{label}</span>
            {badge && <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${t.badge}`}>{badge}</span>}
            {hasAdd && <Plus className="w-3.5 h-3.5" />}
          </button>
        ))}
        <div className={`mt-3 pt-3 border-t ${t.border}`}>
          <p className={`text-[11px] font-medium px-3 mb-1 ${t.muted}`}>Settings & Help</p>
          {sidebarBottom.map(({ icon: Icon, label }) => (
            <button key={label} className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm ${t.muted} ${t.hover}`}>
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </nav>
      {/* User */}
      <div className={`px-3 py-3 border-t ${t.border}`}>
        <div className={`flex items-center gap-2 ${t.hover} rounded-lg px-2 py-1.5 cursor-pointer`}>
          {/* Theme toggle */}
          <button
            onClick={() => setDark(!dark)}
            className={`flex items-center gap-1 mr-auto text-xs rounded-full px-2 py-1 border ${t.border} ${t.muted} ${t.hover}`}
          >
            <Sun className="w-3 h-3" /><span>Light</span>
            <span className="mx-0.5">/</span>
            <Moon className="w-3 h-3" /><span>Dark</span>
          </button>
        </div>
        <div className={`flex items-center gap-2 mt-1 ${t.hover} rounded-lg px-2 py-1.5 cursor-pointer`}>
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-blue-500 flex items-center justify-center text-white text-xs font-bold">E</div>
          <div>
            <p className={`text-xs font-medium ${t.text}`}>Emilia Caitlin</p>
            <p className={`text-[10px] ${t.muted}`}>hey@unspace.agency</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`flex h-screen overflow-hidden font-sans ${t.bg}`} style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap');
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 4px; }
        .dark ::-webkit-scrollbar-thumb { background: #3f3f46; }
        .msg-appear { animation: msgIn 0.22s ease; }
        @keyframes msgIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        .dot-bounce { animation: bounce 1.2s infinite; }
        .dot-bounce:nth-child(2) { animation-delay: 0.2s; }
        .dot-bounce:nth-child(3) { animation-delay: 0.4s; }
        @keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-5px)} }
      `}</style>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <div className={`relative w-64 h-full ${t.sidebar} shadow-xl z-50`}>
            <Sidebar mobile />
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className={`hidden lg:flex flex-col w-56 shrink-0 border-r ${t.border} ${t.sidebar}`}>
        <Sidebar />
      </div>

      {/* Main */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Topbar */}
        <div className={`flex items-center gap-3 px-4 py-3 border-b ${t.border} ${t.sidebar} shrink-0`}>
          <button onClick={() => setSidebarOpen(true)} className={`lg:hidden ${t.muted} ${t.hover} p-1.5 rounded-lg`}>
            <Menu className="w-4 h-4" />
          </button>
          <h1 className={`text-sm font-semibold ${t.text}`}>AI Chat</h1>
          <div className="ml-auto flex items-center gap-2">
            <button className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors">
              <Zap className="w-3.5 h-3.5" />
              Upgrade
            </button>
            <button className={`${t.muted} ${t.hover} p-1.5 rounded-lg hidden sm:flex`}>
              <HelpCircle className="w-4 h-4" />
            </button>
            <button
              onClick={() => setRightOpen(!rightOpen)}
              className={`${t.muted} ${t.hover} p-1.5 rounded-lg`}
            >
              <FolderOpen className="w-4 h-4" />
            </button>
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-blue-500 flex items-center justify-center text-white text-xs font-bold cursor-pointer">E</div>
          </div>
        </div>

        {/* Chat area */}
        <div className="flex-1 overflow-y-auto">
          {showWelcome ? (
            <div className="flex flex-col items-center justify-center min-h-full px-4 py-12">
              <h2 className={`text-3xl sm:text-4xl font-bold ${t.text} mb-3 text-center`} style={{ fontFamily: "'DM Sans', sans-serif" }}>
                Welcome to Value4VBrand
              </h2>
              <p className={`text-sm ${t.muted} text-center mb-10 max-w-sm`}>
                Get started by Script a task and Chat can do the rest. Not sure where to start?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
                {quickActions.map(({ icon: Icon, label, color, border }) => (
                  <button
                    key={label}
                    onClick={() => { setInput(label); }}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border ${t.border} ${t.card} ${t.hover} transition-all group shadow-sm`}
                  >
                    <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center shrink-0`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`text-sm font-medium ${t.text}`}>{label}</span>
                    <Plus className={`w-3.5 h-3.5 ${t.muted} ml-auto opacity-0 group-hover:opacity-100 transition-opacity`} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex gap-3 msg-appear ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                  <div className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs font-bold
                    ${m.role === "user" ? "bg-gradient-to-br from-violet-400 to-blue-500 text-white" : "bg-blue-600 text-white"}`}>
                    {m.role === "user" ? "E" : <Sparkles className="w-3.5 h-3.5" />}
                  </div>
                  <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm
                    ${m.role === "user" ? `${t.msgUser} rounded-tr-sm` : `${t.msgBot} border ${t.border} rounded-tl-sm`}`}>
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-3 msg-appear">
                  <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className={`px-4 py-3 rounded-2xl rounded-tl-sm border ${t.border} ${t.msgBot} flex gap-1 items-center`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 dot-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 dot-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 dot-bounce" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input bar */}
        <div className={`px-4 pb-4 pt-3 shrink-0 ${t.sidebar} border-t ${t.border}`}>
          <div className={`flex flex-col rounded-xl border ${t.border} ${t.card} shadow-sm overflow-hidden max-w-2xl mx-auto`}>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              placeholder="Ask Script anything..."
              className={`w-full resize-none px-4 pt-3 pb-2 text-sm bg-transparent ${t.text} placeholder:${t.muted} focus:outline-none`}
              style={{ minHeight: 44, maxHeight: 140 }}
            />
            <div className={`flex items-center gap-1 px-3 pb-2.5`}>
              <button className={`flex items-center gap-1.5 text-xs ${t.muted} ${t.hover} px-2 py-1 rounded-lg`}>
                <Paperclip className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Attach</span>
              </button>
              <button className={`flex items-center gap-1.5 text-xs ${t.muted} ${t.hover} px-2 py-1 rounded-lg`}>
                <Mic className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Voice Message</span>
              </button>
              <button className={`flex items-center gap-1.5 text-xs ${t.muted} ${t.hover} px-2 py-1 rounded-lg`}>
                <BookOpen className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Browse Prompts</span>
              </button>
              <span className={`ml-auto text-[11px] ${t.muted}`}>{input.length} / 3,000</span>
              <button
                onClick={() => send()}
                disabled={!input.trim() || loading}
                className={`ml-2 w-7 h-7 rounded-lg flex items-center justify-center transition-colors
                  ${input.trim() && !loading ? "bg-blue-600 hover:bg-blue-700 text-white" : `${t.pill} opacity-50`}`}
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <p className={`text-center text-[11px] ${t.muted} mt-2`}>
            Value4Brand may generate inaccurate information about people, places, or facts. Model: V4B AI v1.3
          </p>
        </div>
      </div>

      {/* Right Panel — Projects */}
      {rightOpen && (
        <div className={`hidden md:flex flex-col w-56 shrink-0 border-l ${t.border} ${t.right}`}>
          <div className={`flex items-center justify-between px-4 py-3 border-b ${t.border}`}>
            <span className={`text-xs font-semibold ${t.text}`}>Projects <span className={t.muted}>(7)</span></span>
            <button className={`${t.muted} ${t.hover} p-1 rounded`}><MoreHorizontal className="w-3.5 h-3.5" /></button>
          </div>
          <div className="px-3 py-2">
            <button className={`w-full flex items-center gap-2 px-3 py-2 text-xs ${t.muted} ${t.hover} rounded-lg border border-dashed ${t.border}`}>
              <Plus className="w-3.5 h-3.5" /> New Project
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-2 space-y-0.5">
            {recentProjects.map((p, i) => (
              <button key={i} className={`w-full text-left px-3 py-2.5 rounded-lg ${t.hover} group`}>
                <p className={`text-xs font-medium ${t.text} truncate`}>{p.title}</p>
                <p className={`text-[11px] ${t.muted} truncate mt-0.5`}>{p.desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}