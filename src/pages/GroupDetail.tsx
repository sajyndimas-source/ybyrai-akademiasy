import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getDB, getSession, setGrade, studentAverage } from '../data/db';

export default function GroupDetail() {
  const { groupId } = useParams();
  const db = getDB();
  const user = getSession();

  const group = db.groups.find((g) => g.id === groupId);
  const students = db.students.filter((s) => s.groupId === groupId);
  const tests = db.tests.filter((t) => t.groupId === groupId);

  const canEdit =
    user &&
    (user.role === 'admin' ||
      (user.role === 'teacher' && group.teacherId === user.login));

  const [, force] = useState(0);
  const refresh = () => force((x) => x + 1);

  if (!group) {
    return (
      <section className="section container">
        <p>Топ табылмады.</p>
        <Link to="/bağalar" className="back-link">
          ← Топтарға оралу
        </Link>
      </section>
    );
  }

  const teacher = db.users.find((u) => u.login === group.teacherId);
  const isStudentView = user?.role === 'student';

  return (
    <section className="section container">
      <Link to="/bağalar" className="back-link">
        ← Топтарға оралу
      </Link>
      <h2 className="section-title" style={{ marginTop: 12 }}>
        {group.name}
      </h2>
      <p className="section-sub">
        {group.subject} · Мұғалім: {teacher?.name ?? '—'} · {group.schedule}
        {canEdit ? ' · Бағаларды өзгерту үшін ұяшықтарды басыңыз' : ''}
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Оқушы</th>
              {tests.map((t) => (
                <th key={t.id} title={t.date}>
                  {t.name}
                </th>
              ))}
              <th>Орташа</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => {
              const avg = studentAverage(s.id);
              return (
                <tr key={s.id}>
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  {tests.map((t) => {
                    const val = db.grades[s.id]?.[t.id];
                    if (canEdit && !isStudentView) {
                      return (
                        <td key={t.id}>
                          <input
                            type="number"
                            min={0}
                            max={100}
                            defaultValue={val ?? ''}
                            placeholder="—"
                            onBlur={(e) => {
                              const raw = e.target.value;
                              const n = raw === '' ? null : Math.max(0, Math.min(100, Number(raw)));
                              setGrade(s.id, t.id, Number.isNaN(n) ? null : n);
                              refresh();
                            }}
                          />
                        </td>
                      );
                    }
                    return (
                      <td key={t.id} className={`grade-cell ${val != null && val < 70 ? 'low' : val != null && val >= 90 ? 'high' : ''}`}>
                        {val ?? '—'}
                      </td>
                    );
                  })}
                  <td className="grade-cell" style={{ fontSize: '1rem' }}>
                    {avg ?? '—'}
                  </td>
                </tr>
              );
            })}
            {students.length === 0 && (
              <tr>
                <td colSpan={tests.length + 2} style={{ textAlign: 'center', color: '#a8a29e' }}>
                  Бұл топта оқушылар жоқ
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
