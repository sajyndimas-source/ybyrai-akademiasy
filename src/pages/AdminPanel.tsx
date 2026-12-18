import { useState } from 'react';
import { addNews, addStudent, addGroup, getDB } from '../data/db';

const inputStyle = {
  width: '100%',
  padding: '12px 14px',
  border: '2px solid var(--yellow-200)',
  borderRadius: 12,
  fontSize: '1rem',
  background: 'var(--yellow-50)',
};

const cardStyle = {
  background: '#fff',
  borderRadius: 16,
  padding: 28,
  boxShadow: '0 4px 16px rgba(217,119,6,0.12)',
  border: '1px solid var(--yellow-200)',
};

type Tab = 'news' | 'student' | 'group';

const TABS: { id: Tab; label: string }[] = [
  { id: 'news', label: 'Жаңалық қосу' },
  { id: 'student', label: 'Оқушы қосу' },
  { id: 'group', label: 'Жаңа топ ашу' },
];

export default function AdminPanel() {
  const db = getDB();
  const [, force] = useState(0);
  const refresh = () => force((x) => x + 1);
  const [tab, setTab] = useState<Tab>('news');

  // News form
  const [nTitle, setNTitle] = useState('');
  const [nText, setNText] = useState('');
  const [nTag, setNTag] = useState('Жаңалық');
  const [nMsg, setNMsg] = useState('');

  // Student form
  const [sName, setSName] = useState('');
  const [sBirth, setSBirth] = useState('');
  const [sGroup, setSGroup] = useState(db.groups[0]?.id ?? '');
  const [sMsg, setSMsg] = useState('');

  // Group form
  const [gName, setGName] = useState('');
  const [gKlass, setGKlass] = useState('');
  const [gSubject, setGSubject] = useState('');
  const [gTeacher, setGTeacher] = useState('');
  const [gSchedule, setGSchedule] = useState('');
  const [gMsg, setGMsg] = useState('');

  const teachers = db.users.filter((u) => u.role === 'teacher' || u.role === 'admin');

  const submitNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nTitle.trim() || !nText.trim()) return;
    addNews({
      title: nTitle.trim(),
      text: nText.trim(),
      tag: nTag,
      date: new Date().toISOString().slice(0, 10),
    });
    setNTitle(''); setNText(''); setNMsg('Жаңалық қосылды ✓'); refresh();
  };

  const submitStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sName.trim() || !sGroup) return;
    const by = sBirth.trim() ? Number(sBirth) : undefined;
    addStudent(sName.trim(), sGroup, by && !Number.isNaN(by) ? by : undefined);
    setSName(''); setSBirth(''); setSMsg('Оқушы қосылды ✓'); refresh();
  };

  const submitGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gName.trim() || !gSubject.trim() || !gTeacher) return;
    addGroup({
      name: gName.trim(),
      klass: gKlass.trim() || undefined,
      subject: gSubject.trim(),
      teacherId: gTeacher,
      schedule: gSchedule.trim(),
    });
    setGName(''); setGKlass(''); setGSubject(''); setGSchedule('');
    setGMsg('Топ қосылды ✓'); refresh();
  };

  return (
    <section className="section container">
      <h2 className="section-title">Ақпарат қосу</h2>
      <p className="section-sub">Басқару панелі — не қосқыңыз келеді?</p>

      {/* Three choices */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 28 }}>
        {TABS.map((t) => (
          <button
            key={t.id}
            className={tab === t.id ? 'btn' : 'btn secondary'}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: 560 }}>
        {tab === 'news' && (
          <form onSubmit={submitNews} style={cardStyle}>
            <h3 style={{ marginBottom: 16, color: '#78350f' }}>Жаңалық қосу</h3>
            <p style={{ fontSize: '0.85rem', color: '#78716c', marginBottom: 16 }}>
              Жазылған жаңалық «Жаңалықтар» вкладкасында жарияланады
            </p>
            <div className="field">
              <label>Тақырып</label>
              <input style={inputStyle} value={nTitle} onChange={(e) => setNTitle(e.target.value)} />
            </div>
            <div className="field">
              <label>Мәтін</label>
              <textarea style={{ ...inputStyle, minHeight: 110 }} value={nText} onChange={(e) => setNText(e.target.value)} />
            </div>
            <div className="field">
              <label>Тег</label>
              <select style={inputStyle} value={nTag} onChange={(e) => setNTag(e.target.value)}>
                <option>Жаңалық</option>
                <option>Жетістік</option>
                <option>Жарнама</option>
                <option>Технология</option>
              </select>
            </div>
            {nMsg && <p style={{ color: '#16a34a', fontSize: '0.85rem', marginBottom: 10 }}>{nMsg}</p>}
            <button className="btn" type="submit">Жариялау</button>
          </form>
        )}

        {tab === 'student' && (
          <form onSubmit={submitStudent} style={cardStyle}>
            <h3 style={{ marginBottom: 16, color: '#78350f' }}>Оқушы қосу</h3>
            <div className="field">
              <label>Аты-жөні</label>
              <input style={inputStyle} value={sName} onChange={(e) => setSName(e.target.value)} placeholder="Мысалы: Айгерім Нұрланқызы" />
            </div>
            <div className="field">
              <label>Туған жылы</label>
              <input style={inputStyle} type="number" value={sBirth} onChange={(e) => setSBirth(e.target.value)} placeholder="2010" min={1990} max={2020} />
            </div>
            <div className="field">
              <label>Топ</label>
              <select style={inputStyle} value={sGroup} onChange={(e) => setSGroup(e.target.value)}>
                {db.groups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}{g.klass ? ` (${g.klass})` : ''}
                  </option>
                ))}
              </select>
            </div>
            {sMsg && <p style={{ color: '#16a34a', fontSize: '0.85rem', marginBottom: 10 }}>{sMsg}</p>}
            <button className="btn" type="submit">Қосу</button>
          </form>
        )}

        {tab === 'group' && (
          <form onSubmit={submitGroup} style={cardStyle}>
            <h3 style={{ marginBottom: 16, color: '#78350f' }}>Жаңа топ ашу</h3>
            <div className="field">
              <label>Топтың аты</label>
              <input style={inputStyle} value={gName} onChange={(e) => setGName(e.target.value)} placeholder="13-PY-1 тобы" />
            </div>
            <div className="field">
              <label>Қай сыныптарға арналған</label>
              <input style={inputStyle} value={gKlass} onChange={(e) => setGKlass(e.target.value)} placeholder="10–11 сынып" />
            </div>
            <div className="field">
              <label>Пән</label>
              <input style={inputStyle} value={gSubject} onChange={(e) => setGSubject(e.target.value)} placeholder="Python программалау" />
            </div>
            <div className="field">
              <label>Мұғалім</label>
              <select style={inputStyle} value={gTeacher} onChange={(e) => setGTeacher(e.target.value)}>
                <option value="">— таңдаңыз —</option>
                {teachers.map((u) => (
                  <option key={u.login} value={u.login}>{u.name}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Кесте</label>
              <input style={inputStyle} value={gSchedule} onChange={(e) => setGSchedule(e.target.value)} placeholder="Сенбі 10:00" />
            </div>
            {gMsg && <p style={{ color: '#16a34a', fontSize: '0.85rem', marginBottom: 10 }}>{gMsg}</p>}
            <button className="btn" type="submit">Топ ашу</button>
          </form>
        )}
      </div>
    </section>
  );
}
