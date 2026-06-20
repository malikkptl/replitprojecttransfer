import { useState } from "react";
import { useLocation } from "wouter";
import logoPath from "@assets/image-1781794511944_1781799029064.png";
import { Lock, Mail, Eye, EyeOff } from "lucide-react";

const ADMIN_EMAIL = "malikkptl@gmail.com";
const ADMIN_PASSWORD = "admin12345";
const AUTH_KEY = "zbakers_admin_auth";

export function setAdminAuth() {
  localStorage.setItem(AUTH_KEY, "1");
}
export function clearAdminAuth() {
  localStorage.removeItem(AUTH_KEY);
}
export function isAdminAuthed() {
  return localStorage.getItem(AUTH_KEY) === "1";
}

export default function AdminLogin() {
  const [_, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        setAdminAuth();
        setLocation("/admin");
      } else {
        setError("Invalid email or password.");
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#fdf8f0] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-10">
          <img src={logoPath} alt="Z-Bakers" className="h-20 w-auto mb-4" />
          <h1 className="text-3xl font-serif text-[#3b1f0f] font-bold">Admin Login</h1>
          <p className="text-sm text-[#5c3d2e]/55 mt-1">Z-Bakers management panel</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#5c3d2e]/12 shadow-sm p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block text-sm font-semibold text-[#3b1f0f] mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5c3d2e]/40" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@zbakers.com"
                  className="w-full pl-10 pr-4 py-3 border border-[#5c3d2e]/20 rounded-xl text-sm text-[#3b1f0f] placeholder:text-[#5c3d2e]/35 focus:outline-none focus:ring-2 focus:ring-[#b8860b]/40 bg-[#fdf8f0]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#3b1f0f] mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5c3d2e]/40" />
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 border border-[#5c3d2e]/20 rounded-xl text-sm text-[#3b1f0f] placeholder:text-[#5c3d2e]/35 focus:outline-none focus:ring-2 focus:ring-[#b8860b]/40 bg-[#fdf8f0]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5c3d2e]/40 hover:text-[#5c3d2e]"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm text-center bg-red-50 border border-red-100 rounded-lg py-2 px-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#3b1f0f] hover:bg-[#5c3d2e] disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-colors mt-1"
            >
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-[#5c3d2e]/40 mt-6">
          Z-Bakers · Admin Access Only
        </p>
      </div>
    </div>
  );
}
