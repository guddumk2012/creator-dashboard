import { useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis,
  Tooltip, ResponsiveContainer
} from "recharts";

// ── Data ──────────────────────────────────────────────────
const growthData = [
  { day: "Mon", instagram: 1200, youtube: 800,  twitter: 400  },
  { day: "Tue", instagram: 1800, youtube: 600,  twitter: 500  },
  { day: "Wed", instagram: 1400, youtube: 900,  twitter: 300  },
  { day: "Thu", instagram: 2200, youtube: 1100, twitter: 700  },
  { day: "Fri", instagram: 1900, youtube: 850,  twitter: 600  },
  { day: "Sat", instagram: 2800, youtube: 1300, twitter: 900  },
  { day: "Sun", instagram: 3200, youtube: 1500, twitter: 1100 },
];

const platforms = [
  { name: "📸 Instagram", followers: "142K",  pct: 57, color: "#ec4899" },
  { name: "🎥 YouTube",   followers: "68K",   pct: 27, color: "#ef4444" },
  { name: "🐦 Twitter/X", followers: "38.5K", pct: 16, color: "#3b82f6" },
];

const topPosts = [
  { thumb: "📸", title: "Morning routine that changed my life", platform: "Instagram Reel", likes: "18.2K", comments: "842",  shares: "3.1K" },
  { thumb: "🎥", title: "Full day of eating as a creator",      platform: "YouTube",        likes: "12.4K", comments: "620",  shares: "1.8K" },
  { thumb: "🐦", title: "Unpopular opinion: consistency > quality", platform: "Twitter/X", likes: "9.7K",  comments: "441",  shares: "2.2K" },
];

const goals = [
  { label: "Reach 250K followers",   current: "248.5K", target: "250K", pct: 99, color: "#ec4899" },
  { label: "Post 40 times",          current: "34",     target: "40",   pct: 85, color: "#3b82f6" },
  { label: "Hit 7% engagement",      current: "6.8%",   target: "7%",   pct: 97, color: "#ef4444" },
  { label: "Gain 10K new followers", current: "7.8K",   target: "10K",  pct: 78, color: "#22c55e" },
];

const upcoming = [
  { day: "24", month: "Dec", title: "Holiday gift guide",      platform: "📸 Instagram", time: "6:00 PM"  },
  { day: "25", month: "Dec", title: "Christmas vlog",          platform: "🎥 YouTube",   time: "12:00 PM" },
  { day: "26", month: "Dec", title: "2025 predictions thread", platform: "🐦 Twitter/X", time: "9:00 AM"  },
];

const stats = [
  { label: "Total Followers",  value: "248.5K", change: "↑ 3.2% this week",   positive: true,  icon: "👥" },
  { label: "Engagement Rate",  value: "6.8%",   change: "↑ 1.1% this week",   positive: true,  icon: "💬" },
  { label: "Posts This Month", value: "34",      change: "↓ 2 from last month", positive: false, icon: "📝" },
  { label: "Avg Likes / Post", value: "4,210",  change: "↑ 8.4% this week",   positive: true,  icon: "❤️" },
];

const connectedPlatforms = [
  { name: "📸 Instagram", status: "Live",    badge: "green"  },
  { name: "🎥 YouTube",   status: "Live",    badge: "green"  },
  { name: "🐦 Twitter/X", status: "Syncing", badge: "yellow" },
  { name: "🎵 TikTok",    status: "Connect", badge: "red"    },
];

const navItems = ["📊 Overview", "📈 Analytics", "🗓️ Calendar", "🔥 Top Posts", "🎯 Goals", "⚙️ Settings"];

const badgeColors = {
  green:  { background: "rgba(34,197,94,0.15)",  color: "#4ade80" },
  yellow: { background: "rgba(234,179,8,0.15)",  color: "#facc15" },
  red:    { background: "rgba(239,68,68,0.12)",  color: "#f87171" },
};

// ── Custom Tooltip for chart ───────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "#1e1e2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "10px 14px", fontSize: 12, color: "#fff" }}>
        <p style={{ marginBottom: 6, color: "rgba(255,255,255,0.5)" }}>{label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: p.color, marginBottom: 2 }}>
            {p.name}: {p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// ── App ───────────────────────────────────────────────────
export default function App() {
  const [activeNav, setActiveNav]   = useState("📊 Overview");
  const [showModal, setShowModal]   = useState(false);
  const [newPost, setNewPost]       = useState({ title: "", platform: "📸 Instagram", time: "" });
  const [scheduled, setScheduled]   = useState([...upcoming]);

  function handleSchedule() {
    if (!newPost.title) return;
    const date = newPost.time ? new Date(newPost.time) : null;
    setScheduled(prev => [{
      day:      date ? date.getDate().toString() : "—",
      month:    date ? date.toLocaleString("default", { month: "short" }) : "—",
      title:    newPost.title,
      platform: newPost.platform,
      time:     date ? date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "—",
    }, ...prev]);
    setNewPost({ title: "", platform: "📸 Instagram", time: "" });
    setShowModal(false);
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0d0d14", color: "#e2e2f0", fontFamily: "Inter, -apple-system, sans-serif" }}>

      {/* ── Sidebar ── */}
      <aside style={{ width: 230, background: "#111118", borderRight: "1px solid rgba(255,255,255,0.06)", padding: "28px 16px", display: "flex", flexDirection: "column", gap: 6, position: "sticky", top: 0, height: "100vh", overflowY: "auto" }}>

        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 32, padding: "0 8px" }}>
          <span>⚡</span><span>CreatorDesk</span>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {navItems.map(item => (
            <a key={item}
              onClick={() => setActiveNav(item)}
              style={{ display: "block", padding: "10px 14px", borderRadius: 10, fontSize: 13.5, fontWeight: 500, cursor: "pointer", textDecoration: "none", transition: "all 0.15s",
                color: activeNav === item ? "#fff" : "rgba(255,255,255,0.45)",
                background: activeNav === item ? "rgba(255,255,255,0.08)" : "transparent",
              }}>
              {item}
            </a>
          ))}
        </nav>

        <div style={{ marginTop: "auto", paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: 8 }}>
          <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.1em", color: "rgba(255,255,255,0.25)", textTransform: "uppercase", marginBottom: 4, padding: "0 4px" }}>Connected</p>
          {connectedPlatforms.map(p => (
            <div key={p.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px", borderRadius: 10, background: "rgba(255,255,255,0.03)", fontSize: 13, color: "rgba(255,255,255,0.6)" }}>
              <span>{p.name}</span>
              <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 99, ...badgeColors[p.badge] }}>{p.status}</span>
            </div>
          ))}
        </div>
      </aside>

      {/* ── Main ── */}
      <main style={{ flex: 1, padding: "32px 28px", overflowX: "auto", display: "flex", flexDirection: "column", gap: 22 }}>

        {/* Topbar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: "#fff", letterSpacing: -0.5 }}>Good evening, Hinal! 👋</h1>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", marginTop: 4 }}>Here's how your content is performing today</p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ padding: "9px 16px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "rgba(255,255,255,0.6)", fontSize: 13, cursor: "pointer" }}>📅 Last 30 days</button>
            <button onClick={() => setShowModal(true)} style={{ padding: "9px 18px", borderRadius: 10, border: "none", background: "#6366f1", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 16px rgba(99,102,241,0.35)" }}>+ New Post</button>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
          {stats.map(stat => (
            <div key={stat.label} style={{ background: "#16161f", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: 20, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>{stat.label}</span>
                <span style={{ fontSize: 18 }}>{stat.icon}</span>
              </div>
              <div style={{ fontSize: 28, fontWeight: 700, color: "#fff", letterSpacing: -1 }}>{stat.value}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: stat.positive ? "#4ade80" : "#f87171" }}>{stat.change}</div>
            </div>
          ))}
        </div>

        {/* Middle row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 14 }}>

          {/* Growth chart */}
          <div style={{ background: "#16161f", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ fontSize: 15, fontWeight: 600, color: "#fff" }}>Follower Growth</h2>
              <div style={{ display: "flex", gap: 14, fontSize: 12, color: "rgba(255,255,255,0.45)" }}>
                <span>🩷 Instagram</span>
                <span>❤️ YouTube</span>
                <span>💙 Twitter</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={growthData}>
                <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="instagram" stroke="#ec4899" fill="rgba(236,72,153,0.1)"  strokeWidth={2} />
                <Area type="monotone" dataKey="youtube"   stroke="#ef4444" fill="rgba(239,68,68,0.08)"  strokeWidth={2} />
                <Area type="monotone" dataKey="twitter"   stroke="#3b82f6" fill="rgba(59,130,246,0.08)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Platform breakdown */}
          <div style={{ background: "#16161f", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: 22 }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 20 }}>Platform Breakdown</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {platforms.map(p => (
                <div key={p.name}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "rgba(255,255,255,0.7)", fontWeight: 500, marginBottom: 8 }}>
                    <span>{p.name}</span><span>{p.followers}</span>
                  </div>
                  <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 99, overflow: "hidden" }}>
                    <div style={{ height: "100%", borderRadius: 99, background: p.color, width: `${p.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>

          {/* Top posts */}
          <div style={{ background: "#16161f", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: 22 }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 20 }}>🔥 Top Posts</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {topPosts.map(post => (
                <div key={post.title} style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, background: "rgba(255,255,255,0.03)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ fontSize: 22, width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.05)", borderRadius: 10, flexShrink: 0 }}>{post.thumb}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.85)", marginBottom: 3, lineHeight: 1.4 }}>{post.title}</p>
                    <p style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{post.platform}</p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 3, fontSize: 11, color: "rgba(255,255,255,0.4)", textAlign: "right" }}>
                    <span>❤️ {post.likes}</span>
                    <span>💬 {post.comments}</span>
                    <span>↗️ {post.shares}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Goals */}
          <div style={{ background: "#16161f", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: 22 }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 20 }}>🎯 Monthly Goals</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {goals.map(g => (
                <div key={g.label}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "rgba(255,255,255,0.65)", marginBottom: 8 }}>
                    <span>{g.label}</span>
                    <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 12 }}>{g.current} / {g.target}</span>
                  </div>
                  <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 99, overflow: "hidden" }}>
                    <div style={{ height: "100%", borderRadius: 99, background: g.color, width: `${g.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming posts */}
          <div style={{ background: "#16161f", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: 22 }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 20 }}>🗓️ Upcoming Posts</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {scheduled.map((u, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: 12, background: "rgba(255,255,255,0.03)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", background: "rgba(99,102,241,0.15)", borderRadius: 10, padding: "8px 12px", minWidth: 46 }}>
                    <span style={{ fontSize: 18, fontWeight: 700, color: "#818cf8", lineHeight: 1 }}>{u.day}</span>
                    <span style={{ fontSize: 10, color: "rgba(129,140,248,0.6)", textTransform: "uppercase" }}>{u.month}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.8)", marginBottom: 3 }}>{u.title}</p>
                    <p style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{u.platform}</p>
                  </div>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", whiteSpace: "nowrap" }}>{u.time}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* ── New Post Modal ── */}
      {showModal && (
        <div onClick={() => setShowModal(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)", zIndex: 100, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#16161f", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 24, padding: 32, width: 440, maxWidth: "90vw", display: "flex", flexDirection: "column", gap: 14 }}>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>✨ Schedule New Post</h2>
              <button onClick={() => setShowModal(false)} style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 8, padding: "4px 10px", color: "rgba(255,255,255,0.6)", cursor: "pointer", fontSize: 14 }}>✕</button>
            </div>

            <input value={newPost.title} onChange={e => setNewPost({ ...newPost, title: e.target.value })}
              placeholder="Post title or caption..."
              style={{ padding: "12px 16px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.04)", color: "#fff", fontSize: 14, outline: "none", fontFamily: "inherit" }} />

            <select value={newPost.platform} onChange={e => setNewPost({ ...newPost, platform: e.target.value })}
              style={{ padding: "12px 16px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.04)", color: "#fff", fontSize: 14, outline: "none", fontFamily: "inherit" }}>
              <option>📸 Instagram</option>
              <option>🎥 YouTube</option>
              <option>🐦 Twitter/X</option>
              <option>🎵 TikTok</option>
            </select>

            <input type="datetime-local" value={newPost.time} onChange={e => setNewPost({ ...newPost, time: e.target.value })}
              style={{ padding: "12px 16px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.04)", color: "#fff", fontSize: 14, outline: "none", fontFamily: "inherit" }} />

            <button onClick={handleSchedule}
              style={{ padding: 14, borderRadius: 12, border: "none", background: "#6366f1", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 4px 16px rgba(99,102,241,0.35)" }}>
              Schedule Post 🚀
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
