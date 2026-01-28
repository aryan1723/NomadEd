import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import LecturesPage from './pages/LecturesPage';
import EbooksPage from './pages/EbooksPage';
import QuizzesPage from './pages/QuizzesPage';
import NotebookPage from './pages/NotebookPage';
import TeacherRemarks from './pages/TeacherRemarks';
import ProfilePage from './pages/ProfilePage';
import DiagnosticPage from './pages/DiagnosticPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import UserManagementPage from './pages/admin/UserManagementPage';
import ManageLecturesPage from './pages/admin/ManageLecturesPage';
import ManageEbooksPage from './pages/admin/ManageEbooksPage';
import ManageQuizzesPage from './pages/admin/ManageQuizzesPage';
import ProgressMonitoringPage from './pages/admin/ProgressMonitoringPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    element: <LandingPage />,
    visible: false,
  },
  {
    name: 'Login',
    path: '/login',
    element: <LoginPage />,
    visible: false,
  },
  {
    name: 'Register',
    path: '/register',
    element: <RegisterPage />,
    visible: false,
  },
  {
    name: 'Dashboard',
    path: '/dashboard',
    element: <DashboardPage />,
  },
  {
    name: 'Lectures',
    path: '/lectures',
    element: <LecturesPage />,
  },
  {
    name: 'E-books',
    path: '/ebooks',
    element: <EbooksPage />,
  },
  {
    name: 'Quizzes',
    path: '/quizzes',
    element: <QuizzesPage />,
  },
  {
    name: 'Notebook',
    path: '/notebook',
    element: <NotebookPage />,
  },
  {
    name: 'Teacher Remarks',
    path: '/teacher-remarks',
    element: <TeacherRemarks />,
  },
  {
    name: 'Profile',
    path: '/profile',
    element: <ProfilePage />,
    visible: false,
  },
  {
    name: 'Diagnostics',
    path: '/diagnostics',
    element: <DiagnosticPage />,
    visible: false,
  },
  {
    name: 'Admin Dashboard',
    path: '/admin',
    element: <AdminDashboardPage />,
    visible: false,
  },
  {
    name: 'User Management',
    path: '/admin/users',
    element: <UserManagementPage />,
    visible: false,
  },
  {
    name: 'Manage Lectures',
    path: '/admin/lectures',
    element: <ManageLecturesPage />,
    visible: false,
  },
  {
    name: 'Manage E-books',
    path: '/admin/ebooks',
    element: <ManageEbooksPage />,
    visible: false,
  },
  {
    name: 'Manage Quizzes',
    path: '/admin/quizzes',
    element: <ManageQuizzesPage />,
    visible: false,
  },
  {
    name: 'Progress Monitoring',
    path: '/admin/progress',
    element: <ProgressMonitoringPage />,
    visible: false,
  },
];

export default routes;
