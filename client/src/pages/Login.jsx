import { useState } from 'react';
import LogoMark, { SunriseIcon } from '../components/Logo.jsx';

function Login({ onLogin }) {
  const [role, setRole] = useState('teacher'); // 'teacher' or 'administration'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isAdmin = role === 'administration';

  async function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, role })
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Login failed');
      } else {
        onLogin(data.token, data.user);
      }
    } catch (err) {
      setError('Cannot reach the server. Is the backend running?');
    }
    setLoading(false);
  }

  return (
    <div className="auth">
      {/* Left: brand panel (hidden on small screens) */}
      <aside className="auth-aside">
        <SunriseIcon className="aside-art" size={420} strokeWidth={10} />
        <div className="logo">
          <LogoMark />
          <span className="logo-text">Utkarsh</span>
        </div>
        <div className="aside-copy">
          <h2>Teacher and administration portal</h2>
          <p>Sign in with your account to access your dashboard.</p>
        </div>
      </aside>

      {/* Right: login form */}
      <main className="auth-main">
        <div className="auth-card">
          <div className="logo logo-mobile">
            <LogoMark />
            <span className="logo-text">Utkarsh</span>
          </div>

          <h1>Welcome back</h1>
          <p className="auth-sub">
            Sign in as {isAdmin ? 'administration' : 'a teacher'} to continue
          </p>

          {/* Switch between the two login types */}
          <div className={isAdmin ? 'switch is-admin' : 'switch'}>
            <span className="switch-thumb" />
            <button
              type="button"
              className={!isAdmin ? 'switch-btn active' : 'switch-btn'}
              onClick={() => setRole('teacher')}
            >
              Teacher
            </button>
            <button
              type="button"
              className={isAdmin ? 'switch-btn active' : 'switch-btn'}
              onClick={() => setRole('administration')}
            >
              Administration
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
              />
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="password-wrap">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="show-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {error && <div className="error">{error}</div>}

            <button type="submit" className="primary-btn" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default Login;