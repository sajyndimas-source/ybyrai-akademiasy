import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import News from './pages/News';
import Grades from './pages/Grades';
import GroupDetail from './pages/GroupDetail';
import Login from './pages/Login';
import NotRegistered from './pages/NotRegistered';
import TeacherGrades from './pages/TeacherGrades';
import AdminPanel from './pages/AdminPanel';
import { getSession } from './data/db';
import type { User } from './data/types';

function Guard({
  user,
  allow,
  children,
}: {
  user: User | null;
  allow: User['role'][];
  children: React.ReactNode;
}) {
  if (!user) return <Navigate to="/tirekew" replace />;
  if (!allow.includes(user.role)) {
    return (
      <section className="section container" style={{ textAlign: 'center', paddingTop: 80 }}>
        <h2 className="section-title">Қол жетімділік жоқ</h2>
        <p className="section-sub">Бұл бет тек рұқсаты бар пайдаланушыларға ашық.</p>
      </section>
    );
  }
  return <>{children}</>;
}

export default function App() {
  const user = getSession();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jańalykTar" element={<News />} />
          <Route path="/bağalar" element={<Grades />} />
          <Route path="/bağalar/:groupId" element={<GroupDetail />} />
          <Route
            path="/baghaQou"
            element={
              <Guard user={user} allow={['teacher', 'admin']}>
                <TeacherGrades />
              </Guard>
            }
          />
          <Route
            path="/aqparatQosu"
            element={
              <Guard user={user} allow={['admin']}>
                <AdminPanel />
              </Guard>
            }
          />
          <Route path="/tirekew" element={<Login />} />
          <Route path="/tirkelmegen" element={<NotRegistered />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
