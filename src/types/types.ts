// User and Profile types
export type UserRole = 'student' | 'admin';

export interface Profile {
  id: string;
  username: string;
  email: string | null;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

// Lecture types
export type VideoType = 'iframe' | 'upload';

export interface Lecture {
  id: string;
  title: string;
  description: string | null;
  video_type: VideoType;
  video_url: string;
  thumbnail_url: string | null;
  duration: number | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

// Ebook types
export interface Ebook {
  id: string;
  title: string;
  description: string | null;
  file_url: string;
  cover_url: string | null;
  file_size: number | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

// Quiz types
export interface Quiz {
  id: string;
  title: string;
  description: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface QuizQuestion {
  id: string;
  quiz_id: string;
  question: string;
  options: string[];
  correct_answer: number;
  order_index: number;
  created_at: string;
}

export interface QuizResult {
  id: string;
  user_id: string;
  quiz_id: string;
  score: number;
  total_questions: number;
  answers: number[];
  completed_at: string;
}

// Completion types
export interface LectureCompletion {
  id: string;
  user_id: string;
  lecture_id: string;
  completed_at: string;
}

export interface EbookReading {
  id: string;
  user_id: string;
  ebook_id: string;
  read_at: string;
}

// Note types
export interface Note {
  id: string;
  user_id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
}

// Todo types
export interface Todo {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  completed: boolean;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

// Study session types
export interface StudySession {
  id: string;
  user_id: string;
  duration: number;
  session_date: string;
  created_at: string;
}

// Admin remark types
export interface AdminRemark {
  id: string;
  user_id: string;
  admin_id: string;
  remark: string;
  read: boolean;
  created_at: string;
  user_username?: string | null; // For admin view - shows which student the remark is for
}

// Progress statistics
export interface ProgressStats {
  totalLectures: number;
  completedLectures: number;
  totalEbooks: number;
  readEbooks: number;
  totalQuizzes: number;
  completedQuizzes: number;
  averageQuizScore: number;
  totalStudyTime: number; // in seconds
  currentStreak: number; // days
  totalNotes: number;
  completedTodos: number;
  totalTodos: number;
}

// Local storage sync types
export interface SyncData {
  todos: Todo[];
  notes: Note[];
  studySessions: StudySession[];
  lastSyncTime: string;
}
