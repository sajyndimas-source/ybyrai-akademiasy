import { useState } from 'react';
import { getDB, getSession, setGrade, studentAverage } from '../data/db';

export default function TeacherGrades() {
  const user = getSession();
  const db = getDB();

  const myGroups = db.groups.filter(
    (g) => user?.role === 'admin' || g.teacherId === user?.login
  );

  const [groupId, setGroupId] = useState(myGroups[0]?.id ?? '');
  const [, force] = useState(0);
  const refresh = () => force((x) => x + 1);

  const group = db.groups.find((g) => g.id === groupId);
  const students = db.students.filter((s) => s.groupId === groupId);
  const tests = db.tests.filter((t) => t.groupId === groupId);

  return (
    <section className="section container">
      <h2 className="section-title">Баға қою</h2>
      <p className="section-sub">Топты таңдап, айлық тест бағаларын енгізіңіз</p>

      <div className="field" style={{ maxWidth: 360, marginBottom: 24 }}>
        <label htmlFor="group-select">Топ</label>
        <select
          id="group-select"
          value={groupId}
          onChange={(e) => setGroupId(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 14px',
            border: '2px solid var(--yellow-200)',
            borderRadius: 12,
            fontSize: '1rem',
            background: 'var(--yellow-50)',
          }}
        >
          {myGroups.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name} — {g.subject}
            </option>
          ))}
        </select>
      </div>

      {group && (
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
      )}
    </section>
  );
}
