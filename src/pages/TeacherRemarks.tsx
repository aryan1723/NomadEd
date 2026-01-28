import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import StudentLayout from '@/components/layouts/StudentLayout';
import type { AdminRemark } from '@/types/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { MessageSquare } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';
import { supabase } from '@/db/supabase';

export default function TeacherRemarks() {
  const { profile, user } = useAuth();
  const [remarks, setRemarks] = useState<AdminRemark[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadRemarks = async () => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      
      // Query directly using auth.uid() which matches RLS policy
      const { data: remarksData, error: remarksError } = await supabase
        .from('admin_remarks')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (remarksError) {
        console.error('Failed to load remarks:', remarksError);
        throw remarksError;
      }

      // Count only the latest remark as unread if it exists
      const unreadCount = remarksData && remarksData.length > 0 ? 1 : 0;

      setRemarks(remarksData || []);
      setUnreadCount(unreadCount);
    } catch (error) {
      console.error('Failed to load remarks:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRemarks();
    // REMOVED: Auto-polling to prevent annoying refresh shutter
  }, [user?.id]);

  return (
    <StudentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Teacher Remarks</h1>
            <p className="text-muted-foreground mt-1">
              Messages and feedback from your instructors
            </p>
          </div>
          {unreadCount > 0 && (
            <Badge variant="default" className="text-lg px-4 py-2">
              {unreadCount} New
            </Badge>
          )}
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-48 bg-muted" />
                  <Skeleton className="h-4 w-32 bg-muted" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-20 w-full bg-muted" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : remarks.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-16">
              <MessageSquare className="w-16 h-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No remarks yet</h3>
              <p className="text-muted-foreground text-center max-w-md">
                Your instructors will send you feedback here. Check back later for updates.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {remarks.map((remark, index) => {
              const isLatest = index === 0;
              return (
                <Alert
                  key={remark.id}
                  className={isLatest ? 'border-primary bg-primary/5' : ''}
                >
                  <AlertDescription className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">Instructor Feedback</span>
                        {isLatest && (
                          <Badge variant="default" className="text-xs">New</Badge>
                        )}
                      </div>
                      <p className="text-foreground mb-2">{remark.remark}</p>
                      <span className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(remark.created_at), {
                          addSuffix: true,
                        })}
                      </span>
                    </div>
                  </AlertDescription>
                </Alert>
              );
            })}
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
