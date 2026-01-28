import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import AdminLayout from '@/components/layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { MessageSquare, Trash2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import * as api from '@/db/api';
import type { Profile, ProgressStats, AdminRemark } from '@/types/types';

export default function ProgressMonitoringPage() {
  const { profile } = useAuth();
  const [users, setUsers] = useState<Profile[]>([]);
  const [selectedUser, setSelectedUser] = useState<Profile | null>(null);
  const [userStats, setUserStats] = useState<ProgressStats | null>(null);
  const [userRemarks, setUserRemarks] = useState<AdminRemark[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [remark, setRemark] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const profiles = await api.getAllProfiles();
      setUsers(profiles.filter(p => p.role === 'student'));
    } catch (error) {
      console.error('Failed to load users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewProgress = async (user: Profile) => {
    try {
      const [stats, remarks] = await Promise.all([
        api.getProgressStats(user.id),
        api.getAdminRemarks(user.id),
      ]);
      setSelectedUser(user);
      setUserStats(stats);
      setUserRemarks(remarks);
      setDialogOpen(true);
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to load user progress', variant: 'destructive' });
    }
  };

  const handleSendRemark = async () => {
    if (!selectedUser || !remark.trim() || !profile?.id) {
      toast({ 
        title: 'Error', 
        description: 'Please enter a remark', 
        variant: 'destructive' 
      });
      return;
    }

    try {
      await api.createAdminRemark({
        user_id: selectedUser.id,
        admin_id: profile.id,
        remark: remark.trim(),
      });

      setRemark('');
      // Reload remarks to show the new one
      const remarks = await api.getAdminRemarks(selectedUser.id);
      setUserRemarks(remarks);
      toast({ title: 'Success', description: 'Remark sent successfully' });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to send remark';
      toast({ title: 'Error', description: errorMessage, variant: 'destructive' });
      console.error('Send remark error:', error);
    }
  };

  const handleDeleteRemark = async (remarkId: string) => {
    if (!selectedUser) return;

    try {
      await api.deleteAdminRemark(remarkId);
      // Reload remarks after deletion
      const remarks = await api.getAdminRemarks(selectedUser.id);
      setUserRemarks(remarks);
      toast({ title: 'Success', description: 'Remark deleted successfully' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to delete remark', variant: 'destructive' });
      console.error('Delete remark error:', error);
    }
  };

  if (loading) {
    return <AdminLayout><div className="text-center py-8">Loading students...</div></AdminLayout>;
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Progress Monitoring</h1>
          <p className="text-muted-foreground">Track student progress and send remarks</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Students ({users.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {users.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No students yet</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Username</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.username}</TableCell>
                      <TableCell>{user.email || 'N/A'}</TableCell>
                      <TableCell>{new Date(user.created_at).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm" onClick={() => handleViewProgress(user)}>
                          View Progress
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Progress Report - {selectedUser?.username}</DialogTitle>
              <DialogDescription>View detailed progress and send remarks</DialogDescription>
            </DialogHeader>

            {userStats && (
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Lectures</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{userStats.completedLectures} / {userStats.totalLectures}</div>
                      <Progress value={userStats.totalLectures ? (userStats.completedLectures / userStats.totalLectures) * 100 : 0} className="mt-2" />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">E-books</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{userStats.readEbooks} / {userStats.totalEbooks}</div>
                      <Progress value={userStats.totalEbooks ? (userStats.readEbooks / userStats.totalEbooks) * 100 : 0} className="mt-2" />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Quizzes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{userStats.completedQuizzes} / {userStats.totalQuizzes}</div>
                      <Progress value={userStats.totalQuizzes ? (userStats.completedQuizzes / userStats.totalQuizzes) * 100 : 0} className="mt-2" />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Average Quiz Score</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{userStats.averageQuizScore}%</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Study Streak</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{userStats.currentStreak} days</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Total Study Time</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{Math.floor(userStats.totalStudyTime / 3600)}h {Math.floor((userStats.totalStudyTime % 3600) / 60)}m</div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="w-5 h-5" />
                      Send Remark
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="remark">Remark</Label>
                      <Textarea id="remark" value={remark} onChange={(e) => setRemark(e.target.value)} placeholder="Enter your remark for the student" rows={4} />
                    </div>
                    <Button onClick={handleSendRemark} className="w-full">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Send Remark
                    </Button>
                  </CardContent>
                </Card>

                {userRemarks.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Previous Remarks ({userRemarks.length})</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {userRemarks.map((remarkItem, index) => {
                        const isLatest = index === 0;
                        return (
                          <Alert
                            key={remarkItem.id}
                            className={isLatest ? 'border-primary bg-primary/5' : ''}
                          >
                            <AlertDescription className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-medium text-sm">
                                    {new Date(remarkItem.created_at).toLocaleDateString()}
                                  </span>
                                  {isLatest && (
                                    <Badge variant="default" className="text-xs">Latest</Badge>
                                  )}
                                </div>
                                <p className="text-foreground">{remarkItem.remark}</p>
                                <span className="text-xs text-muted-foreground">
                                  {formatDistanceToNow(new Date(remarkItem.created_at), {
                                    addSuffix: true,
                                  })}
                                </span>
                              </div>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDeleteRemark(remarkItem.id)}
                                className="text-destructive hover:text-destructive hover:bg-destructive/10"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDescription>
                          </Alert>
                        );
                      })}
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
