import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════
//  BRAND COLORS
// ═══════════════════════════════════════════
const C = {
  brown: "#6D2F22",
  brownDark: "#4a1f14",
  brownLight: "#8B3E2E",
  orange: "#FFA600",
  orangeLight: "#FFB733",
  green: "#81CC31",
  greenDark: "#68A827",
  cream: "#FDF8F2",
  creamDark: "#F5EDE0",
  white: "#FFFFFF",
  text: "#2A1810",
  textMuted: "#8A6A5E",
  border: "#E8D8C8",
};

// ═══════════════════════════════════════════
//  MOCK DATABASE (localStorage)
// ═══════════════════════════════════════════
const DB = {
  get: (key, def) => {
    try { return JSON.parse(localStorage.getItem("hb_" + key)) ?? def; }
    catch { return def; }
  },
  set: (key, val) => localStorage.setItem("hb_" + key, JSON.stringify(val)),
};

const SEED_CONTRIBUTORS = [
  { id: 1, name: "أحمد محمد عبدالله", phone: "0912345678", joined: "2025-01", months: 17, status: "نشط", avatar: "أ" },
  { id: 2, name: "فاطمة الزهراء", phone: "0923456789", joined: "2025-03", months: 15, status: "نشط", avatar: "ف" },
  { id: 3, name: "خالد إبراهيم", phone: "0934567890", joined: "2025-06", months: 12, status: "نشط", avatar: "خ" },
  { id: 4, name: "سارة عمر", phone: "0945678901", joined: "2025-08", months: 10, status: "نشط", avatar: "س" },
  { id: 5, name: "عمر حسن", phone: "0956789012", joined: "2025-09", months: 9, status: "متأخر", avatar: "ع" },
  { id: 6, name: "مريم يوسف", phone: "0967890123", joined: "2025-11", months: 7, status: "نشط", avatar: "م" },
  { id: 7, name: "يوسف علي", phone: "0978901234", joined: "2026-01", months: 5, status: "نشط", avatar: "ي" },
];

const SEED_TRANSACTIONS = [
  { id: 1, date: "2026-05-28", type: "إيداع", desc: "مساهمة أحمد محمد — مايو", amount: 20000, ref: "TXN-8821" },
  { id: 2, date: "2026-05-27", type: "صرف", desc: "مشتريات تكية الصحافة", amount: -8500, ref: "INV-0091" },
  { id: 3, date: "2026-05-25", type: "إيداع", desc: "مساهمة فاطمة الزهراء — مايو", amount: 20000, ref: "TXN-8819" },
  { id: 4, date: "2026-05-23", type: "صرف", desc: "غاز وأدوات طبخ", amount: -3200, ref: "INV-0090" },
  { id: 5, date: "2026-05-20", type: "إيداع", desc: "مساهمة خالد إبراهيم — مايو", amount: 20000, ref: "TXN-8815" },
  { id: 6, date: "2026-05-18", type: "صرف", desc: "مواد غذائية — أسبوع 3", amount: -7800, ref: "INV-0089" },
  { id: 7, date: "2026-05-15", type: "إيداع", desc: "مساهمة سارة عمر — مايو", amount: 20000, ref: "TXN-8810" },
  { id: 8, date: "2026-05-10", type: "صرف", desc: "نقل وتوزيع وجبات", amount: -2400, ref: "INV-0088" },
];

const SEED_RECEIPTS = [
  { id: 1, name: "محمد الأمين", amount: 20000, date: "2026-05-29", status: "مؤكد", ref: "TXN-8825" },
  { id: 2, name: "زينب عبدالرحمن", amount: 20000, date: "2026-05-28", status: "قيد المراجعة", ref: "TXN-8824" },
];

// ═══════════════════════════════════════════
//  SVG POT LOGO
// ═══════════════════════════════════════════
const PotLogo = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect x="20" y="36" width="60" height="44" rx="9" fill={C.brown} />
    <rect x="13" y="46" width="9" height="19" rx="4.5" fill={C.brownDark} />
    <rect x="78" y="46" width="9" height="19" rx="4.5" fill={C.brownDark} />
    <rect x="24" y="28" width="52" height="13" rx="6.5" fill={C.brown} />
    <circle cx="50" cy="27" r="5.5" fill={C.brownDark} />
    <ellipse cx="41" cy="59" rx="11" ry="13" fill={C.orange} opacity="0.92" />
    <ellipse cx="59" cy="59" rx="11" ry="13" fill={C.green} opacity="0.92" />
    <circle cx="50" cy="52" r="5.5" fill="white" opacity="0.95" />
    <path d="M43 19 Q45 12 43 7" stroke={C.brownDark} strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path d="M50 17 Q52 10 50 5" stroke={C.brownDark} strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path d="M57 19 Q59 12 57 7" stroke={C.brownDark} strokeWidth="2.5" strokeLinecap="round" fill="none" />
  </svg>
);

// ═══════════════════════════════════════════
//  ANIMATED COUNTER
// ═══════════════════════════════════════════
function Counter({ to, duration = 1200, suffix = "" }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = to / (duration / 16);
    const t = setInterval(() => {
      start = Math.min(start + step, to);
      setVal(Math.floor(start));
      if (start >= to) clearInterval(t);
    }, 16);
    return () => clearInterval(t);
  }, [to]);
  return <span>{val.toLocaleString("ar-SA")}{suffix}</span>;
}

// ═══════════════════════════════════════════
//  BADGE
// ═══════════════════════════════════════════
const Badge = ({ label, color }) => (
  <span style={{
    background: color + "20", color, fontSize: 11, fontWeight: 700,
    padding: "3px 10px", borderRadius: 20, border: `1px solid ${color}40`
  }}>{label}</span>
);

// ═══════════════════════════════════════════
//  CARD
// ═══════════════════════════════════════════
const Card = ({ children, style = {} }) => (
  <div style={{
    background: C.white, borderRadius: 20,
    boxShadow: "0 2px 20px rgba(109,47,34,0.08)",
    border: `1px solid ${C.border}`,
    padding: 24, ...style
  }}>{children}</div>
);

// ═══════════════════════════════════════════
//  INPUT
// ═══════════════════════════════════════════
const Input = ({ label, ...props }) => {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: 16 }}>
      {label && <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.brown, marginBottom: 6 }}>{label}</label>}
      <input {...props}
        onFocus={e => { setFocused(true); props.onFocus?.(e); }}
        onBlur={e => { setFocused(false); props.onBlur?.(e); }}
        style={{
          width: "100%", padding: "11px 14px", boxSizing: "border-box",
          border: `2px solid ${focused ? C.orange : C.border}`,
          borderRadius: 12, fontSize: 14, outline: "none",
          background: C.cream, fontFamily: "inherit", color: C.text,
          transition: "border-color 0.2s", ...props.style
        }}
      />
    </div>
  );
};

// ═══════════════════════════════════════════
//  BTN
// ═══════════════════════════════════════════
const Btn = ({ children, variant = "primary", onClick, style = {}, disabled }) => {
  const variants = {
    primary: { background: C.brown, color: C.white, border: "none" },
    orange: { background: C.orange, color: C.brown, border: "none" },
    green: { background: C.green, color: C.white, border: "none" },
    ghost: { background: "transparent", color: C.brown, border: `2px solid ${C.brown}` },
    danger: { background: "#e53e3e", color: C.white, border: "none" },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{
      ...variants[variant], padding: "10px 20px",
      borderRadius: 12, cursor: disabled ? "not-allowed" : "pointer",
      fontWeight: 700, fontSize: 14, fontFamily: "inherit",
      opacity: disabled ? 0.5 : 1, transition: "transform 0.1s, opacity 0.2s",
      ...style
    }}
      onMouseDown={e => { if (!disabled) e.currentTarget.style.transform = "scale(0.97)"; }}
      onMouseUp={e => { e.currentTarget.style.transform = "scale(1)"; }}
    >{children}</button>
  );
};

// ═══════════════════════════════════════════
//  LOGIN PAGE
// ═══════════════════════════════════════════
function LoginPage({ onLogin }) {
  const [role, setRole] = useState("contributor");
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const ACCOUNTS = {
    admin: { phone: "0000", pin: "1234", name: "مدير المنصة", role: "admin" },
    "0912345678": { pin: "1111", name: "أحمد محمد", role: "contributor" },
    "0923456789": { pin: "2222", name: "فاطمة الزهراء", role: "contributor" },
  };

  const handleLogin = () => {
    setLoading(true);
    setErr("");
    setTimeout(() => {
      if (role === "admin") {
        if (phone === ACCOUNTS.admin.phone && pin === ACCOUNTS.admin.pin) {
          onLogin(ACCOUNTS.admin);
        } else setErr("❌ بيانات المدير غير صحيحة");
      } else {
        const acc = ACCOUNTS[phone];
        if (acc && acc.pin === pin) onLogin(acc);
        else setErr("❌ رقم الهاتف أو الرمز غير صحيح");
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div dir="rtl" style={{
      minHeight: "100vh", background: C.cream,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Cairo', 'Noto Naskh Arabic', sans-serif",
      padding: 20
    }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap');`}</style>

      {/* BG pattern */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            width: 300 + i * 80, height: 300 + i * 80,
            borderRadius: "50%",
            border: `1px solid ${C.brown}12`,
            top: `${10 + i * 15}%`, left: `${-10 + i * 20}%`,
          }} />
        ))}
      </div>

      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 440 }}>
        {/* Logo header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 80, height: 80, borderRadius: 24,
            background: C.brown, marginBottom: 16,
            boxShadow: `0 8px 32px ${C.brown}40`
          }}>
            <PotLogo size={52} />
          </div>
          <h1 style={{ margin: 0, color: C.brown, fontSize: 28, fontWeight: 800 }}>حِلّة بليلة</h1>
          <p style={{ margin: "6px 0 0", color: C.textMuted, fontSize: 14 }}>منصة الشفافية الرقمية</p>
        </div>

        <Card>
          {/* Role tabs */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 24 }}>
            {[["contributor", "مساهم"], ["admin", "مدير"]].map(([val, label]) => (
              <button key={val} onClick={() => setRole(val)} style={{
                padding: "10px", borderRadius: 12, border: "none", cursor: "pointer",
                fontFamily: "inherit", fontWeight: 700, fontSize: 14,
                background: role === val ? C.brown : C.creamDark,
                color: role === val ? C.white : C.textMuted,
                transition: "all 0.2s"
              }}>{label}</button>
            ))}
          </div>

          <Input label={role === "admin" ? "كود المدير" : "رقم الهاتف"}
            placeholder={role === "admin" ? "أدخل كود المدير" : "09X XXX XXXX"}
            value={phone} onChange={e => setPhone(e.target.value)} />
          <Input label="الرمز السري (PIN)"
            type="password" placeholder="••••"
            value={pin} onChange={e => setPin(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleLogin()} />

          {err && <div style={{ color: "#e53e3e", fontSize: 13, marginBottom: 12, textAlign: "center" }}>{err}</div>}

          <Btn variant="orange" onClick={handleLogin} disabled={loading} style={{ width: "100%", padding: "13px" }}>
            {loading ? "جاري التحقق..." : "دخول →"}
          </Btn>

          <div style={{ marginTop: 16, padding: 12, background: C.creamDark, borderRadius: 12, fontSize: 12, color: C.textMuted }}>
            <strong style={{ color: C.brown }}>للتجربة:</strong> مدير: 0000 / 1234 — مساهم: 0912345678 / 1111
          </div>
        </Card>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
//  DASHBOARD (ADMIN)
// ═══════════════════════════════════════════
function Dashboard() {
  const total = DB.get("total", 340000);
  const meals = DB.get("meals", 2180);
  const families = DB.get("families", 120);
  const monthGoal = 20000;
  const monthCollected = 15400;
  const pct = Math.round((monthCollected / monthGoal) * 100);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Hero */}
      <div style={{
        background: `linear-gradient(135deg, ${C.brown} 0%, ${C.brownDark} 100%)`,
        borderRadius: 20, padding: "32px 28px", color: C.white, position: "relative", overflow: "hidden"
      }}>
        <div style={{ position: "absolute", left: -40, top: -40, width: 200, height: 200, borderRadius: "50%", background: `${C.orange}15` }} />
        <div style={{ position: "absolute", right: 20, bottom: -20, opacity: 0.08 }}><PotLogo size={160} /></div>
        <div style={{ position: "relative" }}>
          <Badge label="🟢 مايو ٢٠٢٦" color={C.green} />
          <h2 style={{ margin: "12px 0 6px", fontSize: 24, fontWeight: 800 }}>لوحة تحكم المدير</h2>
          <p style={{ margin: 0, opacity: 0.8, fontSize: 14 }}>نحو خيرٍ ينبض بالتكنولوجيا 🍲</p>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}>
        {[
          { icon: "👥", label: "المساهمون النشطون", val: 47, suffix: "", color: C.brown },
          { icon: "💰", label: "إجمالي المساهمات", val: total, suffix: " ج.س", color: C.orange },
          { icon: "🍲", label: "وجبات قُدِّمت", val: meals, suffix: "", color: C.green },
          { icon: "🏠", label: "أسر مستفيدة", val: families, suffix: "+", color: C.brownLight },
        ].map((s, i) => (
          <Card key={i} style={{ textAlign: "center", padding: 20, borderBottom: `4px solid ${s.color}` }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>
              <Counter to={s.val} />{s.suffix}
            </div>
            <div style={{ fontSize: 12, color: C.textMuted, marginTop: 4 }}>{s.label}</div>
          </Card>
        ))}
      </div>

      {/* Month Goal */}
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div>
            <h3 style={{ margin: 0, color: C.brown, fontSize: 16 }}>🎯 هدف الشهر</h3>
            <p style={{ margin: "2px 0 0", color: C.textMuted, fontSize: 12 }}>المستهدف: ٢٠,٠٠٠ ج.س</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: pct >= 80 ? C.green : C.orange }}>{pct}%</div>
          </div>
        </div>
        <div style={{ background: C.creamDark, borderRadius: 20, height: 18, overflow: "hidden" }}>
          <div style={{
            width: `${pct}%`, height: "100%",
            background: `linear-gradient(90deg, ${C.orange}, ${C.green})`,
            borderRadius: 20, transition: "width 1.5s ease"
          }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 12, color: C.textMuted }}>
          <span>✅ جُمع: <strong style={{ color: C.green }}>{monthCollected.toLocaleString()} ج.س</strong></span>
          <span>⏳ متبقي: <strong style={{ color: C.orange }}>{(monthGoal - monthCollected).toLocaleString()} ج.س</strong></span>
        </div>
      </Card>

      {/* Recent transactions */}
      <Card>
        <h3 style={{ margin: "0 0 16px", color: C.brown, fontSize: 16 }}>📋 آخر المعاملات</h3>
        {SEED_TRANSACTIONS.slice(0, 5).map((t, i) => (
          <div key={i} style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "12px 0", borderBottom: i < 4 ? `1px solid ${C.border}` : "none"
          }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{
                width: 38, height: 38, borderRadius: 12,
                background: t.type === "إيداع" ? `${C.green}20` : `${C.orange}20`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16
              }}>{t.type === "إيداع" ? "⬇" : "⬆"}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{t.desc}</div>
                <div style={{ fontSize: 11, color: C.textMuted }}>{t.date} · {t.ref}</div>
              </div>
            </div>
            <div style={{ fontWeight: 700, color: t.type === "إيداع" ? C.green : C.brown, fontSize: 14 }}>
              {t.type === "إيداع" ? "+" : ""}{Math.abs(t.amount).toLocaleString()}
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════
//  CONTRIBUTORS PAGE
// ═══════════════════════════════════════════
function ContributorsPage({ isAdmin }) {
  const [contributors, setContributors] = useState(DB.get("contributors", SEED_CONTRIBUTORS));
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", joined: "" });
  const [toast, setToast] = useState("");

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2500); };

  const addContributor = () => {
    if (!form.name || !form.phone) return;
    const newC = { id: Date.now(), ...form, months: 0, status: "نشط", avatar: form.name[0] };
    const updated = [...contributors, newC];
    setContributors(updated);
    DB.set("contributors", updated);
    setForm({ name: "", phone: "", joined: "" });
    setShowAdd(false);
    showToast("✅ تم إضافة المساهم بنجاح");
  };

  const filtered = contributors.filter(c => c.name.includes(search) || c.phone.includes(search));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {toast && (
        <div style={{
          position: "fixed", top: 80, right: 20, zIndex: 999,
          background: C.green, color: "white", padding: "12px 20px",
          borderRadius: 12, fontWeight: 700, fontSize: 14,
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)"
        }}>{toast}</div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0, color: C.brown, fontSize: 20 }}>👥 المساهمون</h2>
        {isAdmin && <Btn variant="orange" onClick={() => setShowAdd(!showAdd)}>+ إضافة مساهم</Btn>}
      </div>

      {showAdd && (
        <Card style={{ border: `2px solid ${C.orange}` }}>
          <h3 style={{ margin: "0 0 16px", color: C.brown }}>إضافة مساهم جديد</h3>
          <Input label="الاسم الكامل" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="أدخل الاسم" />
          <Input label="رقم الهاتف" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="09X XXX XXXX" />
          <Input label="تاريخ الانضمام" type="month" value={form.joined} onChange={e => setForm({ ...form, joined: e.target.value })} />
          <div style={{ display: "flex", gap: 10 }}>
            <Btn variant="orange" onClick={addContributor}>حفظ</Btn>
            <Btn variant="ghost" onClick={() => setShowAdd(false)}>إلغاء</Btn>
          </div>
        </Card>
      )}

      <Input placeholder="🔍 ابحث بالاسم أو الهاتف..."
        value={search} onChange={e => setSearch(e.target.value)} />

      <div style={{ display: "flex", gap: 12, marginBottom: 4 }}>
        <Badge label={`${filtered.length} مساهم`} color={C.brown} />
        <Badge label={`${filtered.filter(c => c.status === "نشط").length} نشط`} color={C.green} />
        <Badge label={`${filtered.filter(c => c.status === "متأخر").length} متأخر`} color={C.orange} />
      </div>

      {filtered.map((c, i) => (
        <Card key={c.id} style={{ padding: "16px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <div style={{
                width: 46, height: 46, borderRadius: 14,
                background: c.status === "متأخر" ? `${C.orange}20` : `${C.brown}15`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, fontWeight: 800, color: C.brown
              }}>{c.avatar}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: C.text }}>{c.name}</div>
                <div style={{ fontSize: 12, color: C.textMuted }}>{c.phone} · انضم {c.joined}</div>
              </div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontWeight: 800, fontSize: 18, color: C.green }}>
                {(c.months * 20000).toLocaleString()}
              </div>
              <div style={{ fontSize: 11, color: C.textMuted }}>{c.months} شهر · ج.س</div>
              <Badge label={c.status} color={c.status === "نشط" ? C.green : C.orange} />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════
//  TRANSPARENCY PAGE
// ═══════════════════════════════════════════
function TransparencyPage() {
  const income = SEED_TRANSACTIONS.filter(t => t.type === "إيداع").reduce((s, t) => s + t.amount, 0);
  const expense = SEED_TRANSACTIONS.filter(t => t.type === "صرف").reduce((s, t) => s + Math.abs(t.amount), 0);
  const balance = income - expense;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <h2 style={{ margin: 0, color: C.brown, fontSize: 20 }}>💎 الشفافية المالية</h2>

      {/* Balance card */}
      <div style={{
        background: `linear-gradient(135deg, ${C.brown}, ${C.brownDark})`,
        borderRadius: 20, padding: 28, color: C.white,
        display: "flex", justifyContent: "space-between", alignItems: "center"
      }}>
        <div>
          <div style={{ opacity: 0.75, fontSize: 13 }}>الرصيد المتاح الآن</div>
          <div style={{ fontSize: 36, fontWeight: 800, color: C.green, marginTop: 4 }}>
            {balance.toLocaleString()} ج.س
          </div>
        </div>
        <div style={{ textAlign: "center", opacity: 0.8 }}>
          <div style={{ fontSize: 11 }}>آخر تحديث</div>
          <div style={{ fontWeight: 700 }}>اليوم</div>
        </div>
      </div>

      {/* Income / Expense */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Card style={{ borderTop: `4px solid ${C.green}` }}>
          <div style={{ color: C.green, fontWeight: 700, fontSize: 13, marginBottom: 10 }}>📥 إجمالي المداخيل</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: C.green }}>{income.toLocaleString()}</div>
          <div style={{ fontSize: 11, color: C.textMuted }}>جنيه سوداني</div>
        </Card>
        <Card style={{ borderTop: `4px solid ${C.orange}` }}>
          <div style={{ color: C.orange, fontWeight: 700, fontSize: 13, marginBottom: 10 }}>📤 إجمالي المصارف</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: C.orange }}>{expense.toLocaleString()}</div>
          <div style={{ fontSize: 11, color: C.textMuted }}>جنيه سوداني</div>
        </Card>
      </div>

      {/* All transactions */}
      <Card>
        <h3 style={{ margin: "0 0 16px", color: C.brown, fontSize: 15 }}>سجل المعاملات الكامل</h3>
        {SEED_TRANSACTIONS.map((t, i) => (
          <div key={i} style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "13px 0", borderBottom: i < SEED_TRANSACTIONS.length - 1 ? `1px solid ${C.border}` : "none"
          }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: t.type === "إيداع" ? `${C.green}20` : `${C.orange}20`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14
              }}>{t.type === "إيداع" ? "⬇" : "⬆"}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{t.desc}</div>
                <div style={{ fontSize: 11, color: C.textMuted }}>{t.date} · <span style={{ color: C.brown }}>{t.ref}</span></div>
              </div>
            </div>
            <div style={{
              fontWeight: 700, fontSize: 14, minWidth: 90, textAlign: "left",
              color: t.type === "إيداع" ? C.green : C.brown
            }}>
              {t.type === "إيداع" ? "+" : "-"}{Math.abs(t.amount).toLocaleString()}
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════
//  UPLOAD PAGE
// ═══════════════════════════════════════════
function UploadPage({ user }) {
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "", amount: "", ref: "" });
  const [done, setDone] = useState(false);
  const [receipts, setReceipts] = useState(DB.get("receipts", SEED_RECEIPTS));
  const [loading, setLoading] = useState(false);

  const submit = () => {
    if (!form.name || !form.amount) return;
    setLoading(true);
    setTimeout(() => {
      const newR = { id: Date.now(), name: form.name, amount: parseInt(form.amount), date: new Date().toISOString().slice(0, 10), status: "قيد المراجعة", ref: form.ref || "TXN-" + Math.floor(Math.random() * 9999) };
      const updated = [newR, ...receipts];
      setReceipts(updated);
      DB.set("receipts", updated);
      setDone(true);
      setLoading(false);
    }, 1000);
  };

  if (done) return (
    <div style={{ textAlign: "center", padding: "60px 20px" }}>
      <div style={{ fontSize: 72, marginBottom: 16 }}>✅</div>
      <h2 style={{ color: C.green, margin: "0 0 8px" }}>تم استلام إشعارك!</h2>
      <p style={{ color: C.textMuted }}>سيتم التحقق خلال ٢٤ ساعة وإضافته للسجل</p>
      <Btn variant="orange" onClick={() => { setDone(false); setForm({ name: user?.name || "", phone: "", amount: "", ref: "" }); }}
        style={{ marginTop: 20 }}>رفع إشعار آخر</Btn>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <h2 style={{ margin: 0, color: C.brown, fontSize: 20 }}>📤 رفع إشعار تحويل</h2>

      <div style={{ background: `${C.orange}18`, border: `1px solid ${C.orange}50`, borderRadius: 14, padding: "12px 16px", fontSize: 13, color: "#7a4500" }}>
        💡 ارفع صورة إشعار التحويل البنكي مع بيانات التحويل للتوثيق الفوري
      </div>

      <Card>
        <Input label="الاسم الكامل *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="اسمك كما في البطاقة" />
        <Input label="رقم الهاتف" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="09X XXX XXXX" />
        <Input label="مبلغ التحويل (ج.س) *" type="number" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} placeholder="20000" />
        <Input label="رقم العملية البنكية" value={form.ref} onChange={e => setForm({ ...form, ref: e.target.value })} placeholder="TXN-XXXXXXX" />

        <div style={{ marginBottom: 20 }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: C.brown, marginBottom: 8 }}>صورة الإشعار</label>
          <label style={{
            display: "block", border: `2px dashed ${C.orange}`,
            borderRadius: 14, padding: "28px 20px",
            textAlign: "center", cursor: "pointer", background: `${C.orange}08`
          }}>
            <input type="file" accept="image/*" style={{ display: "none" }} />
            <div style={{ fontSize: 32, marginBottom: 8 }}>📎</div>
            <div style={{ color: C.brown, fontWeight: 600, fontSize: 14 }}>اضغط لاختيار صورة الإشعار</div>
            <div style={{ color: C.textMuted, fontSize: 12, marginTop: 4 }}>JPG, PNG — حد أقصى 5MB</div>
          </label>
        </div>

        <Btn variant="orange" onClick={submit} disabled={loading || !form.name || !form.amount}
          style={{ width: "100%", padding: "13px", fontSize: 15 }}>
          {loading ? "جاري الإرسال..." : "إرسال الإشعار ✓"}
        </Btn>
      </Card>

      {/* Receipts list */}
      <Card>
        <h3 style={{ margin: "0 0 14px", color: C.brown, fontSize: 15 }}>سجل الإشعارات المرفوعة</h3>
        {receipts.map((r, i) => (
          <div key={r.id} style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "12px 0", borderBottom: i < receipts.length - 1 ? `1px solid ${C.border}` : "none"
          }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{r.name}</div>
              <div style={{ fontSize: 11, color: C.textMuted }}>{r.date} · {r.ref}</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontWeight: 700, color: C.green }}>{r.amount.toLocaleString()} ج.س</div>
              <Badge label={r.status} color={r.status === "مؤكد" ? C.green : C.orange} />
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════
//  IMPACT PAGE
// ═══════════════════════════════════════════
function ImpactPage() {
  const months = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو"];
  const data = [65, 78, 72, 88, 77, 92];
  const max = Math.max(...data);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <h2 style={{ margin: 0, color: C.brown, fontSize: 20 }}>🌱 تقارير الأثر</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
        {[
          { e: "🍲", n: "٢,١٨٠", l: "وجبة قُدِّمت", c: C.brown },
          { e: "👨‍👩‍👧", n: "١٢٠+", l: "أسرة مستفيدة", c: C.orange },
          { e: "📅", n: "١٨", l: "شهراً متواصلاً", c: C.green },
          { e: "🏪", n: "٣", l: "تكيات مشاركة", c: C.brown },
          { e: "💰", n: "٣٤٠ ألف", l: "ج.س مساهمات", c: C.orange },
          { e: "❤️", n: "٤٧", l: "مساهم مخلص", c: C.green },
        ].map((s, i) => (
          <Card key={i} style={{ textAlign: "center", padding: 18, borderTop: `3px solid ${s.c}` }}>
            <div style={{ fontSize: 26 }}>{s.e}</div>
            <div style={{ fontWeight: 800, fontSize: 18, color: s.c, marginTop: 6 }}>{s.n}</div>
            <div style={{ fontSize: 11, color: C.textMuted, marginTop: 4 }}>{s.l}</div>
          </Card>
        ))}
      </div>

      {/* Bar chart */}
      <Card>
        <h3 style={{ margin: "0 0 20px", color: C.brown, fontSize: 15 }}>📊 نسبة اكتمال الهدف الشهري</h3>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 130, padding: "0 4px" }}>
          {data.map((v, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: i === data.length - 1 ? C.orange : C.textMuted }}>{v}%</div>
              <div style={{
                width: "100%", height: `${(v / max) * 100}px`,
                background: i === data.length - 1
                  ? `linear-gradient(180deg, ${C.orange}, ${C.brownLight})`
                  : `${C.brown}30`,
                borderRadius: "6px 6px 0 0",
                transition: "height 0.8s ease"
              }} />
              <div style={{ fontSize: 10, color: C.textMuted, textAlign: "center" }}>{months[i]}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card style={{ background: `linear-gradient(135deg, ${C.brown}, ${C.brownDark})`, color: C.white }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 28, marginBottom: 8 }}>🌟</div>
          <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 6 }}>رسالتنا</div>
          <div style={{ opacity: 0.85, fontSize: 14, lineHeight: 1.8 }}>
            كل وجبة تُقدَّم هي رسالة محبة وأمل — معاً نبني مجتمعاً يهتم بأفراده
          </div>
        </div>
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════
//  MAIN APP
// ═══════════════════════════════════════════
export default function App() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("dashboard");

  const NAV = user?.role === "admin"
    ? [
      { id: "dashboard", icon: "🏠", label: "الرئيسية" },
      { id: "contributors", icon: "👥", label: "المساهمون" },
      { id: "transparency", icon: "💎", label: "الشفافية" },
      { id: "upload", icon: "📤", label: "الإشعارات" },
      { id: "impact", icon: "🌱", label: "الأثر" },
    ]
    : [
      { id: "dashboard", icon: "🏠", label: "الرئيسية" },
      { id: "transparency", icon: "💎", label: "الشفافية" },
      { id: "upload", icon: "📤", label: "رفع إشعار" },
      { id: "impact", icon: "🌱", label: "الأثر" },
    ];

  if (!user) return <LoginPage onLogin={u => { setUser(u); setTab("dashboard"); }} />;

  return (
    <div dir="rtl" style={{
      fontFamily: "'Cairo', 'Noto Naskh Arabic', sans-serif",
      background: C.cream, minHeight: "100vh", color: C.text
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${C.creamDark}; }
        ::-webkit-scrollbar-thumb { background: ${C.brown}40; border-radius: 3px; }
      `}</style>

      {/* Header */}
      <header style={{
        background: C.brown, height: 60,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 20px", position: "sticky", top: 0, zIndex: 100,
        boxShadow: `0 4px 24px ${C.brown}40`
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <PotLogo size={36} />
          <div>
            <div style={{ color: C.white, fontWeight: 800, fontSize: 16, lineHeight: 1 }}>حِلة</div>
            <div style={{ color: C.orange, fontSize: 10 }}>مبادرة حلة بليلة</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ textAlign: "left" }}>
            <div style={{ color: C.white, fontSize: 13, fontWeight: 600 }}>{user.name}</div>
            <div style={{ color: C.orange, fontSize: 11 }}>{user.role === "admin" ? "مدير" : "مساهم"}</div>
          </div>
          <button onClick={() => setUser(null)} style={{
            background: `${C.white}20`, color: C.white, border: "none",
            width: 36, height: 36, borderRadius: 10, cursor: "pointer",
            fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center"
          }}>🚪</button>
        </div>
      </header>

      {/* Content */}
      <main style={{ maxWidth: 700, margin: "0 auto", padding: "20px 16px 100px" }}>
        {tab === "dashboard" && <Dashboard />}
        {tab === "contributors" && <ContributorsPage isAdmin={user.role === "admin"} />}
        {tab === "transparency" && <TransparencyPage />}
        {tab === "upload" && <UploadPage user={user} />}
        {tab === "impact" && <ImpactPage />}
      </main>

      {/* Bottom Nav */}
      <nav style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: C.white, borderTop: `1px solid ${C.border}`,
        display: "flex", boxShadow: "0 -4px 20px rgba(109,47,34,0.1)",
        zIndex: 100
      }}>
        {NAV.map(n => (
          <button key={n.id} onClick={() => setTab(n.id)} style={{
            flex: 1, padding: "10px 4px 8px", border: "none", cursor: "pointer",
            background: tab === n.id ? `${C.brown}10` : "transparent",
            borderTop: tab === n.id ? `3px solid ${C.brown}` : "3px solid transparent",
            fontFamily: "inherit", transition: "all 0.2s"
          }}>
            <div style={{ fontSize: 20 }}>{n.icon}</div>
            <div style={{ fontSize: 10, fontWeight: tab === n.id ? 700 : 500, color: tab === n.id ? C.brown : C.textMuted, marginTop: 2 }}>{n.label}</div>
          </button>
        ))}
      </nav>
    </div>
  );
}
