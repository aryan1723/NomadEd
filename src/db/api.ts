import { supabase } from './supabase';
import type {
  Profile,
  Lecture,
  Ebook,
  Quiz,
  QuizQuestion,
  QuizResult,
  LectureCompletion,
  EbookReading,
  Note,
  Todo,
  StudySession,
  AdminRemark,
  ProgressStats,
} from '@/types/types';

// Profile APIs
export const getProfile = async (userId: string): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const updateProfile = async (
  userId: string,
  updates: Partial<Profile>
): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const getAllProfiles = async (): Promise<Profile[]> => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const updateUserRole = async (
  userId: string,
  role: 'student' | 'admin'
): Promise<void> => {
  const { error } = await supabase
    .from('profiles')
    .update({ role })
    .eq('id', userId);

  if (error) throw error;
};

export const deleteUser = async (userId: string): Promise<void> => {
  // Use RPC function to delete auth user (which cascades to profile)
  const { error } = await supabase.rpc('delete_auth_user', {
    user_id: userId,
  });

  if (error) {
    console.error('Failed to delete user:', error);
    throw new Error(error.message || 'Failed to delete user');
  }
};

// Lecture APIs
export const getAllLectures = async (): Promise<Lecture[]> => {
  const { data, error } = await supabase
    .from('lectures')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createLecture = async (
  lecture: Omit<Lecture, 'id' | 'created_at' | 'updated_at'>
): Promise<Lecture | null> => {
  const { data, error } = await supabase
    .from('lectures')
    .insert(lecture)
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const updateLecture = async (
  id: string,
  updates: Partial<Lecture>
): Promise<Lecture | null> => {
  const { data, error } = await supabase
    .from('lectures')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const deleteLecture = async (id: string): Promise<void> => {
  const { error } = await supabase.from('lectures').delete().eq('id', id);
  if (error) throw error;
};

// Lecture Completion APIs
export const markLectureComplete = async (
  userId: string,
  lectureId: string,
  studyDuration: number = 1800 // Default 30 minutes in seconds
): Promise<void> => {
  const { error } = await supabase
    .from('lecture_completions')
    .insert({ user_id: userId, lecture_id: lectureId });

  if (error && error.code !== '23505') throw error; // Ignore duplicate errors
  
  // Create a study session when lecture is completed
  if (!error || error.code === '23505') {
    try {
      await createStudySession({
        user_id: userId,
        duration: studyDuration,
        session_date: new Date().toISOString().split('T')[0],
      });
    } catch (sessionError) {
      // Don't fail the completion if session creation fails
      console.error('Failed to create study session:', sessionError);
    }
  }
};

export const getLectureCompletions = async (
  userId: string
): Promise<LectureCompletion[]> => {
  const { data, error } = await supabase
    .from('lecture_completions')
    .select('*')
    .eq('user_id', userId);

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getAllLectureCompletions = async (): Promise<LectureCompletion[]> => {
  const { data, error } = await supabase
    .from('lecture_completions')
    .select('*')
    .order('completed_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// Ebook APIs
export const getAllEbooks = async (): Promise<Ebook[]> => {
  const { data, error } = await supabase
    .from('ebooks')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createEbook = async (
  ebook: Omit<Ebook, 'id' | 'created_at' | 'updated_at'>
): Promise<Ebook | null> => {
  const { data, error } = await supabase
    .from('ebooks')
    .insert(ebook)
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const updateEbook = async (
  id: string,
  updates: Partial<Ebook>
): Promise<Ebook | null> => {
  const { data, error } = await supabase
    .from('ebooks')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const deleteEbook = async (id: string): Promise<void> => {
  const { error } = await supabase.from('ebooks').delete().eq('id', id);
  if (error) throw error;
};

// Ebook Reading APIs
export const markEbookRead = async (
  userId: string,
  ebookId: string
): Promise<void> => {
  const { error } = await supabase
    .from('ebook_readings')
    .insert({ user_id: userId, ebook_id: ebookId });

  if (error && error.code !== '23505') throw error; // Ignore duplicate errors
};

export const getEbookReadings = async (
  userId: string
): Promise<EbookReading[]> => {
  const { data, error } = await supabase
    .from('ebook_readings')
    .select('*')
    .eq('user_id', userId);

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getAllEbookReadings = async (): Promise<EbookReading[]> => {
  const { data, error } = await supabase
    .from('ebook_readings')
    .select('*')
    .order('read_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// Quiz APIs
export const getAllQuizzes = async (): Promise<Quiz[]> => {
  const { data, error } = await supabase
    .from('quizzes')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createQuiz = async (
  quiz: Omit<Quiz, 'id' | 'created_at' | 'updated_at'>
): Promise<Quiz | null> => {
  const { data, error } = await supabase
    .from('quizzes')
    .insert(quiz)
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const deleteQuiz = async (id: string): Promise<void> => {
  const { error } = await supabase.from('quizzes').delete().eq('id', id);
  if (error) throw error;
};

// Quiz Question APIs
export const getQuizQuestions = async (
  quizId: string
): Promise<QuizQuestion[]> => {
  const { data, error } = await supabase
    .from('quiz_questions')
    .select('*')
    .eq('quiz_id', quizId)
    .order('order_index', { ascending: true });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createQuizQuestion = async (
  question: Omit<QuizQuestion, 'id' | 'created_at'>
): Promise<QuizQuestion | null> => {
  const { data, error } = await supabase
    .from('quiz_questions')
    .insert(question)
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const deleteQuizQuestion = async (id: string): Promise<void> => {
  const { error } = await supabase.from('quiz_questions').delete().eq('id', id);
  if (error) throw error;
};

// Quiz Result APIs
export const submitQuizResult = async (
  result: Omit<QuizResult, 'id' | 'completed_at'>
): Promise<QuizResult | null> => {
  const { data, error } = await supabase
    .from('quiz_results')
    .insert(result)
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const getQuizResults = async (userId: string): Promise<QuizResult[]> => {
  const { data, error } = await supabase
    .from('quiz_results')
    .select('*')
    .eq('user_id', userId)
    .order('completed_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getAllQuizResults = async (): Promise<QuizResult[]> => {
  const { data, error } = await supabase
    .from('quiz_results')
    .select('*')
    .order('completed_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// Note APIs
export const getNotes = async (userId: string): Promise<Note[]> => {
  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createNote = async (
  note: Omit<Note, 'id' | 'created_at' | 'updated_at'>
): Promise<Note | null> => {
  const { data, error } = await supabase
    .from('notes')
    .insert(note)
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const updateNote = async (
  id: string,
  updates: Partial<Note>
): Promise<Note | null> => {
  const { data, error } = await supabase
    .from('notes')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const deleteNote = async (id: string): Promise<void> => {
  const { error } = await supabase.from('notes').delete().eq('id', id);
  if (error) throw error;
};

// Todo APIs
export const getTodos = async (userId: string): Promise<Todo[]> => {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createTodo = async (
  todo: Omit<Todo, 'id' | 'created_at' | 'updated_at'>
): Promise<Todo | null> => {
  const { data, error } = await supabase
    .from('todos')
    .insert(todo)
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const updateTodo = async (
  id: string,
  updates: Partial<Todo>
): Promise<Todo | null> => {
  const { data, error } = await supabase
    .from('todos')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const deleteTodo = async (id: string): Promise<void> => {
  const { error } = await supabase.from('todos').delete().eq('id', id);
  if (error) throw error;
};

// Study Session APIs
export const createStudySession = async (
  session: Omit<StudySession, 'id' | 'created_at'>
): Promise<StudySession | null> => {
  const { data, error } = await supabase
    .from('study_sessions')
    .insert(session)
    .select()
    .maybeSingle();

  if (error) throw error;
  return data;
};

export const getStudySessions = async (
  userId: string
): Promise<StudySession[]> => {
  const { data, error } = await supabase
    .from('study_sessions')
    .select('*')
    .eq('user_id', userId)
    .order('session_date', { ascending: false });

  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const deleteUserStudySessions = async (userId: string): Promise<void> => {
  const { error } = await supabase
    .from('study_sessions')
    .delete()
    .eq('user_id', userId);
  
  if (error) {
    console.error('Delete study sessions error:', error);
    throw new Error(`Failed to delete study sessions: ${error.message}`);
  }
};

// Reset all user progress data (study sessions, completions, quiz results)
export const resetAllUserProgress = async (userId: string): Promise<void> => {
  console.log('Resetting progress for user:', userId);
  
  // Delete in parallel for better performance
  const [sessionsResult, lecturesResult, ebooksResult, quizzesResult] = await Promise.allSettled([
    supabase.from('study_sessions').delete().eq('user_id', userId),
    supabase.from('lecture_completions').delete().eq('user_id', userId),
    supabase.from('ebook_readings').delete().eq('user_id', userId),
    supabase.from('quiz_results').delete().eq('user_id', userId),
  ]);

  // Check for errors and log results
  const errors = [];
  
  if (sessionsResult.status === 'fulfilled') {
    if (sessionsResult.value.error) {
      console.error('Study sessions delete error:', sessionsResult.value.error);
      errors.push(`Study sessions: ${sessionsResult.value.error.message}`);
    } else {
      console.log('Study sessions deleted successfully');
    }
  }
  
  if (lecturesResult.status === 'fulfilled') {
    if (lecturesResult.value.error) {
      console.error('Lecture completions delete error:', lecturesResult.value.error);
      errors.push(`Lecture completions: ${lecturesResult.value.error.message}`);
    } else {
      console.log('Lecture completions deleted successfully');
    }
  }
  
  if (ebooksResult.status === 'fulfilled') {
    if (ebooksResult.value.error) {
      console.error('Ebook readings delete error:', ebooksResult.value.error);
      errors.push(`Ebook readings: ${ebooksResult.value.error.message}`);
    } else {
      console.log('Ebook readings deleted successfully');
    }
  }
  
  if (quizzesResult.status === 'fulfilled') {
    if (quizzesResult.value.error) {
      console.error('Quiz results delete error:', quizzesResult.value.error);
      errors.push(`Quiz results: ${quizzesResult.value.error.message}`);
    } else {
      console.log('Quiz results deleted successfully');
    }
  }

  if (errors.length > 0) {
    console.error('Reset progress errors:', errors);
    throw new Error(`Failed to reset progress: ${errors.join(', ')}`);
  }
  
  console.log('All progress data reset successfully for user:', userId);
};

// Admin Remark APIs
export const createAdminRemark = async (
  remark: Omit<AdminRemark, 'id' | 'created_at' | 'read'>
): Promise<AdminRemark | null> => {
  // Don't send 'read' field - let database default handle it
  const { data, error } = await supabase
    .from('admin_remarks')
    .insert({
      user_id: remark.user_id,
      admin_id: remark.admin_id,
      remark: remark.remark,
    })
    .select()
    .single();

  if (error) {
    console.error('Create admin remark error:', error);
    throw new Error(`Failed to create remark: ${error.message}`);
  }
  
  return data;
};

export const getAdminRemarks = async (userId: string): Promise<AdminRemark[]> => {
  console.log('🔍 Getting admin remarks for user:', userId);
  
  // First, try with joins
  let { data, error } = await supabase
    .from('admin_remarks')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false});

  if (error) {
    console.error('❌ Get admin remarks error:', error);
    console.error('❌ Error details:', JSON.stringify(error, null, 2));
    throw error;
  }
  
  console.log('✅ Admin remarks retrieved:', data?.length || 0, 'remarks');
  console.log('📝 Remarks data:', JSON.stringify(data, null, 2));
  return Array.isArray(data) ? data : [];
};

export const getUnreadRemarksCount = async (userId: string): Promise<number> => {
  const { count, error } = await supabase
    .from('admin_remarks')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('read', false);

  if (error) throw error;
  return count || 0;
};

export const markRemarkAsRead = async (remarkId: string): Promise<void> => {
  const { error } = await supabase
    .from('admin_remarks')
    .update({ read: true })
    .eq('id', remarkId);

  if (error) throw error;
};

export const markAllRemarksAsRead = async (userId: string): Promise<void> => {
  const { error } = await supabase
    .from('admin_remarks')
    .update({ read: true })
    .eq('user_id', userId)
    .eq('read', false);

  if (error) throw error;
};

// Get all remarks sent by an admin
export const getAllAdminRemarks = async (adminId: string): Promise<AdminRemark[]> => {
  const { data, error } = await supabase
    .from('admin_remarks')
    .select('*')
    .eq('admin_id', adminId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Get all admin remarks error:', error);
    throw error;
  }

  // Fetch usernames separately to avoid foreign key issues
  if (!data || data.length === 0) return [];

  const userIds = [...new Set(data.map(r => r.user_id))];
  const { data: profiles } = await supabase
    .from('profiles')
    .select('id, username')
    .in('id', userIds);

  const usernameMap = new Map(profiles?.map(p => [p.id, p.username]) || []);

  return data.map(remark => ({
    ...remark,
    user_username: usernameMap.get(remark.user_id) || null
  }));
};

// Update an admin remark
export const updateAdminRemark = async (remarkId: string, newText: string): Promise<void> => {
  const { error } = await supabase
    .from('admin_remarks')
    .update({ remark: newText })
    .eq('id', remarkId);

  if (error) {
    console.error('Update admin remark error:', error);
    throw error;
  }
};

// Delete an admin remark
export const deleteAdminRemark = async (remarkId: string): Promise<void> => {
  const { error } = await supabase
    .from('admin_remarks')
    .delete()
    .eq('id', remarkId);

  if (error) {
    console.error('Delete admin remark error:', error);
    throw error;
  }
};

// Progress Stats API
export const getProgressStats = async (
  userId: string
): Promise<ProgressStats> => {
  const [
    lectures,
    completions,
    ebooks,
    readings,
    quizzes,
    results,
    notes,
    todos,
    sessions,
  ] = await Promise.all([
    getAllLectures(),
    getLectureCompletions(userId),
    getAllEbooks(),
    getEbookReadings(userId),
    getAllQuizzes(),
    getQuizResults(userId),
    getNotes(userId),
    getTodos(userId),
    getStudySessions(userId),
  ]);

  const completedTodos = todos.filter((t) => t.completed).length;
  const totalStudyTime = sessions.reduce((sum, s) => sum + s.duration, 0);

  // Calculate streak
  const sortedSessions = sessions.sort(
    (a, b) =>
      new Date(b.session_date).getTime() - new Date(a.session_date).getTime()
  );
  let currentStreak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < sortedSessions.length; i++) {
    const sessionDate = new Date(sortedSessions[i].session_date);
    sessionDate.setHours(0, 0, 0, 0);
    const expectedDate = new Date(today);
    expectedDate.setDate(today.getDate() - i);
    expectedDate.setHours(0, 0, 0, 0);

    if (sessionDate.getTime() === expectedDate.getTime()) {
      currentStreak++;
    } else {
      break;
    }
  }

  const averageQuizScore =
    results.length > 0
      ? results.reduce((sum, r) => sum + (r.score / r.total_questions) * 100, 0) /
        results.length
      : 0;

  return {
    totalLectures: lectures.length,
    completedLectures: completions.length,
    totalEbooks: ebooks.length,
    readEbooks: readings.length,
    totalQuizzes: quizzes.length,
    completedQuizzes: results.length,
    averageQuizScore: Math.round(averageQuizScore),
    totalStudyTime,
    currentStreak,
    totalNotes: notes.length,
    completedTodos,
    totalTodos: todos.length,
  };
};

// Storage APIs
export const uploadFile = async (
  bucket: string,
  path: string,
  file: File
): Promise<string> => {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) throw error;

  const {
    data: { publicUrl },
  } = supabase.storage.from(bucket).getPublicUrl(data.path);

  return publicUrl;
};

export const deleteFile = async (
  bucket: string,
  path: string
): Promise<void> => {
  const { error } = await supabase.storage.from(bucket).remove([path]);
  if (error) throw error;
};
