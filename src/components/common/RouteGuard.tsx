import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

interface RouteGuardProps {
  children: React.ReactNode;
}

// Please add the pages that can be accessed without logging in to PUBLIC_ROUTES.
const PUBLIC_ROUTES = ['/', '/login', '/register', '/403', '/404'];

function matchPublicRoute(path: string, patterns: string[]) {
  return patterns.some(pattern => {
    if (pattern.includes('*')) {
      const regex = new RegExp('^' + pattern.replace('*', '.*') + '$');
      return regex.test(path);
    }
    return path === pattern;
  });
}

export function RouteGuard({ children }: RouteGuardProps) {
  const { user, loading, profile } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (loading) return;

    const isPublic = matchPublicRoute(location.pathname, PUBLIC_ROUTES);

    // Redirect logged-in users away from landing page
    if (user && location.pathname === '/') {
      if (profile?.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
      return;
    }

    // Redirect to login if not authenticated and trying to access protected route
    if (!user && !isPublic) {
      navigate('/login', { state: { from: location.pathname }, replace: true });
      return;
    }

    // Redirect admins to admin dashboard if they try to access student routes
    if (user && profile?.role === 'admin') {
      const studentRoutes = ['/dashboard', '/lectures', '/ebooks', '/quizzes', '/notebook'];
      if (studentRoutes.includes(location.pathname)) {
        navigate('/admin', { replace: true });
      }
    }

    // Redirect students away from admin routes
    if (user && profile?.role === 'student') {
      if (location.pathname.startsWith('/admin')) {
        navigate('/dashboard', { replace: true });
      }
    }
  }, [user, loading, profile, location.pathname, navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return <>{children}</>;
}