import { NavLink, useNavigate } from 'react-router-dom';
import { getSession, clearSession } from '../data/db';

export default function Header() {
  const user = getSession();
  const navigate = useNavigate();

  const links = [
    { to: '/', label: 'Басты бет', end: true },
    { to: '/jańalykTar', label: 'Жаңалықтар' },
    { to: '/bağalar', label: 'Бағалар' },
    ...(user?.role === 'teacher' || user?.role === 'admin'
      ? [{ to: '/baghaQou', label: 'Баға қою' }]
      : []),
    ...(user?.role === 'admin'
      ? [{ to: '/aqparatQosu', label: 'Ақпарат қосу' }]
      : []),
    { to: '/tirekew', label: 'Тіркелу' },
  ];

  return (
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="logo">
          Ybyrai <span>Akademiasy</span>
        </NavLink>
        <nav className="nav">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end ? true : undefined}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        {user ? (
          <button
            className="user-badge"
            onClick={() => {
              clearSession();
              navigate('/');
            }}
            title="Шығу"
          >
            {user.name}
          </button>
        ) : null}
      </div>
    </header>
  );
}
