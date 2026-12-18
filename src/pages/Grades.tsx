import { Link } from 'react-router-dom';
import { getDB, getSession, groupAverage } from '../data/db';

export default function Grades() {
  const db = getDB();
  const user = getSession();

  const groups =
    user?.role === 'student'
      ? db.groups.filter((g) => g.id === user.groupId)
      : db.groups;

  return (
    <section className="section container">
      <h2 className="section-title">Бағалар — Топтар</h2>
      <p className="section-sub">
        Топты таңдап, айлық тест бағаларын көріңіз
      </p>
      <div className="grid">
        {groups.map((g) => {
          const teacher = db.users.find((u) => u.login === g.teacherId);
          const avg = groupAverage(g.id);
          return (
            <Link to={`/bağalar/${g.id}`} key={g.id} style={{ display: 'block' }}>
              <div className="card">
                <div className="group-row">
                  <div>
                    <span className="tag">{g.subject}</span>
                    <h3 style={{ marginTop: 8 }}>{g.name}</h3>
                  </div>
                  <div className="grade-cell" style={{ fontSize: '1.4rem' }}>
                    {avg !== null ? avg : '—'}
                  </div>
                </div>
                <div className="group-meta" style={{ marginTop: 10 }}>
                  Мұғалім: {teacher?.name ?? '—'}
                </div>
                <div className="group-meta">{g.schedule}{g.klass ? ` · ${g.klass}` : ''}</div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
