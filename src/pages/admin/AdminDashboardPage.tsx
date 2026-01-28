import { useEffect, useState } from 'react';
import AdminLayout from '@/components/layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import {
  Users,
  Video,
  BookOpen,
  ClipboardList,
  TrendingUp,
} from 'lucide-react';
import * as api from '@/db/api';

export default function AdminDashboardPage() {
  const { profile } = useAuth();
  const [systemStats, setSystemStats] = useState({
    totalUsers: 0,
    totalLectures: 0,
    totalEbooks: 0,
    totalQuizzes: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      // Load system stats
      const [profiles, lectures, ebooks, quizzes] = await Promise.all([
        api.getAllProfiles(),
        api.getAllLectures(),
        api.getAllEbooks(),
        api.getAllQuizzes(),
      ]);

      setSystemStats({
        totalUsers: profiles.length,
        totalLectures: lectures.length,
        totalEbooks: ebooks.length,
        totalQuizzes: quizzes.length,
      });
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {profile?.username}!</h1>
          <p className="text-muted-foreground">
            Admin Dashboard - Manage your LMS
          </p>
        </div>

        {/* System Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="w-4 h-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.totalUsers}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Lectures</CardTitle>
              <Video className="w-4 h-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.totalLectures}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">E-books</CardTitle>
              <BookOpen className="w-4 h-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.totalEbooks}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Quizzes</CardTitle>
              <ClipboardList className="w-4 h-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.totalQuizzes}</div>
            </CardContent>
          </Card>
        </div>

        {/* Management Tools */}
        <Card>
          <CardHeader>
            <CardTitle>Management Tools</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <a
                href="/admin/users"
                className="p-4 border rounded-lg hover:bg-accent transition-colors"
              >
                <Users className="w-8 h-8 mb-2 text-secondary" />
                <h3 className="font-medium">Manage Users</h3>
                <p className="text-sm text-muted-foreground">
                  View and manage user accounts
                </p>
              </a>
              <a
                href="/admin/lectures"
                className="p-4 border rounded-lg hover:bg-accent transition-colors"
              >
                <Video className="w-8 h-8 mb-2 text-secondary" />
                <h3 className="font-medium">Manage Lectures</h3>
                <p className="text-sm text-muted-foreground">
                  Upload and manage video lectures
                </p>
              </a>
              <a
                href="/admin/ebooks"
                className="p-4 border rounded-lg hover:bg-accent transition-colors"
              >
                <BookOpen className="w-8 h-8 mb-2 text-secondary" />
                <h3 className="font-medium">Manage E-books</h3>
                <p className="text-sm text-muted-foreground">
                  Upload and manage e-books
                </p>
              </a>
              <a
                href="/admin/quizzes"
                className="p-4 border rounded-lg hover:bg-accent transition-colors"
              >
                <ClipboardList className="w-8 h-8 mb-2 text-secondary" />
                <h3 className="font-medium">Manage Quizzes</h3>
                <p className="text-sm text-muted-foreground">
                  Create and manage quizzes
                </p>
              </a>
              <a
                href="/admin/progress"
                className="p-4 border rounded-lg hover:bg-accent transition-colors"
              >
                <TrendingUp className="w-8 h-8 mb-2 text-secondary" />
                <h3 className="font-medium">Progress Monitoring</h3>
                <p className="text-sm text-muted-foreground">
                  Track student progress
                </p>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
