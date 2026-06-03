import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const DEFAULT_PASSWORD = 'aether@123';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [showPass, setShowPass]   = useState(false);
  const [error, setError]         = useState('');
  const [loading, setLoading]     = useState(false);
  const [mounted, setMounted]     = useState(false);

  useEffect(() => {
    // Already logged in?
    const auth = localStorage.getItem('aether_auth');
    if (auth) { navigate('/dashboard'); return; }
    setMounted(true);
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      // ── Guaranteed default users (ہمیشہ available) ──
      const DEFAULT_USERS = [
        { id: 1, name: "Hanna N.",     email: "hanna.n@aetherai.com",  role: "System Admin",    status: "Active"   },
        { id: 2, name: "John Doe",     email: "john.d@enterprise.com", role: "Developer",       status: "Active"   },
        { id: 3, name: "Sarah Ahmed",  email: "s.ahmed@global.io",     role: "Support Agent",   status: "Active"   },
        { id: 4, name: "William King", email: "wking@tech.com",        role: "Billing Manager", status: "Inactive" },
      ];

      // localStorage users کے ساتھ merge کریں
      let allUsers = [...DEFAULT_USERS];
      try {
        const savedUsers = localStorage.getItem('aether_users');
        if (savedUsers) {
          const parsed = JSON.parse(savedUsers);
          // Extra users add کریں جو default میں نہیں
          parsed.forEach(u => {
            if (!allUsers.find(d => d.id === u.id)) {
              allUsers.push(u);
            } else {
              // Default user کو localStorage سے update کریں (except admin)
              if (u.id !== 1) {
                allUsers = allUsers.map(d => d.id === u.id ? u : d);
              }
            }
          });
        }
      } catch (_) {}

      const trimmedEmail = email.trim().toLowerCase();
      const found = allUsers.find(u => u.email.trim().toLowerCase() === trimmedEmail);

      if (!found) {
        setError('No account found with this email address.');
        setLoading(false); return;
      }
      if (found.status === 'Inactive') {
        setError('Account is inactive. Contact your system administrator.');
        setLoading(false); return;
      }
      if (password !== DEFAULT_PASSWORD) {
        setError('Incorrect password. Please try again.');
        setLoading(false); return;
      }

      localStorage.setItem('aether_auth', JSON.stringify({
        id:       found.id,
        name:     found.name,
        email:    found.email,
        role:     found.role,
        initials: found.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
      }));

      setLoading(false);
      navigate('/dashboard');
    }, 900);
  };


  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#080D18] flex font-sans overflow-hidden">

      {/* ── Left Panel (Brand) ── */}
      <div className="hidden lg:flex w-1/2 relative flex-col justify-between p-12 overflow-hidden">
        {/* Gradient bg */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B3E] via-[#0B1530] to-[#080D18]" />
        {/* Glow orbs */}
        <div className="absolute top-[-80px] left-[-80px] w-[420px] h-[420px] bg-blue-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-100px] right-[-60px] w-[380px] h-[380px] bg-indigo-600/15 rounded-full blur-[100px]" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold tracking-wider text-blue-400">AetherAI</h1>
          <p className="text-[11px] text-gray-500 uppercase tracking-[0.2em] mt-1">Enterprise Command Center</p>
        </div>

        <div className="relative z-10 space-y-8">
          <div>
            <h2 className="text-4xl font-extrabold text-white leading-tight">
              Multilingual AI<br />
              <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Customer Support
              </span>
            </h2>
            <p className="text-gray-400 text-sm mt-4 leading-relaxed max-w-sm">
              Manage your global customer conversations, live chat sessions, and AI performance analytics — all from one powerful dashboard.
            </p>
          </div>

          {/* Feature badges */}
          <div className="space-y-3">
            {[
              { icon: '🤖', label: 'AI-Powered Responses', sub: 'Avg. 1.3s response time' },
              { icon: '🌐', label: 'Multilingual Support', sub: '5+ languages supported' },
              { icon: '📊', label: 'Real-time Analytics', sub: 'Live performance metrics' },
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 backdrop-blur-sm">
                <span className="text-xl">{f.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-white">{f.label}</p>
                  <p className="text-[10px] text-gray-500">{f.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-[10px] text-gray-600">© 2026 AetherAI Enterprise. All rights reserved.</p>
        </div>
      </div>

      {/* ── Right Panel (Login Form) ── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative">
        {/* Subtle glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full max-w-md relative z-10">

          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <h1 className="text-2xl font-extrabold tracking-wider text-blue-400">AetherAI</h1>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Enterprise Command Center</p>
          </div>

          {/* Card */}
          <div className="bg-[#131926] border border-gray-800/70 rounded-3xl p-8 shadow-2xl">

            <div className="mb-7">
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-[10px] font-bold border border-emerald-500/20 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                SYSTEM ONLINE
              </div>
              <h2 className="text-2xl font-extrabold text-white">Sign In</h2>
              <p className="text-xs text-gray-400 mt-1">Enter your credentials to access the dashboard</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">

              {/* Email field */}
              <div className="space-y-1.5">
                <label className="text-xs text-gray-400 font-medium">Email Address</label>
                <div className="relative group">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-sm group-focus-within:text-blue-400 transition">
                    ✉️
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => { setEmail(e.target.value); setError(''); }}
                    placeholder="you@aetherai.com"
                    className="w-full bg-[#0B0F19] border border-gray-700/80 focus:border-blue-500 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition shadow-inner"
                  />
                </div>
              </div>

              {/* Password field */}
              <div className="space-y-1.5">
                <label className="text-xs text-gray-400 font-medium">Password</label>
                <div className="relative group">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-sm group-focus-within:text-blue-400 transition">
                    🔐
                  </span>
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={e => { setPassword(e.target.value); setError(''); }}
                    placeholder="••••••••••"
                    className="w-full bg-[#0B0F19] border border-gray-700/80 focus:border-blue-500 rounded-xl pl-10 pr-12 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition shadow-inner"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition cursor-pointer text-sm"
                  >
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-start gap-2.5 bg-red-500/8 border border-red-500/25 rounded-xl px-4 py-3">
                  <span className="text-red-400 text-sm mt-0.5">⚠️</span>
                  <p className="text-xs text-red-400 font-medium leading-relaxed">{error}</p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl text-sm transition shadow-lg shadow-blue-500/25 cursor-pointer flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Authenticating...
                  </>
                ) : (
                  <>
                    Access Dashboard
                    <span>→</span>
                  </>
                )}
              </button>

            </form>

            {/* Credentials hint */}
            <div className="mt-6 p-4 bg-blue-500/5 border border-blue-500/15 rounded-2xl">
              <p className="text-[11px] text-blue-400 font-bold mb-2">🔑 Demo Credentials</p>
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-gray-500">Admin Email:</span>
                  <span className="text-gray-300 font-mono">hanna.n@aetherai.com</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-gray-500">Password:</span>
                  <span className="text-blue-400 font-mono font-bold">aether@123</span>
                </div>
              </div>
            </div>
          </div>

          {/* Back to home */}
          <div className="text-center mt-5">
            <button
              onClick={() => navigate('/')}
              className="text-xs text-gray-600 hover:text-gray-400 transition cursor-pointer"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
