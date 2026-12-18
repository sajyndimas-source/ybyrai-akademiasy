import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { findUser, setSession } from '../data/db';

export default function Login() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = findUser(login, password);
    if (!user) {
      // Пайдаланушы базада жоқ — жасырын бетке жібереміз
      navigate('/tirkelmegen');
      return;
    }
    setSession(user);
    navigate('/bağalar');
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h2>Тіркелу</h2>
        <p className="hint">Жүйеге кіру үшін логин мен құпиясөзді енгізіңіз</p>
        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor="login">Логин</label>
            <input
              id="login"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              placeholder="мысалы: teacher1"
              autoComplete="username"
            />
          </div>
          <div className="field">
            <label htmlFor="password">Құпиясөз</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="•••••"
              autoComplete="current-password"
            />
          </div>
          <button className="btn" type="submit" style={{ width: '100%' }}>
            Кіру
          </button>
        </form>
        <p className="hint" style={{ marginTop: 18 }}>
          Сынақ: teacher1 / 12345 (мұғалім), student1 / 12345 (оқушы),
          admin / admin123
        </p>
      </div>
    </div>
  );
}
