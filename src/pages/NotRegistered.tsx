import { Link } from 'react-router-dom';

export default function NotRegistered() {
  return (
    <div className="hidden-page">
      <div className="hidden-card">
        <div className="warn">⚠️</div>
        <h2>Тіркелмегенсіз</h2>
        <p>
          Сіз біздің курсымызға тіркелмегенсіз.
        </p>
        <div className="address">
          Курсқа (12 шағын район, 11а мекенжайы) бойынша келіп тіркеле аласыз
        </div>
        <Link to="/" className="back-link">
          ← Басты бетке оралу
        </Link>
      </div>
    </div>
  );
}
