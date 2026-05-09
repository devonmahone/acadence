import { useState, useEffect, useRef } from "react";

const colors = {
  bg: "#0A0A0F",
  surface: "#13131A",
  card: "#1C1C28",
  cardHover: "#222230",
  accent: "#6C63FF",
  accentSoft: "#6C63FF22",
  accentGlow: "#6C63FF44",
  green: "#22C55E",
  greenSoft: "#22C55E22",
  red: "#EF4444",
  redSoft: "#EF444422",
  yellow: "#F59E0B",
  yellowSoft: "#F59E0B22",
  blue: "#3B82F6",
  blueSoft: "#3B82F622",
  pink: "#EC4899",
  pinkSoft: "#EC489922",
  text: "#F0F0FF",
  textMuted: "#7878A0",
  textDim: "#4A4A6A",
  border: "#2A2A3A",
};

const tabs = [
  { id: "today", label: "Today", icon: "⚡" },
  { id: "classes", label: "Classes", icon: "📘" },
  { id: "gpa", label: "GPA", icon: "📊" },
  { id: "career", label: "Career", icon: "💼" },
  { id: "money", label: "Money", icon: "💰" },
  { id: "ai", label: "AI Coach", icon: "🧠" },
];

const assignments = [
  { id: 1, title: "Stats Problem Set 4", course: "STAT 301", due: "Today 11:59 PM", impact: "-8%", urgency: "critical", done: false },
  { id: 2, title: "Marketing Case Analysis", course: "BUS 220", due: "Tomorrow 9:00 AM", impact: "-12%", urgency: "high", done: false },
  { id: 3, title: "Physics Lab Report", course: "PHYS 101", due: "Thu 11:59 PM", impact: "-6%", urgency: "medium", done: true },
  { id: 4, title: "English Reading Response", course: "ENG 150", due: "Fri 5:00 PM", impact: "-4%", urgency: "low", done: false },
  { id: 5, title: "Econ Problem Set 3", course: "ECON 202", due: "Fri 11:59 PM", impact: "-10%", urgency: "low", done: false },
];

const courses = [
  { id: 1, name: "Statistics", code: "STAT 301", grade: 87, letterGrade: "B+", credits: 3, color: colors.accent, professor: "Dr. Chen", nextExam: "May 20" },
  { id: 2, name: "Marketing", code: "BUS 220", grade: 92, letterGrade: "A-", credits: 3, color: colors.green, professor: "Prof. Williams", nextExam: "May 22" },
  { id: 3, name: "Physics", code: "PHYS 101", grade: 74, letterGrade: "C", credits: 4, color: colors.red, professor: "Dr. Patel", nextExam: "May 18" },
  { id: 4, name: "English Comp", code: "ENG 150", grade: 95, letterGrade: "A", credits: 3, color: colors.blue, professor: "Prof. Marsh", nextExam: "May 25" },
  { id: 5, name: "Economics", code: "ECON 202", grade: 81, letterGrade: "B-", credits: 3, color: colors.yellow, professor: "Dr. Santos", nextExam: "May 21" },
];

const moneyAlerts = [
  { id: 1, title: "FAFSA Renewal", subtitle: "Due in 18 days", amount: null, urgency: "high", icon: "🎓" },
  { id: 2, title: "Tuition Payment", subtitle: "Due Jun 1 · Late fee risk: $85", amount: "$2,340", urgency: "critical", icon: "🏫" },
  { id: 3, title: "Tech Scholarship", subtitle: "Matches your GPA + major", amount: "+$500", urgency: "opportunity", icon: "✨" },
  { id: 4, title: "Refund Available", subtitle: "Processed 3 days ago", amount: "+$180", urgency: "good", icon: "💸" },
];

const careerItems = [
  { id: 1, title: "Google STEP Internship", deadline: "Closes in 3 days", match: 94, status: "apply" },
  { id: 2, title: "Campus Career Fair", deadline: "May 14 · 10am–4pm", match: null, status: "event" },
  { id: 3, title: "Meta University Program", deadline: "Closes in 12 days", match: 87, status: "apply" },
  { id: 4, title: "Resume Workshop", deadline: "May 16 · 2pm", match: null, status: "event" },
];

const aiMessages = [
  { role: "assistant", text: "Hey Devon 👋 Based on your week, here's what I see:\n\nYou have a Stats problem set due **tonight** worth 8% of your grade, and your Physics grade is at risk (C). Want me to help you prioritize?" },
];

const urgencyConfig = {
  critical: { color: colors.red, bg: colors.redSoft, label: "Critical" },
  high: { color: colors.yellow, bg: colors.yellowSoft, label: "High" },
  medium: { color: colors.accent, bg: colors.accentSoft, label: "Medium" },
  low: { color: colors.textMuted, bg: "#2A2A3A", label: "Low" },
  good: { color: colors.green, bg: colors.greenSoft, label: "" },
  opportunity: { color: colors.accent, bg: colors.accentSoft, label: "" },
};

function StatusPill({ urgency }) {
  const cfg = urgencyConfig[urgency] || urgencyConfig.low;
  if (!cfg.label) return null;
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, letterSpacing: "0.08em",
      padding: "2px 8px", borderRadius: 99,
      color: cfg.color, background: cfg.bg,
      textTransform: "uppercase",
    }}>{cfg.label}</span>
  );
}

function AssignmentCard({ item, onToggle }) {
  const cfg = urgencyConfig[item.urgency];
  return (
    <div onClick={() => onToggle(item.id)} style={{
      display: "flex", alignItems: "flex-start", gap: 12,
      padding: "14px 16px", borderRadius: 16,
      background: colors.card, border: `1px solid ${colors.border}`,
      cursor: "pointer", opacity: item.done ? 0.45 : 1,
      transition: "all 0.2s", marginBottom: 8,
    }}>
      <div style={{
        width: 22, height: 22, borderRadius: 8, flexShrink: 0, marginTop: 1,
        border: `2px solid ${item.done ? colors.green : cfg.color}`,
        background: item.done ? colors.green : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.2s",
      }}>
        {item.done && <span style={{ color: "#fff", fontSize: 12 }}>✓</span>}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{ fontWeight: 600, fontSize: 15, color: colors.text, textDecoration: item.done ? "line-through" : "none" }}>
            {item.title}
          </span>
          <StatusPill urgency={item.urgency} />
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 4 }}>
          <span style={{ fontSize: 12, color: colors.textMuted }}>{item.course}</span>
          <span style={{ fontSize: 12, color: colors.textMuted }}>⏱ {item.due}</span>
          <span style={{ fontSize: 12, color: cfg.color, fontWeight: 600 }}>Miss → {item.impact}</span>
        </div>
      </div>
    </div>
  );
}

function GradeBar({ grade, color }) {
  return (
    <div style={{ background: colors.border, borderRadius: 99, height: 6, overflow: "hidden", flex: 1 }}>
      <div style={{
        height: "100%", width: `${grade}%`, borderRadius: 99,
        background: color, transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)",
      }} />
    </div>
  );
}

function TodayTab({ items, onToggle }) {
  const pending = items.filter(i => !i.done);
  const done = items.filter(i => i.done);
  const critical = pending.filter(i => i.urgency === "critical" || i.urgency === "high");

  return (
    <div>
      {/* Alert Banner */}
      {critical.length > 0 && (
        <div style={{
          background: `linear-gradient(135deg, ${colors.redSoft}, ${colors.yellowSoft})`,
          border: `1px solid ${colors.red}44`, borderRadius: 16,
          padding: "14px 16px", marginBottom: 20,
          display: "flex", alignItems: "center", gap: 12,
        }}>
          <span style={{ fontSize: 24 }}>⚠️</span>
          <div>
            <div style={{ fontWeight: 700, color: colors.text, fontSize: 14 }}>
              {critical.length} high-priority {critical.length === 1 ? "task" : "tasks"} need attention
            </div>
            <div style={{ fontSize: 12, color: colors.textMuted, marginTop: 2 }}>
              You're overloaded this week — start with Stats tonight
            </div>
          </div>
        </div>
      )}

      {/* Workload */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        {[
          { label: "Due Today", val: items.filter(i=>i.due.includes("Today")).length, color: colors.red },
          { label: "This Week", val: pending.length, color: colors.yellow },
          { label: "Completed", val: done.length, color: colors.green },
        ].map(s => (
          <div key={s.label} style={{
            flex: 1, background: colors.card, border: `1px solid ${colors.border}`,
            borderRadius: 14, padding: "12px 10px", textAlign: "center",
          }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: s.color }}>{s.val}</div>
            <div style={{ fontSize: 11, color: colors.textMuted, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 12, fontWeight: 700, color: colors.textMuted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>
        Assignments
      </div>
      {items.map(item => <AssignmentCard key={item.id} item={item} onToggle={onToggle} />)}
    </div>
  );
}

function ClassesTab() {
  const currentGPA = 3.24;
  return (
    <div>
      {/* GPA Summary */}
      <div style={{
        background: `linear-gradient(135deg, ${colors.accentSoft}, ${colors.blueSoft})`,
        border: `1px solid ${colors.accent}44`, borderRadius: 20,
        padding: 20, marginBottom: 20, textAlign: "center",
      }}>
        <div style={{ fontSize: 13, color: colors.textMuted, letterSpacing: "0.08em", textTransform: "uppercase" }}>Current GPA</div>
        <div style={{ fontSize: 52, fontWeight: 900, color: colors.accent, lineHeight: 1.1, letterSpacing: "-0.03em" }}>
          {currentGPA}
        </div>
        <div style={{ fontSize: 13, color: colors.textMuted }}>16 credits · Spring 2026</div>
      </div>

      <div style={{ fontSize: 12, fontWeight: 700, color: colors.textMuted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>
        Courses
      </div>
      {courses.map(c => (
        <div key={c.id} style={{
          background: colors.card, border: `1px solid ${colors.border}`,
          borderRadius: 16, padding: "16px", marginBottom: 8,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: colors.text }}>{c.name}</div>
              <div style={{ fontSize: 12, color: colors.textMuted, marginTop: 2 }}>{c.code} · {c.professor}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: c.color }}>{c.letterGrade}</div>
              <div style={{ fontSize: 12, color: colors.textMuted }}>{c.grade}%</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12 }}>
            <GradeBar grade={c.grade} color={c.color} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
            <span style={{ fontSize: 11, color: colors.textMuted }}>{c.credits} credits</span>
            <span style={{ fontSize: 11, color: colors.textMuted }}>Next exam: {c.nextExam}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function GPATab() {
  const [examScore, setExamScore] = useState(80);
  const [skipAssignment, setSkipAssignment] = useState(false);

  const baseGPA = 3.24;
  const simGPA = (baseGPA + (examScore - 75) * 0.008 - (skipAssignment ? 0.12 : 0)).toFixed(2);
  const deansList = simGPA >= 3.5;

  return (
    <div>
      <div style={{
        background: colors.card, border: `1px solid ${colors.border}`,
        borderRadius: 20, padding: 20, marginBottom: 16,
        display: "flex", gap: 16,
      }}>
        {[
          { label: "Current GPA", val: "3.24", sub: "Spring 2026" },
          { label: "Simulated GPA", val: simGPA, sub: deansList ? "🏆 Dean's List!" : "Keep pushing" },
        ].map((s, i) => (
          <div key={i} style={{ flex: 1, textAlign: "center" }}>
            <div style={{ fontSize: 11, color: colors.textMuted, letterSpacing: "0.08em", textTransform: "uppercase" }}>{s.label}</div>
            <div style={{ fontSize: 38, fontWeight: 900, color: i === 1 ? (deansList ? colors.green : colors.accent) : colors.text, letterSpacing: "-0.03em" }}>
              {s.val}
            </div>
            <div style={{ fontSize: 11, color: i === 1 && deansList ? colors.green : colors.textMuted }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={{
        background: colors.card, border: `1px solid ${colors.border}`,
        borderRadius: 20, padding: 20, marginBottom: 16,
      }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: colors.text, marginBottom: 16 }}>GPA Simulator</div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: colors.textMuted }}>Physics Exam 2 Score</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: colors.accent }}>{examScore}%</span>
          </div>
          <input
            type="range" min={40} max={100} value={examScore}
            onChange={e => setExamScore(Number(e.target.value))}
            style={{ width: "100%", accentColor: colors.accent, cursor: "pointer" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 11, color: colors.textDim }}>40%</span>
            <span style={{ fontSize: 11, color: colors.textDim }}>100%</span>
          </div>
        </div>

        <div
          onClick={() => setSkipAssignment(!skipAssignment)}
          style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "12px 14px", borderRadius: 12,
            background: skipAssignment ? colors.redSoft : colors.surface,
            border: `1px solid ${skipAssignment ? colors.red + "44" : colors.border}`,
            cursor: "pointer", transition: "all 0.2s",
          }}
        >
          <span style={{ fontSize: 13, color: colors.text }}>Skip Stats Assignment 4</span>
          <div style={{
            width: 40, height: 22, borderRadius: 99,
            background: skipAssignment ? colors.red : colors.border,
            position: "relative", transition: "background 0.2s",
          }}>
            <div style={{
              position: "absolute", top: 3, left: skipAssignment ? 21 : 3,
              width: 16, height: 16, borderRadius: "50%",
              background: "#fff", transition: "left 0.2s",
            }} />
          </div>
        </div>

        {skipAssignment && (
          <div style={{ marginTop: 10, padding: "10px 12px", borderRadius: 10, background: colors.redSoft, fontSize: 12, color: colors.red }}>
            ⚠️ Skipping will drop your Stats grade by ~8% — risk of C in the course.
          </div>
        )}
      </div>

      {/* Safe Zone */}
      <div style={{
        background: colors.card, border: `1px solid ${colors.border}`,
        borderRadius: 20, padding: 20,
      }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: colors.text, marginBottom: 14 }}>GPA Safe Zones</div>
        {[
          { label: "Dean's List", min: 3.5, color: colors.green },
          { label: "Scholarship Hold", min: 3.0, color: colors.yellow },
          { label: "Academic Warning", min: 2.0, color: colors.red },
        ].map(z => (
          <div key={z.label} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: z.color, flexShrink: 0 }} />
            <span style={{ fontSize: 13, color: colors.textMuted, flex: 1 }}>{z.label}</span>
            <span style={{ fontSize: 13, color: z.color, fontWeight: 700 }}>{z.min}+</span>
          </div>
        ))}
        <div style={{ height: 1, background: colors.border, margin: "12px 0" }} />
        <div style={{ fontSize: 12, color: colors.textMuted }}>
          Your current GPA: <span style={{ color: colors.accent, fontWeight: 700 }}>3.24</span> — you're{" "}
          <span style={{ color: colors.accent, fontWeight: 700 }}>0.26 pts</span> from Dean's List.
        </div>
      </div>
    </div>
  );
}

function CareerTab() {
  return (
    <div>
      <div style={{
        background: `linear-gradient(135deg, ${colors.blueSoft}, ${colors.pinkSoft})`,
        border: `1px solid ${colors.blue}44`, borderRadius: 20,
        padding: 20, marginBottom: 20,
      }}>
        <div style={{ fontSize: 12, color: colors.textMuted, textTransform: "uppercase", letterSpacing: "0.08em" }}>AI Insight</div>
        <div style={{ fontSize: 14, color: colors.text, marginTop: 6, lineHeight: 1.5 }}>
          Based on your GPA (3.24) and CS major, you should apply to <strong style={{ color: colors.accent }}>3 internships this week</strong>. Google STEP closes in 3 days — don't miss it.
        </div>
      </div>

      <div style={{ fontSize: 12, fontWeight: 700, color: colors.textMuted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>
        Opportunities
      </div>
      {careerItems.map(item => (
        <div key={item.id} style={{
          background: colors.card, border: `1px solid ${colors.border}`,
          borderRadius: 16, padding: "16px", marginBottom: 8,
          display: "flex", alignItems: "center", gap: 12,
        }}>
          <div style={{ fontSize: 24 }}>{item.status === "apply" ? "💼" : "📅"}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: colors.text }}>{item.title}</div>
            <div style={{ fontSize: 12, color: colors.textMuted, marginTop: 2 }}>{item.deadline}</div>
          </div>
          {item.match && (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: colors.green }}>{item.match}%</div>
              <div style={{ fontSize: 10, color: colors.textMuted }}>match</div>
            </div>
          )}
          {item.status === "apply" && (
            <button style={{
              background: colors.accent, color: "#fff",
              border: "none", borderRadius: 10, padding: "8px 14px",
              fontSize: 12, fontWeight: 700, cursor: "pointer",
            }}>Apply</button>
          )}
        </div>
      ))}
    </div>
  );
}

function MoneyTab() {
  return (
    <div>
      <div style={{
        display: "flex", gap: 10, marginBottom: 20,
      }}>
        {[
          { label: "Aid Balance", val: "$4,200", color: colors.green },
          { label: "Owed", val: "$2,340", color: colors.red },
        ].map(s => (
          <div key={s.label} style={{
            flex: 1, background: colors.card, border: `1px solid ${colors.border}`,
            borderRadius: 16, padding: 16, textAlign: "center",
          }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: s.color }}>{s.val}</div>
            <div style={{ fontSize: 11, color: colors.textMuted, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 12, fontWeight: 700, color: colors.textMuted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>
        Alerts & Deadlines
      </div>
      {moneyAlerts.map(item => {
        const cfg = urgencyConfig[item.urgency] || urgencyConfig.low;
        return (
          <div key={item.id} style={{
            background: colors.card, border: `1px solid ${item.urgency === "critical" ? colors.red + "44" : colors.border}`,
            borderRadius: 16, padding: "16px", marginBottom: 8,
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <div style={{ fontSize: 24 }}>{item.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: colors.text }}>{item.title}</div>
              <div style={{ fontSize: 12, color: colors.textMuted, marginTop: 2 }}>{item.subtitle}</div>
            </div>
            {item.amount && (
              <div style={{
                fontSize: 15, fontWeight: 800,
                color: item.amount.startsWith("+") ? colors.green : colors.red,
              }}>{item.amount}</div>
            )}
            {(item.urgency === "critical" || item.urgency === "high") && (
              <StatusPill urgency={item.urgency} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function AITab() {
  const [messages, setMessages] = useState(aiMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  const suggestions = [
    "What's my easiest A?",
    "Can I still get Dean's List?",
    "What if I skip Stats tonight?",
    "Am I on track this semester?",
  ];

  async function sendMessage(text) {
    const msg = text || input.trim();
    if (!msg) return;
    setInput("");
    const newMessages = [...messages, { role: "user", text: msg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const context = `You are Acadence AI Coach, a smart academic advisor for a college student named Devon.
Devon's data:
- Current GPA: 3.24 (needs 3.5 for Dean's List)
- Courses: Statistics (B+, 87%), Marketing (A-, 92%), Physics (C, 74%), English (A, 95%), Economics (B-, 81%)
- Urgent: Stats Problem Set 4 due TODAY (worth 8% of grade), Physics grade at risk
- Works full-time while attending college full-time
- 3 days until Google STEP internship closes (94% match)
- Tuition due Jun 1

Be concise, direct, and practical. Use emojis sparingly. Give actionable advice. Keep responses under 120 words.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: context,
          messages: newMessages.map(m => ({ role: m.role, content: m.text })),
        }),
      });
      const data = await response.json();
      const reply = data.content?.map(b => b.text || "").join("") || "Sorry, I couldn't process that.";
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", text: "I'm having trouble connecting right now. Try again in a moment." }]);
    }
    setLoading(false);
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", paddingBottom: 12 }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start",
            marginBottom: 12,
          }}>
            {m.role === "assistant" && (
              <div style={{
                width: 32, height: 32, borderRadius: 10, flexShrink: 0, marginRight: 8,
                background: colors.accentSoft, border: `1px solid ${colors.accent}44`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16,
              }}>🧠</div>
            )}
            <div style={{
              maxWidth: "78%", padding: "12px 14px", borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
              background: m.role === "user" ? colors.accent : colors.card,
              border: `1px solid ${m.role === "user" ? "transparent" : colors.border}`,
              fontSize: 14, color: colors.text, lineHeight: 1.5,
              whiteSpace: "pre-wrap",
            }}>
              {m.text.replace(/\*\*(.*?)\*\*/g, "$1")}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", gap: 8, alignItems: "center", paddingLeft: 40 }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{
                width: 8, height: 8, borderRadius: "50%", background: colors.accent,
                animation: "bounce 1s ease-in-out infinite",
                animationDelay: `${i * 0.15}s`,
              }} />
            ))}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 2 && (
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
          {suggestions.map(s => (
            <button key={s} onClick={() => sendMessage(s)} style={{
              background: colors.card, border: `1px solid ${colors.border}`,
              borderRadius: 99, padding: "7px 12px",
              fontSize: 12, color: colors.textMuted, cursor: "pointer",
              transition: "all 0.2s",
            }}>{s}</button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          placeholder="Ask your AI coach..."
          style={{
            flex: 1, background: colors.card, border: `1px solid ${colors.border}`,
            borderRadius: 14, padding: "12px 16px", color: colors.text,
            fontSize: 14, outline: "none",
          }}
        />
        <button onClick={() => sendMessage()} disabled={!input.trim() || loading} style={{
          width: 44, height: 44, borderRadius: 14,
          background: input.trim() ? colors.accent : colors.card,
          border: `1px solid ${input.trim() ? "transparent" : colors.border}`,
          color: "#fff", fontSize: 18, cursor: "pointer", flexShrink: 0,
          transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center",
        }}>↑</button>
      </div>
    </div>
  );
}

export default function Acadence() {
  const [activeTab, setActiveTab] = useState("today");
  const [items, setItems] = useState(assignments);

  function toggleItem(id) {
    setItems(prev => prev.map(i => i.id === id ? { ...i, done: !i.done } : i));
  }

  const tabContent = {
    today: <TodayTab items={items} onToggle={toggleItem} />,
    classes: <ClassesTab />,
    gpa: <GPATab />,
    career: <CareerTab />,
    money: <MoneyTab />,
    ai: <AITab />,
  };

  return (
    <div style={{
      background: colors.bg, minHeight: "100vh",
      display: "flex", justifyContent: "center", alignItems: "flex-start",
      padding: "20px 16px",
      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
    }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input[type=range] { height: 6px; border-radius: 99px; }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 0.4; }
          50% { transform: translateY(-6px); opacity: 1; }
        }
        ::-webkit-scrollbar { width: 0; }
      `}</style>

      {/* iPhone Frame */}
      <div style={{
        width: 390, background: colors.bg,
        borderRadius: 50, overflow: "hidden",
        border: `2px solid ${colors.border}`,
        boxShadow: `0 40px 120px #000a, 0 0 0 1px ${colors.border}`,
        display: "flex", flexDirection: "column",
        height: 844, position: "relative",
      }}>
        {/* Status Bar */}
        <div style={{
          height: 44, background: colors.bg,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 28px", flexShrink: 0,
        }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: colors.text }}>9:41</span>
          <div style={{
            width: 120, height: 28, background: "#111", borderRadius: 99,
            position: "absolute", left: "50%", transform: "translateX(-50%)",
          }} />
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            <span style={{ fontSize: 13, color: colors.text }}>●●●</span>
          </div>
        </div>

        {/* Header */}
        <div style={{
          padding: "8px 24px 14px",
          flexShrink: 0,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 13, color: colors.textMuted }}>Good evening, Devon 👋</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: colors.text, letterSpacing: "-0.03em" }}>
                Acad<span style={{ color: colors.accent }}>ence</span>
              </div>
            </div>
            <div style={{
              width: 42, height: 42, borderRadius: 14,
              background: `linear-gradient(135deg, ${colors.accent}, ${colors.pink})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20,
            }}>D</div>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <div style={{
            flex: 1, overflowY: "auto",
            padding: activeTab === "ai" ? "0 20px 12px" : "0 20px 12px",
            display: "flex", flexDirection: "column",
          }}>
            {tabContent[activeTab]}
          </div>
        </div>

        {/* Tab Bar */}
        <div style={{
          background: colors.surface,
          borderTop: `1px solid ${colors.border}`,
          padding: "10px 0 24px",
          display: "flex", flexShrink: 0,
        }}>
          {tabs.map(tab => {
            const active = activeTab === tab.id;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                flex: 1, background: "none", border: "none",
                display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
                cursor: "pointer", padding: "4px 0",
                transition: "all 0.2s",
              }}>
                <div style={{
                  fontSize: 20,
                  filter: active ? "none" : "grayscale(1) opacity(0.5)",
                  transform: active ? "scale(1.1)" : "scale(1)",
                  transition: "all 0.2s",
                }}>{tab.icon}</div>
                <div style={{
                  fontSize: 9, fontWeight: active ? 700 : 400,
                  color: active ? colors.accent : colors.textDim,
                  letterSpacing: "0.02em",
                }}>{tab.label}</div>
                {active && (
                  <div style={{ width: 4, height: 4, borderRadius: "50%", background: colors.accent }} />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
