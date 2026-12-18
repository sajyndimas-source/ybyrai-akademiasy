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
              user?.role === 'teacher' || user?.role === 'admin' ? (
                <TeacherGrades />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route
            path="/aqparatQosu"
            element={
              user?.role === 'admin' ? <AdminPanel /> : <Navigate to="/" replace />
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
