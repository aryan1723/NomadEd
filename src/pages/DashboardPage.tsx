import { useEffect, useState, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import StudentLayout from '@/components/layouts/StudentLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import {
  BookOpen,
  Video,
  ClipboardCheck,
  Flame,
  Clock,
  CheckCircle2,
  ListTodo,
  StickyNote,
  Trophy,
  Target,
  TrendingUp,
  Calendar,
  Award,
  Zap,
} from 'lucide-react';
import * as api from '@/db/api';
import type { ProgressStats } from '@/types/types';
import TodoList from '@/components/TodoList';
import Chatbot from '@/components/Chatbot';
import LanguageTranslator from '@/components/LanguageTranslator';
import StudyTimer from '@/components/StudyTimer';

export default function DashboardPage() {
  const { profile } = useAuth();
  const [stats, setStats] = useState<ProgressStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (profile?.id) {
      loadData();
    }
  }, [profile?.id]);

  const loadData = useCallback(async () => {
    if (!profile?.id) return;

    console.log('📊 Dashboard loading data for user:', profile.id, 'Username:', profile.username);
    
    try {
      setLoading(true);
      const statsData = await api.getProgressStats(profile.id);
      setStats(statsData);
      console.log('📊 Dashboard loaded.');
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }, [profile?.id]);

  const getStreakMessage = (streak: number): string => {
    if (streak === 0) return 'Start your streak today!';
    if (streak === 1) return 'Great start! Keep it up!';
    if (streak < 7) return 'Building momentum! 🔥';
    if (streak < 30) return 'On fire! Keep going! 🔥🔥';
    return 'Legendary streak! 🔥🔥🔥';
  };

  const getCompletionPercentage = (): number => {
    if (!stats) return 0;
    const total = stats.totalLectures + stats.totalEbooks + stats.totalQuizzes;
    const completed = stats.completedLectures + stats.readEbooks + stats.completedQuizzes;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  if (loading) {
    return (
      <StudentLayout>
        <div className="space-y-6">
          <Skeleton className="h-8 w-64 bg-muted" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-32 bg-muted" />
            ))}
          </div>
        </div>
      </StudentLayout>
    );
  }

  const completionPercentage = getCompletionPercentage();

  return (
    <StudentLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Welcome back, {profile?.username}!
          </h1>
          <p className="text-muted-foreground mt-1">
            {completionPercentage}% of your learning journey completed
          </p>
        </div>

        {/* Study Timer */}
        {profile?.id && (
          <StudyTimer userId={profile.id} onSessionComplete={loadData} />
        )}

        {/* Main Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Day Streak Card */}
          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Day Streak</CardTitle>
              <div className="relative">
                <Flame className="w-5 h-5 text-orange-500 animate-pulse" />
                {(stats?.currentStreak || 0) > 0 && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full animate-ping" />
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-500">
                {stats?.currentStreak || 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {getStreakMessage(stats?.currentStreak || 0)}
              </p>
              {(stats?.currentStreak || 0) >= 7 && (
                <Badge variant="secondary" className="mt-2">
                  <Trophy className="w-3 h-3 mr-1" />
                  Week Warrior
                </Badge>
              )}
            </CardContent>
          </Card>

          {/* Study Time Card */}
          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Study Time</CardTitle>
              <Clock className="w-5 h-5 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-500">
                {Math.floor((stats?.totalStudyTime || 0) / 3600)}h {Math.floor(((stats?.totalStudyTime || 0) % 3600) / 60)}m
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                All time study duration
              </p>
            </CardContent>
          </Card>

          {/* Completed Activities Card */}
          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-500">
                {(stats?.completedLectures || 0) +
                  (stats?.readEbooks || 0) +
                  (stats?.completedQuizzes || 0)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                total activities
              </p>
              <div className="flex gap-1 mt-2">
                <Badge variant="outline" className="text-xs">
                  <Video className="w-3 h-3 mr-1" />
                  {stats?.completedLectures || 0}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  <BookOpen className="w-3 h-3 mr-1" />
                  {stats?.readEbooks || 0}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  <ClipboardCheck className="w-3 h-3 mr-1" />
                  {stats?.completedQuizzes || 0}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Quiz Score Card */}
          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Quiz Score</CardTitle>
              <Award className="w-5 h-5 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-500">
                {stats?.averageQuizScore || 0}%
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                average score
              </p>
              {(stats?.averageQuizScore || 0) >= 80 && (
                <Badge variant="secondary" className="mt-2 bg-purple-500/10 text-purple-500">
                  <Zap className="w-3 h-3 mr-1" />
                  Excellent!
                </Badge>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Progress Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Video className="w-5 h-5 text-secondary" />
                Lectures Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Completed</span>
                <span className="font-medium">
                  {stats?.completedLectures || 0} / {stats?.totalLectures || 0}
                </span>
              </div>
              <Progress
                value={
                  stats?.totalLectures
                    ? ((stats.completedLectures || 0) / stats.totalLectures) * 100
                    : 0
                }
                className="h-2"
              />
              <p className="text-xs text-muted-foreground">
                {stats?.totalLectures && stats.completedLectures === stats.totalLectures
                  ? '🎉 All lectures completed!'
                  : `${(stats?.totalLectures || 0) - (stats?.completedLectures || 0)} remaining`}
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-secondary" />
                E-books Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Read</span>
                <span className="font-medium">
                  {stats?.readEbooks || 0} / {stats?.totalEbooks || 0}
                </span>
              </div>
              <Progress
                value={
                  stats?.totalEbooks
                    ? ((stats.readEbooks || 0) / stats.totalEbooks) * 100
                    : 0
                }
                className="h-2"
              />
              <p className="text-xs text-muted-foreground">
                {stats?.totalEbooks && stats.readEbooks === stats.totalEbooks
                  ? '📚 All books read!'
                  : `${(stats?.totalEbooks || 0) - (stats?.readEbooks || 0)} remaining`}
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-secondary" />
                Quizzes Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Completed</span>
                <span className="font-medium">
                  {stats?.completedQuizzes || 0} / {stats?.totalQuizzes || 0}
                </span>
              </div>
              <Progress
                value={
                  stats?.totalQuizzes
                    ? ((stats.completedQuizzes || 0) / stats.totalQuizzes) * 100
                    : 0
                }
                className="h-2"
              />
              <p className="text-xs text-muted-foreground">
                {stats?.totalQuizzes && stats.completedQuizzes === stats.totalQuizzes
                  ? '✅ All quizzes done!'
                  : `${(stats?.totalQuizzes || 0) - (stats?.completedQuizzes || 0)} remaining`}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats & Todo List */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Notes & Tasks Summary */}
          <div className="grid gap-4">
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <StickyNote className="w-5 h-5 text-secondary" />
                  Notes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold">{stats?.totalNotes || 0}</div>
                    <p className="text-sm text-muted-foreground">
                      notes created
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="text-xs">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Active
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ListTodo className="w-5 h-5 text-secondary" />
                  Tasks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold">
                      {stats?.completedTodos || 0} / {stats?.totalTodos || 0}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      tasks completed
                    </p>
                  </div>
                  <div className="text-right">
                    <Progress
                      value={
                        stats?.totalTodos
                          ? ((stats.completedTodos || 0) / stats.totalTodos) * 100
                          : 0
                      }
                      className="w-16 h-16"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Todo List with Real-time Updates */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-secondary" />
                My Tasks
              </CardTitle>
              <CardDescription>
                Manage your learning tasks and goals
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TodoList onUpdate={loadData} />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* AI Features - Chatbot and Translator */}
      <Chatbot />
      <LanguageTranslator />
    </StudentLayout>
  );
}
