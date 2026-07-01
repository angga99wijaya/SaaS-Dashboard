import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage({ onLogin }: { onLogin: () => void }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('admin@demo.com');
  const [password, setPassword] = useState('admin123');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const DEMO_ACCOUNTS = [
    { email: 'admin@demo.com', password: 'admin123', role: 'Admin' },
    { email: 'member@demo.com', password: 'member123', role: 'Member' },
    { email: 'viewer@demo.com', password: 'viewer123', role: 'Viewer' },
  ];

  const handleLogin = async () => {
    setLoading(true); setError('');
    try {
      await login(email, password);
      onLogin();
    } catch { setError('Email atau password salah'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side — illustrated background */}
      <div className="hidden md:flex w-1/2 relative overflow-hidden">
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, #B8D4E8 0%, #7BAFD4 15%, #4A8EC2 30%, #2E6FA3 50%, #1A4F7A 70%, #0D3057 85%, #071A3E 100%)',
        }} />
        {/* Mountain layers */}
        {[
          { top: '30%', opacity: 0.5, color: '#6BAAD0' },
          { top: '40%', opacity: 0.6, color: '#4A8EC2' },
          { top: '50%', opacity: 0.7, color: '#2E6FA3' },
          { top: '58%', opacity: 0.8, color: '#1A4F7A' },
          { top: '65%', opacity: 0.9, color: '#0D3057' },
          { top: '73%', opacity: 1.0, color: '#071A3E' },
        ].map((m, i) => (
          <svg key={i} style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            top: m.top, opacity: m.opacity,
          }} viewBox="0 0 1440 400" preserveAspectRatio="none">
            <path
              d={i % 2 === 0
                ? "M0,200 C120,100 280,300 440,180 C600,60 720,250 880,160 C1040,70 1200,220 1440,140 L1440,400 L0,400 Z"
                : "M0,180 C100,280 260,120 440,200 C620,280 760,120 960,200 C1160,280 1300,150 1440,200 L1440,400 L0,400 Z"
              }
              fill={m.color}
            />
          </svg>
        ))}
      </div>

      {/* Right side — login form */}
      <div className="flex-1 flex items-center justify-center px-12 bg-white">
        <div className="w-full max-w-sm">
          {/* Demo accounts */}
          <div className="bg-purple-50 rounded-lg px-4 py-2 mb-6 flex items-center gap-3 flex-wrap">
            <span className="text-xs text-purple-600 font-medium">Demo:</span>
            {DEMO_ACCOUNTS.map(a => (
              <button key={a.role}
                onClick={() => { setEmail(a.email); setPassword(a.password); }}
                className="text-xs text-purple-500 hover:text-purple-700 underline">
                {a.role}
              </button>
            ))}
          </div>

          <p className="text-sm text-gray-500 mb-1">Welcome back</p>
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Login to your account</h1>

          <div className="flex flex-col gap-4 mb-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="password"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-gray-400"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="email"
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-gray-400"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mb-5">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300" />
              <span className="text-sm text-gray-600">Remember Me</span>
            </label>
            <button className="text-sm text-blue-600 hover:underline">Forgot password?</button>
          </div>

          {error && <p className="text-red-500 text-xs mb-3">{error}</p>}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full py-3 rounded-lg text-white font-semibold text-sm mb-3 disabled:opacity-60"
            style={{ background: '#22C55E' }}
          >
            {loading ? 'Logging in...' : 'Login now'}
          </button>

          <button
            className="w-full py-3 rounded-lg text-white font-semibold text-sm flex items-center justify-center gap-2"
            style={{ background: '#1F2937' }}
          >
            <svg width="18" height="18" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            Or sign-in with google
          </button>

          <p className="text-center text-sm text-gray-500 mt-5">
            Dont have an account?{' '}
            <button className="text-blue-500 hover:underline">Join free today</button>
          </p>
        </div>
      </div>
    </div>
  );
}