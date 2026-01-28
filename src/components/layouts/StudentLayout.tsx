import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Video,
  BookOpen,
  ClipboardList,
  StickyNote,
  MessageSquare,
  Menu,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/db/supabase';

interface StudentLayoutProps {
  children: React.ReactNode;
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Lectures', href: '/lectures', icon: Video },
  { name: 'E-books', href: '/ebooks', icon: BookOpen },
  { name: 'Quizzes', href: '/quizzes', icon: ClipboardList },
  { name: 'Notebook', href: '/notebook', icon: StickyNote },
  { name: 'Teacher Remarks', href: '/teacher-remarks', icon: MessageSquare },
];

function SidebarContent() {
  const location = useLocation();
  const { profile, user } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const loadUnreadCount = async () => {
      if (user?.id) {
        try {
          // Query directly using user.id which matches auth.uid()
          const { count } = await supabase
            .from('admin_remarks')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', user.id)
            .eq('read', false);
          
          setUnreadCount(count || 0);
        } catch (error) {
          console.error('Failed to load unread count:', error);
        }
      }
    };

    loadUnreadCount();
    // REMOVED: Auto-polling to prevent annoying refresh shutter
    // Users can manually refresh by navigating to the Teacher Remarks page
  }, [user?.id, location.pathname]); // Reload when route changes

  return (
    <div className="flex flex-col h-full">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-sidebar-foreground">
          Student Portal
        </h2>
      </div>
      <nav className="flex-1 px-3 space-y-1">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          const showBadge = item.href === '/teacher-remarks' && unreadCount > 0;
          
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors',
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="flex-1">{item.name}</span>
              {showBadge && (
                <Badge variant="default" className="ml-auto">
                  {unreadCount}
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export default function StudentLayout({ children }: StudentLayoutProps) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 border-r bg-sidebar shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <div className="lg:hidden fixed bottom-4 left-4 z-40">
        <Sheet>
          <SheetTrigger asChild>
            <Button size="icon" className="rounded-full shadow-lg">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0 bg-sidebar">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="container py-6">{children}</div>
      </main>
    </div>
  );
}
