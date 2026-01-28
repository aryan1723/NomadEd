import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';

import routes from './routes';

import Navbar from '@/components/layouts/Navbar';
import { AuthProvider } from '@/contexts/AuthContext';
import { RouteGuard } from '@/components/common/RouteGuard';
import { Toaster } from '@/components/ui/toaster';
import { useAuth } from '@/contexts/AuthContext';

function AppContent() {
  const { profile } = useAuth();
  const location = useLocation();

  // Public routes where navbar should not be shown
  const publicRoutes = ['/', '/login', '/register', '/403', '/404'];
  const isPublicRoute = publicRoutes.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen">
      {profile && !isPublicRoute && <Navbar />}
      <main className="flex-grow">
        <Routes>
          {routes.map((route, index) => (
            <Route key={index} path={route.path} element={route.element} />
          ))}
          <Route 
            path="*" 
            element={
              <Navigate 
                to={profile ? (profile.role === 'admin' ? '/admin' : '/dashboard') : '/'} 
                replace 
              />
            } 
          />
        </Routes>
      </main>
    </div>
  );
}

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <RouteGuard>
          <AppContent />
        </RouteGuard>
        <Toaster />
      </AuthProvider>
    </Router>
  );
};

export default App;
