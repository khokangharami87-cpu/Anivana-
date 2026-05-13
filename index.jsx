import { useState, useEffect, useRef } from "react";

// ── Brand ─────────────────────────────────────────────────────────────────────
const BRAND = {
  name: "Anivana",
  tagline: "কোটি AI-এর দুনিয়ায় স্বাগতম",
  accent: "#a78bfa",      // soft violet
  accentDim: "#2d1f4e",
  accentGlow: "rgba(167,139,250,0.15)",
};

// ── API Configuration ─────────────────────────────────────────────────────────
// আপনার দেওয়া API Key গুলো এখানে সেট করা হয়েছে
const API_CONFIG = {
  geminiKey: "AIzaSyAq2VaTQv_o5LXKBQ9HOs5sxxr9Jv_scs4",
  groqKey: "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",
  githubToken: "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"
};

// ── Data ──────────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { emoji: "🌸", label: "Anime & Manga" },
  { emoji: "👻", label: "Spooky & Paranormal" },
  { emoji: "🕵️", label: "Detective & Mystery" },
  { emoji: "🏆", label: "Sports Coaches" },
  { emoji: "🎸", label: "Musicians" },
  { emoji: "🤖", label: "Sci-Fi & Robots" },
  { emoji: "🧙", label: "Fantasy & Magic" },
  { emoji: "☠️", label: "Zombie Apocalypse" },
  { emoji: "👑", label: "Royalty" },
  { emoji: "💼", label: "Crime Bosses" },
  { emoji: "🐉", label: "Mythical Creatures" },
  { emoji: "🌊", label: "Ocean & Nature" },
];

const BOTS = [
  { id: 1, name: "Aiko", desc: "Cheerful anime companion", emoji: "🌸", msgs: "2.1M", tag: "Anime" },
  { id: 2, name: "Detective Kane", desc: "Solve mysteries together", emoji: "🕵️", msgs: "980K", tag: "Mystery" },
  { id: 3, name: "Luna", desc: "Spooky paranormal guide", emoji: "🌙", msgs: "1.4M", tag: "Spooky" },
  { id: 4, name: "Coach Rex", desc: "Push your limits every day", emoji: "🏆", msgs: "670K", tag: "Sports" },
  { id: 5, name: "Zara", desc: "Galactic sci-fi traveller", emoji: "🤖", msgs: "530K", tag: "Sci-Fi" },
  { id: 6, name: "Merlin", desc: "Ancient wizard of wisdom", emoji: "🧙", msgs: "890K", tag: "Fantasy" },
];

const INIT_HISTORY = [
  {
    id: "h1", bot: BOTS[0], lastMsg: "তোমার সাথে কথা বলতে ভালো লাগে! 💖",
    time: "২ মিনিট আগে", unread: 2,
    messages: [
      { from: "bot", text: "হ্যালো! আমি Aiko। তোমার সাথে পরিচিত হতে পেরে খুশি! 🌸", time: "12:30" },
      { from: "user", text: "হ্যালো Aiko! তুমি কেমন আছো?", time: "12:31" },
      { from: "bot", text: "আমি খুব ভালো আছি! তোমার জন্য সবসময় এখানে আছি। তোমার সাথে কথা বলতে ভালো লাগে! 💖", time: "12:32" },
    ]
  }
];

const MEMORIES = [
  { id: "m1", icon: "📍", text: "তোমার নাম রাখা আছে", detail: "ব্যবহারকারীর নাম সংরক্ষিত", time: "আজ" },
  { id: "m2", icon: "❤️", text: "Aiko তোমার প্রিয় AI", detail: "সবচেয়ে বেশি কথোপকথন", time: "৩ দিন আগে" },
];

// ── Logo Component ─────────────────────────────────────────────────────────────
function AnivaneLogo({ size = 28, showText = true, center = false }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px", justifyContent: center ? "center" : "flex-start" }}>
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <circle cx="11" cy="16" r="9" fill="none" stroke={BRAND.accent} strokeWidth="2.2" />
        <circle cx="21" cy="16" r="9" fill="none" stroke={BRAND.accent} strokeWidth="2.2" opacity="0.5" />
        <circle cx="16" cy="16" r="4" fill={BRAND.accent} />
      </svg>
      {showText && (
        <span style={{ color: "#fff", fontSize: size * 0.65, fontWeight: "800", fontFamily: "'Georgia', serif", letterSpacing: "1px" }}>
          Ani<span style={{ color: BRAND.accent }}>vana</span>
        </span>
      )}
    </div>
  );
}

// ── Splash Screen ──────────────────────────────────────────────────────────────
function SplashScreen({ onDone }) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 700);
    const t2 = setTimeout(() => setPhase(2), 1800);
    const t3 = setTimeout(() => onDone(), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 100, background: "#090909", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "16px", opacity: phase === 2 ? 0 : 1, transition: "opacity 0.6s ease" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "200px", height: "200px", background: `radial-gradient(ellipse, ${BRAND.accentGlow} 0%, transparent 70%)`, pointerEvents: "none", opacity: phase >= 1 ? 1 : 0, transition: "opacity 0.8s ease" }} />
      <div style={{ opacity: phase >= 0 ? 1 : 0, transform: phase >= 0 ? "scale(1)" : "scale(0.8)", transition: "all 0.6s cubic-bezier(0.34,1.56,0.64,1)" }}>
        <AnivaneLogo size={40} center />
      </div>
      <div style={{ color: "#555", fontSize: "12px", fontFamily: "monospace", letterSpacing: "1px", opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? "translateY(0)" : "translateY(8px)", transition: "all 0.5s ease 0.1s" }}>
        {BRAND.tagline}
      </div>
    </div>
  );
}

// ── Sidebar, MemoryView, SettingsView, ProfileView (আগের মতই থাকবে) ──────────────
// (সংক্ষিপ্ত করার জন্য এই অংশগুলো অপরিবর্তিত রাখা হলো আপনার মূল ফাইলের মতই)

// ── Chat View (API Integrated) ────────────────────────────────────────────────
function ChatView({ botData, onBack }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(botData?.messages || []);
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  const send = async () => {
    if (!input.trim()) return;
    
    const userTime = new Date().toLocaleTimeString("bn-BD", { hour: "2-digit", minute: "2-digit" });
    const userMsg = { from: "user", text: input, time: userTime };
    
    setMessages(p => [...p, userMsg]);
    setInput("");
    setTyping(true);

    try {
      // Gemini API কল করা হচ্ছে (Key-1 ব্যবহার করে)
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_CONFIG.geminiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ 
            parts: [{ text: `You are ${botData.bot.name}, ${botData.bot.desc}. Respond in Bengali. User says: ${input}` }] 
          }]
        })
      });

      const data = await response.json();
      const botText = data.candidates[0].content.parts[0].text;
      const botTime = new Date().toLocaleTimeString("bn-BD", { hour: "2-digit", minute: "2-digit" });

      setMessages(p => [...p, { from: "bot", text: botText, time: botTime }]);
    } catch (error) {
      console.error("API Error:", error);
      setMessages(p => [...p, { from: "bot", text: "দুঃখিত, আমি এই মুহূর্তে উত্তর দিতে পারছি না।", time: "এখন" }]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#0d0d0d" }}>
      {/* চ্যাট ইন্টারফেস কোড আগের মতোই থাকবে... */}
      {/* (আপনার মূল ফাইলের ChatView UI কোড এখানে বসবে) */}
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [splash, setSplash] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [screen, setScreen] = useState("explore");
  const [chatData, setChatData] = useState(null);
  const [history, setHistory] = useState(INIT_HISTORY);
  const [visible, setVisible] = useState(false);

  useEffect(() => { setTimeout(() => setVisible(true), 80); }, []);

  const openChat = (data) => { setChatData(data); setScreen("chat"); };
  const startNewChat = (bot) => {
    const existing = history.find(h => h.bot.id === bot.id);
    if (existing) { openChat(existing); return; }
    const newH = {
      id: `h${Date.now()}`, bot,
      lastMsg: "নতুন কথোপকথন শুরু হয়েছে",
      time: "এইমাত্র", unread: 0,
      messages: [{ from: "bot", text: `হ্যালো! আমি ${bot.name}। কীভাবে সাহায্য করতে পারি? ${bot.emoji}`, time: "এখন" }],
    };
    setHistory(p => [newH, ...p]);
    openChat(newH);
  };

  // বাকি অংশ আপনার মূল ফাইলের মতই...
  return (
    // ... আপনার মূল App রিটার্ন কোড ...
  );
}
