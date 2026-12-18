import { getDB } from '../data/db';

export default function News() {
  const db = getDB();
  const news = [...db.news].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section className="section container">
      <h2 className="section-title">Жаңалықтар</h2>
      <p className="section-sub">Жамбыл облысы бойынша IT Академиялар жаңалықтары</p>
      <div className="grid">
        {news.map((n) => (
          <article className="card" key={n.id}>
            <span className="tag">{n.tag}</span>
            <h3>{n.title}</h3>
            <p>{n.text}</p>
            <div className="date">{n.date}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
