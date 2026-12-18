import type { Group, NewsItem, Student, Test, User } from './types';

const SEED = {
  users: [
    { login: 'admin', password: 'admin123', name: 'Әкімші', role: 'admin' as const },
    { login: 'teacher1', password: '12345', name: 'Айгерім Нұрланқызы', role: 'teacher' as const },
    { login: 'teacher2', password: '12345', name: 'Мейірбек Султанұлы', role: 'teacher' as const },
    { login: 'student1', password: '12345', name: 'Аружан Бекзатқызы', role: 'student' as const, groupId: 'g1' },
  ] as User[],

  groups: [
    { id: 'g1', name: '12-IT-1 тобы', subject: 'Python программалау', teacherId: 'teacher1', schedule: 'Сейсенбі, бейсенбі 16:00' },
    { id: 'g2', name: '12-IT-2 тобы', subject: 'JavaScript', teacherId: 'teacher2', schedule: 'Сенбі 10:00' },
    { id: 'g3', name: '11-MATH-1 тобы', subject: 'Математика', teacherId: 'teacher1', schedule: 'Дүйсенбі, бейсенбі 14:00' },
  ] as Group[],

  students: [
    { id: 's1', name: 'Аружан Бекзатқызы', groupId: 'g1' },
    { id: 's2', name: 'Данияр Сейдахметұлы', groupId: 'g1' },
    { id: 's3', name: 'Мадина Әлімқызы', groupId: 'g1' },
    { id: 's4', name: 'Ерлан Нұрбекұлы', groupId: 'g1' },
    { id: 's5', name: 'Салтанат Жұмабекқызы', groupId: 'g2' },
    { id: 's6', name: 'Тимур Қайратұлы', groupId: 'g2' },
    { id: 's7', name: 'Алина Ерболқызы', groupId: 'g2' },
    { id: 's8', name: 'Нұрлан Даулетұлы', groupId: 'g3' },
    { id: 's9', name: 'Гүлмира Төлегенқызы', groupId: 'g3' },
  ] as Student[],

  tests: [
    { id: 't1', groupId: 'g1', name: 'Айлық тест №1 (Қыркүйек)', date: '2025-09-27' },
    { id: 't2', groupId: 'g1', name: 'Айлық тест №2 (Қазан)', date: '2025-10-25' },
    { id: 't3', groupId: 'g1', name: 'Айлық тест №3 (Қараша)', date: '2025-11-29' },
    { id: 't4', groupId: 'g1', name: 'Айлық тест №4 (Желтоқсан)', date: '2025-12-20' },
    { id: 't5', groupId: 'g2', name: 'Айлық тест №1 (Қазан)', date: '2025-10-25' },
    { id: 't6', groupId: 'g2', name: 'Айлық тест №2 (Қараша)', date: '2025-11-29' },
    { id: 't7', groupId: 'g2', name: 'Айлық тест №3 (Желтоқсан)', date: '2025-12-20' },
    { id: 't8', groupId: 'g3', name: 'Айлық тест №1 (Қазан)', date: '2025-10-25' },
    { id: 't9', groupId: 'g3', name: 'Айлық тест №2 (Қараша)', date: '2025-11-29' },
  ] as Test[],

  grades: {
    s1: { t1: 92, t2: 95, t3: 98 },
    s2: { t1: 78, t2: 81 },
    s3: { t1: 88, t2: 90, t3: 93 },
    s4: { t1: 65, t2: 70, t3: 72 },
    s5: { t5: 85, t6: 89 },
    s6: { t5: 91, t6: 94 },
    s7: { t5: 60, t6: 63 },
    s8: { t8: 76, t9: 80 },
    s9: { t8: 83, t9: 86 },
  } as Record<string, Record<string, number | null>>,

  news: [
    {
      id: 'n1',
      title: 'Жамбыл облысында IT Академиялар желісі кеңейіп барады',
      text: 'Жамбыл облысы бойынша «Ybyrai Akademiasy» желісі Тараз, Қаратау, Талдықорған қалаларында жаңа филиалдарын ашуда. Облыстағы Академия саны 12-ден 23-ке дейін өсті. Жаңа кампустарда компьютер сыныбтары, робототехника-зертханалары және олимпиадаларға дайындық орталықтары жұмыс істейді.',
      date: '2025-12-10',
      tag: 'Жаңалық',
    },
    {
      id: 'n2',
      title: 'Тараздағы оқушы аймақтық олимпиадада 185 балл жинады',
      text: '«Ybyrai Akademiasy» 12-IT тобының оқушысы Аружан Бекзатқызы облыстық «Жас кодер» олимпиадасында 185 балл жинап, 1-орын болды. Айлық тесттердегі орташа бағасы 95-тен асады. Оқушы жақын арада республикалық сайыста өкіл ретінде қатысады.',
      date: '2025-12-05',
      tag: 'Жетістік',
    },
    {
      id: 'n3',
      title: '2026 жылға топтар жинауда',
      text: '2026 оқу жылына «Python программалау», «JavaScript», «Деректер талдау» және «Робототехника» бағыттары бойынша топтар жинауда. Топтар 8–12 сынып оқушыларын қабылдайды. Өтінім қалдыру үшін Академия мекенжайына келіңіз немесе сайт арқылы тіркеліңіз.',
      date: '2025-11-28',
      tag: 'Жарнама',
    },
    {
      id: 'n4',
      title: 'Мұғалімдер айлық тесттерді жаңарту мүмкіндігі',
      text: 'Бағалар бөлімінде мұғалімдер айлық тест кестесін өздері толтырады. Оқушылар мен ата-аналар бағаны онлайн көре алады. Жаңа платформаның келесі нұсқасы 2026 қаңтарда іске қосылады.',
      date: '2025-11-15',
      tag: 'Технология',
    },
  ] as NewsItem[],

  heroSlides: [
    {
      id: 'h1',
      badge: 'Жетістік',
      title: 'Ең жақсы оқушы — 185 балл',
      subtitle: 'Аружан Бекзатқызы облыстық олимпиадада 1-орын алды.',
    },
    {
      id: 'h2',
      badge: 'Жаңалық',
      title: 'Жамбыл облысында 23 Академия жұмыс істейді',
      subtitle: 'Тараз, Қаратау және Талдықорғанда жаңа кампустар ашылды.',
    },
    {
      id: 'h3',
      badge: 'Жарнама',
      title: '2026 жылға топтар жинауда',
      subtitle: 'Python, JavaScript, Робототехника — жаңа сыныптар.',
    },
    {
      id: 'h4',
      badge: 'Жеңілдік',
      title: 'Жаңа жыл жеңілдігі — 20%',
      subtitle: 'Барлық жаңа топтарға жаңа жыл басталғанға дейін 20% жеңілдік.',
    },
    {
      id: 'h5',
      badge: 'Жетістік',
      title: 'Облыста 23 Академия жұмыс істейді',
      subtitle: 'Тараз, Қаратау және Талдықорғанда жаңа кампустар ашылды.',
    },
  ],
};

const DB_KEY = 'ybyrai_db_v1';
const SESSION_KEY = 'ybyrai_session';

function load<T>(key: string, seed: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    /* ignore */
  }
  localStorage.setItem(key, JSON.stringify(seed));
  return seed;
}

interface DB {
  users: User[];
  groups: Group[];
  students: Student[];
  tests: Test[];
  grades: Record<string, Record<string, number | null>>;
  news: NewsItem[];
  heroSlides: typeof SEED.heroSlides;
}

export function getDB(): DB {
  const db = load<DB>(DB_KEY, SEED as unknown as DB);
  db.heroSlides = db.heroSlides ?? SEED.heroSlides;
  return db;
}

export function saveDB(db: DB) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

export function findUser(login: string, password: string): User | null {
  const db = getDB();
  return db.users.find((u) => u.login === login.trim() && u.password === password) ?? null;
}

export function setSession(user: User) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function getSession(): User | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function setGrade(studentId: string, testId: string, value: number | null) {
  const db = getDB();
  if (!db.grades[studentId]) db.grades[studentId] = {};
  if (value === null) delete db.grades[studentId][testId];
  else db.grades[studentId][testId] = value;
  saveDB(db);
}

export function groupAverage(groupId: string): number | null {
  const db = getDB();
  const students = db.students.filter((s) => s.groupId === groupId);
  const tests = db.tests.filter((t) => t.groupId === groupId);
  const vals: number[] = [];
  students.forEach((s) =>
    tests.forEach((t) => {
      const g = db.grades[s.id]?.[t.id];
      if (typeof g === 'number') vals.push(g);
    })
  );
  if (!vals.length) return null;
  return Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10;
}

export function studentAverage(studentId: string): number | null {
  const db = getDB();
  const vals = Object.values(db.grades[studentId] ?? {}).filter(
    (v): v is number => typeof v === 'number'
  );
  if (!vals.length) return null;
  return Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10;
}

// ---------- Admin helpers ----------

export function addNews(item: Omit<NewsItem, 'id'>) {
  const db = getDB();
  db.news.push({ ...item, id: 'n' + Date.now() });
  saveDB(db);
}

export function addStudent(name: string, groupId: string, birthYear?: number) {
  const db = getDB();
  db.students.push({ id: 's' + Date.now(), name, groupId, birthYear });
  saveDB(db);
}

export function addTest(groupId: string, name: string, date: string) {
  const db = getDB();
  db.tests.push({ id: 't' + Date.now(), groupId, name, date });
  saveDB(db);
}

export function addUser(u: Omit<User, 'login' | 'password'> & { login: string; password: string }) {
  const db = getDB();
  if (db.users.some((x) => x.login === u.login.trim())) return false;
  db.users.push(u);
  saveDB(db);
  return true;
}

export function addGroup(g: Omit<Group, 'id'>) {
  const db = getDB();
  db.groups.push({ ...g, id: 'g' + Date.now() });
  saveDB(db);
}
