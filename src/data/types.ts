export interface User {
  login: string;
  password: string;
  name: string;
  role: 'teacher' | 'student' | 'admin';
  groupId?: string;
}

export interface Student {
  id: string;
  name: string;
  groupId: string;
  birthYear?: number;
}

export interface Test {
  id: string;
  groupId: string;
  name: string;
  date: string;
}

export interface Group {
  id: string;
  name: string;
  subject: string;
  teacherId: string;
  schedule: string;
  klass?: string; // қай сыныптарға арналған, мыс. "10–11 сынып"
}

export interface NewsItem {
  id: string;
  title: string;
  text: string;
  date: string;
  tag: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
}
