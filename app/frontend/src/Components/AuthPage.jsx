
import { useState } from "react";
import {
  Mail, Lock, Eye, EyeOff, User, LogIn,
  ShoppingBag, Truck, Shield, RefreshCw,
} from "lucide-react";

// ─── Password Strength Helper ─────────────────────────────────────────────────
function getStrength(pw) {
  if (!pw) return 0;
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
  return s; // 0 = none, 1 = weak, 2 = medium, 3 = strong
}

const strengthMeta = {
  1: { label: "Weak",   bars: ["bg-red-400",   "bg-gray-200", "bg-gray-200"] },
  2: { label: "Medium", bars: ["bg-amber-400",  "bg-amber-400","bg-gray-200"] },
  3: { label: "Strong", bars: ["bg-emerald-500","bg-emerald-500","bg-emerald-500"] },
};

// ─── Google SVG ───────────────────────────────────────────────────────────────
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

// ─── Facebook SVG ─────────────────────────────────────────────────────────────
const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

// ─── Reusable Input Field ─────────────────────────────────────────────────────
function InputField({ label, type = "text", placeholder, icon: Icon, value, onChange, suffix }) {
  return (
    <div className="mb-4">
      <label
        className="block text-[11px] font-medium tracking-widest uppercase mb-1.5"
        style={{ color: "#5a5044" }}
      >
        {label}
      </label>
      <div className="relative flex items-center">
        <span className="absolute left-3.5 flex items-center pointer-events-none" style={{ color: "#b0a590" }}>
          <Icon size={16} />
        </span>
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full pl-10 pr-10 py-3 rounded-[10px] text-sm outline-none transition-all duration-200"
          style={{
            background: "#fff",
            border: "1.5px solid #ddd8cc",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 300,
            color: "#1a1208",
          }}
          onFocus={e => {
            e.target.style.borderColor = "#d4af37";
            e.target.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.12)";
          }}
          onBlur={e => {
            e.target.style.borderColor = "#ddd8cc";
            e.target.style.boxShadow = "none";
          }}
        />
        {suffix && (
          <span className="absolute right-3.5 flex items-center cursor-pointer" style={{ color: "#b0a590" }}>
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

// ─── Social Button ────────────────────────────────────────────────────────────
function SocialBtn({ icon: IconComp, label }) {
  return (
    <button
      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-[10px] text-sm transition-all duration-200"
      style={{
        background: "#fff",
        border: "1.5px solid #ddd8cc",
        fontFamily: "'DM Sans', sans-serif",
        color: "#3a342a",
        fontWeight: 400,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = "#d4af37";
        e.currentTarget.style.background = "#fdf9f0";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = "#ddd8cc";
        e.currentTarget.style.background = "#fff";
      }}
    >
      <IconComp />
      {label}
    </button>
  );
}

// ─── Divider ──────────────────────────────────────────────────────────────────
function Divider({ text }) {
  return (
    <div className="flex items-center gap-3 my-5">
      <div className="flex-1 h-px" style={{ background: "#ddd8cc" }} />
      <span className="text-xs whitespace-nowrap" style={{ color: "#b0a590", fontWeight: 300 }}>{text}</span>
      <div className="flex-1 h-px" style={{ background: "#ddd8cc" }} />
    </div>
  );
}

// ─── CTA Button ───────────────────────────────────────────────────────────────
function CTAButton({ icon: IconComp, children }) {
  return (
    <button
      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-[10px] text-sm font-medium tracking-wide text-white transition-all duration-200 mb-5"
      style={{
        background: "linear-gradient(135deg, #d4af37 0%, #a0830c 100%)",
        fontFamily: "'DM Sans', sans-serif",
        letterSpacing: "0.04em",
      }}
      onMouseEnter={e => { e.currentTarget.style.opacity = "0.88"; e.currentTarget.style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
      onMouseDown={e => { e.currentTarget.style.transform = "translateY(0)"; }}
    >
      <IconComp size={16} color="#fff" />
      {children}
    </button>
  );
}

// ─── LOGIN FORM ───────────────────────────────────────────────────────────────
function LoginForm({ onSwitch }) {
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  return (
    <div>
      <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 600, color: "#1a1208", marginBottom: "4px" }}>
        Welcome back
      </h2>
      <p className="text-sm mb-7" style={{ color: "#8a7f6e", fontWeight: 300 }}>
        Sign in to your ShopLux account
      </p>

      <InputField
        label="Email Address"
        type="email"
        placeholder="you@example.com"
        icon={Mail}
        value={form.email}
        onChange={set("email")}
      />

      <InputField
        label="Password"
        type={showPw ? "text" : "password"}
        placeholder="••••••••"
        icon={Lock}
        value={form.password}
        onChange={set("password")}
        suffix={
          <span onClick={() => setShowPw((p) => !p)} style={{ color: "#b0a590" }}>
            {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
          </span>
        }
      />

      <div className="text-right -mt-2 mb-4">
        <a href="#" className="text-xs" style={{ color: "#8a7f6e", textDecoration: "none" }}
          onMouseEnter={e => e.target.style.color = "#d4af37"}
          onMouseLeave={e => e.target.style.color = "#8a7f6e"}
        >
          Forgot password?
        </a>
      </div>

      <CTAButton icon={LogIn}>Sign In</CTAButton>

      <Divider text="or continue with" />

      <div className="flex gap-2.5 mb-6">
        <SocialBtn icon={GoogleIcon} label="Google" />
        <SocialBtn icon={FacebookIcon} label="Facebook" />
      </div>

      <p className="text-center text-sm" style={{ color: "#8a7f6e", fontWeight: 300 }}>
        Don't have an account?{" "}
        <button
          onClick={onSwitch}
          className="font-medium border-none bg-transparent cursor-pointer text-sm p-0"
          style={{ color: "#d4af37", fontFamily: "'DM Sans', sans-serif" }}
        >
          Create one
        </button>
      </p>
    </div>
  );
}

// ─── SIGNUP FORM ──────────────────────────────────────────────────────────────
function SignupForm({ onSwitch }) {
  const [showPw, setShowPw] = useState(false);
  const [agree, setAgree] = useState(false);
  const [form, setForm] = useState({ first: "", last: "", email: "", password: "" });
  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  const strength = getStrength(form.password);
  const meta = strengthMeta[strength];

  return (
    <div>
      <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 600, color: "#1a1208", marginBottom: "4px" }}>
        Create account
      </h2>
      <p className="text-sm mb-7" style={{ color: "#8a7f6e", fontWeight: 300 }}>
        Join ShopLux — luxury at your fingertips
      </p>

      {/* First + Last Name row */}
      <div className="flex gap-3">
        <div className="flex-1">
          <InputField label="First Name" placeholder="Arjun" icon={User} value={form.first} onChange={set("first")} />
        </div>
        <div className="flex-1">
          <InputField label="Last Name" placeholder="Sharma" icon={User} value={form.last} onChange={set("last")} />
        </div>
      </div>

      <InputField
        label="Email Address"
        type="email"
        placeholder="you@example.com"
        icon={Mail}
        value={form.email}
        onChange={set("email")}
      />

      {/* Password with strength meter */}
      <div className="mb-4">
        <label className="block text-[11px] font-medium tracking-widest uppercase mb-1.5" style={{ color: "#5a5044" }}>
          Password
        </label>
        <div className="relative flex items-center">
          <span className="absolute left-3.5 flex items-center pointer-events-none" style={{ color: "#b0a590" }}>
            <Lock size={16} />
          </span>
          <input
            type={showPw ? "text" : "password"}
            placeholder="Min. 8 characters"
            value={form.password}
            onChange={set("password")}
            className="w-full pl-10 pr-10 py-3 rounded-[10px] text-sm outline-none transition-all duration-200"
            style={{
              background: "#fff",
              border: "1.5px solid #ddd8cc",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 300,
              color: "#1a1208",
            }}
            onFocus={e => { e.target.style.borderColor = "#d4af37"; e.target.style.boxShadow = "0 0 0 3px rgba(212,175,55,0.12)"; }}
            onBlur={e => { e.target.style.borderColor = "#ddd8cc"; e.target.style.boxShadow = "none"; }}
          />
          <span className="absolute right-3.5 cursor-pointer flex items-center" style={{ color: "#b0a590" }} onClick={() => setShowPw(p => !p)}>
            {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
          </span>
        </div>

        {/* Strength bars */}
        {form.password && (
          <div className="flex gap-1 mt-1.5">
            {meta.bars.map((cls, i) => (
              <div key={i} className={`flex-1 h-[3px] rounded-full transition-all duration-300 ${cls}`} />
            ))}
          </div>
        )}
      </div>

      {/* Terms checkbox */}
      <div className="flex items-start gap-2.5 mb-5">
        <input
          type="checkbox"
          id="agree"
          checked={agree}
          onChange={e => setAgree(e.target.checked)}
          className="mt-0.5 cursor-pointer accent-[#d4af37] w-4 h-4 shrink-0"
        />
        <label htmlFor="agree" className="text-xs leading-relaxed cursor-pointer" style={{ color: "#7a7060", fontWeight: 300 }}>
          I agree to ShopLux's{" "}
          <a href="#" style={{ color: "#d4af37", textDecoration: "none" }}>Terms of Service</a>
          {" "}and{" "}
          <a href="#" style={{ color: "#d4af37", textDecoration: "none" }}>Privacy Policy</a>
        </label>
      </div>

      <CTAButton icon={ShoppingBag}>Create My Account</CTAButton>

      <Divider text="or sign up with" />

      <div className="flex gap-2.5 mb-6">
        <SocialBtn icon={GoogleIcon} label="Google" />
        <SocialBtn icon={FacebookIcon} label="Facebook" />
      </div>

      <p className="text-center text-sm" style={{ color: "#8a7f6e", fontWeight: 300 }}>
        Already have an account?{" "}
        <button
          onClick={onSwitch}
          className="font-medium border-none bg-transparent cursor-pointer text-sm p-0"
          style={{ color: "#d4af37", fontFamily: "'DM Sans', sans-serif" }}
        >
          Sign in
        </button>
      </p>
    </div>
  );
}

// ─── LEFT BRANDING PANEL ──────────────────────────────────────────────────────
function LeftPanel() {
  const features = [
    { Icon: Truck,      text: "Free express delivery on orders over ₹2,999" },
    { Icon: Shield,     text: "100% authentic products, guaranteed" },
    { Icon: RefreshCw,  text: "Hassle-free 30-day returns" },
  ];

  return (
    <div
      className="hidden lg:flex w-[45%] flex-col justify-between p-12 relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #1a1208 0%, #0e0e0e 50%, #0b1a14 100%)" }}
    >
      {/* Glow blobs */}
      <div className="absolute pointer-events-none" style={{
        top: "-120px", left: "-80px", width: "420px", height: "420px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)",
      }} />
      <div className="absolute pointer-events-none" style={{
        bottom: "-80px", right: "-60px", width: "300px", height: "300px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(29,158,117,0.10) 0%, transparent 70%)",
      }} />

      {/* Brand logo */}
      <div className="flex items-center gap-2.5 relative z-10">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #d4af37, #a0830c)" }}>
          <ShoppingBag size={18} color="#fff" />
        </div>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", color: "#f5f0e8", letterSpacing: "0.04em" }}>
          Shop<span style={{ color: "#d4af37" }}>Lux</span>
        </span>
      </div>

      {/* Hero copy */}
      <div className="relative z-10">
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "3rem",
          lineHeight: 1.15,
          color: "#f5f0e8",
          fontWeight: 600,
          marginBottom: "1rem",
        }}>
          Curated for<br />the <em style={{ color: "#d4af37" }}>finest</em><br />taste
        </h1>
        <p className="text-sm leading-relaxed" style={{ color: "#7a7465", fontWeight: 300, maxWidth: "280px" }}>
          Discover exclusive collections from the world's most celebrated designers, delivered to your door.
        </p>
      </div>

      {/* Feature list */}
      <div className="flex flex-col gap-3.5 relative z-10">
        {features.map(({ Icon, text }) => (
          <div key={text} className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
              style={{ background: "rgba(212,175,55,0.10)", border: "1px solid rgba(212,175,55,0.25)" }}>
              <Icon size={13} color="#d4af37" />
            </div>
            <span className="text-xs" style={{ color: "#8a8070", fontWeight: 300 }}>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MAIN AUTH PAGE ───────────────────────────────────────────────────────────
export default function AuthPage() {
  const [tab, setTab] = useState("login"); // "login" | "signup"

  return (
    <div className="flex min-h-screen" style={{ background: "#0e0e0e" }}>
      <LeftPanel />

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-8" style={{ background: "#f7f4ef" }}>
        <div className="w-full max-w-[420px]">

          {/* Tabs */}
          <div className="flex p-1 rounded-[10px] mb-8" style={{ background: "#ede9e0" }}>
            {["login", "signup"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className="flex-1 py-2.5 rounded-[7px] text-sm font-medium transition-all duration-200"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  border: "none",
                  cursor: "pointer",
                  background: tab === t ? "#fff" : "transparent",
                  color: tab === t ? "#1a1208" : "#8a7f6e",
                  boxShadow: tab === t ? "0 1px 4px rgba(0,0,0,0.10)" : "none",
                }}
              >
                {t === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          {/* Form */}
          {tab === "login"
            ? <LoginForm  onSwitch={() => setTab("signup")} />
            : <SignupForm onSwitch={() => setTab("login")}  />
          }
        </div>
      </div>
    </div>
  );
}
