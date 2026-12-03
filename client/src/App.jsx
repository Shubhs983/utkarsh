import { useState, useEffect } from 'react';
import Login from './components/Login.jsx';
import TeacherDashboard from './components/TeacherDashboard.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';

function App() {
  const [user, setUser] = useState(null);        // who is logged in (null = nobody)
  const [checking, setChecking] = useState(true); // true while we check an old login

  // On page load: if a token was saved earlier, ask the backend if it is still valid.
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setChecking(false);
      return;
    }
    fetch('/api/me', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setUser(data))
      .catch(() => localStorage.removeItem('token'))
      .finally(() => setChecking(false));
  }, []);

  function handleLogin(token, loggedInUser) {
    localStorage.setItem('token', token);
    setUser(loggedInUser);
  }

  function handleLogout() {
    localStorage.removeItem('token');
    setUser(null);
  }

  if (checking) return <p className="loading">Loading...</p>;

  // Decide which screen to show
  if (!user) return <Login onLogin={handleLogin} />;
  if (user.role === 'teacher') return <TeacherDashboard user={user} onLogout={handleLogout} />;
  return <AdminDashboard user={user} onLogout={handleLogout} />;
}

export default App;