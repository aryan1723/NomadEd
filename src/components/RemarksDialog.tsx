import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare, Bell, Edit2, Trash2, Save, X } from 'lucide-react';
import { getAdminRemarks, getUnreadRemarksCount, markRemarkAsRead, markAllRemarksAsRead, getAllAdminRemarks, updateAdminRemark, deleteAdminRemark } from '@/db/api';
import type { AdminRemark } from '@/types/types';
import { formatDistanceToNow } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

export default function RemarksDialog() {
  const { profile } = useAuth();
  const { toast } = useToast();
  const [remarks, setRemarks] = useState<AdminRemark[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const isAdmin = profile?.role === 'admin';

  const loadRemarks = async () => {
    console.log('🔄 RemarksDialog: loadRemarks called');
    console.log('👤 Profile:', profile);
    console.log('🆔 Profile ID:', profile?.id);
    console.log('👔 Is Admin:', isAdmin);
    
    if (!profile?.id) {
      console.warn('⚠️ No profile ID, skipping remarks load');
      console.warn('⚠️ Profile object:', profile);
      toast({
        title: 'Profile Not Loaded',
        description: 'Your profile is not loaded. Please refresh the page.',
        variant: 'destructive',
      });
      return;
    }

    try {
      setLoading(true);
      console.log('📡 Loading remarks for user:', profile.id);
      
      if (isAdmin) {
        // Admin sees all remarks they sent
        console.log('👨‍💼 Loading admin remarks (sent by this admin)');
        const remarksData = await getAllAdminRemarks(profile.id);
        console.log('✅ Admin remarks loaded:', remarksData.length);
        setRemarks(remarksData);
        setUnreadCount(0);
      } else {
        // Students see remarks sent to them
        console.log('🎓 Loading student remarks (sent to this student)');
        const [remarksData, unreadCountData] = await Promise.all([
          getAdminRemarks(profile.id),
          getUnreadRemarksCount(profile.id),
        ]);
        console.log('✅ Student remarks loaded:', remarksData.length, 'remarks,', unreadCountData, 'unread');
        setRemarks(remarksData);
        setUnreadCount(unreadCountData);
      }
    } catch (error) {
      console.error('❌ Failed to load remarks:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.error('❌ Error message:', errorMessage);
      console.error('❌ Error object:', JSON.stringify(error, null, 2));
      
      toast({
        title: 'Error Loading Remarks',
        description: `${errorMessage}. Check console for details.`,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRemarks();
    // Poll for new remarks every 30 seconds
    const interval = setInterval(loadRemarks, 30000);
    return () => clearInterval(interval);
  }, [profile?.id]);

  const handleOpenChange = async (newOpen: boolean) => {
    setOpen(newOpen);
    if (newOpen && !isAdmin && unreadCount > 0) {
      // Mark all as read when opening the dialog (students only)
      try {
        await markAllRemarksAsRead(profile!.id);
        setUnreadCount(0);
        // Update local state
        setRemarks(remarks.map(r => ({ ...r, read: true })));
      } catch (error) {
        console.error('Failed to mark remarks as read:', error);
      }
    }
  };

  const handleEdit = (remark: AdminRemark) => {
    setEditingId(remark.id);
    setEditText(remark.remark);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const handleSaveEdit = async (remarkId: string) => {
    if (!editText.trim()) {
      toast({
        title: 'Error',
        description: 'Remark cannot be empty',
        variant: 'destructive',
      });
      return;
    }

    try {
      await updateAdminRemark(remarkId, editText.trim());
      setRemarks(remarks.map(r => 
        r.id === remarkId ? { ...r, remark: editText.trim() } : r
      ));
      setEditingId(null);
      setEditText('');
      toast({
        title: 'Success',
        description: 'Remark updated successfully',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update remark',
        variant: 'destructive',
      });
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      await deleteAdminRemark(deleteId);
      setRemarks(remarks.filter(r => r.id !== deleteId));
      setDeleteId(null);
      toast({
        title: 'Success',
        description: 'Remark deleted successfully',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete remark',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" title={isAdmin ? "View My Remarks" : "View Remarks"}>
          <MessageSquare className="w-5 h-5" />
          {!isAdmin && unreadCount > 0 && (
            <>
              <span className="absolute -top-1 -right-1 flex h-5 w-5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
                <span className="relative inline-flex rounded-full h-5 w-5 bg-destructive items-center justify-center">
                  <span className="text-[10px] font-bold text-destructive-foreground">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                </span>
              </span>
            </>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            {isAdmin ? 'My Remarks' : 'Instructor Remarks'}
          </DialogTitle>
          <DialogDescription>
            {isAdmin 
              ? 'Remarks you have sent to students' 
              : 'Messages and feedback from your instructors'}
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">
              Loading remarks...
            </div>
          ) : remarks.length === 0 ? (
            <div className="text-center py-12">
              <MessageSquare className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground">
                {isAdmin ? 'No remarks sent yet' : 'No remarks yet'}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                {isAdmin 
                  ? 'Send remarks to students from User Management' 
                  : 'Your instructors will send you feedback here'}
              </p>
            </div>
          ) : (
            remarks.map((remark) => (
              <Card key={remark.id} className={!remark.read && !isAdmin ? 'border-primary' : ''}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">
                        {isAdmin ? `To: ${remark.user_username || 'Student'}` : 'Instructor Feedback'}
                      </span>
                      {!remark.read && !isAdmin && (
                        <Badge variant="destructive" className="text-xs">
                          New
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <CardDescription className="text-xs">
                        {formatDistanceToNow(new Date(remark.created_at), { addSuffix: true })}
                      </CardDescription>
                      {isAdmin && editingId !== remark.id && (
                        <>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => handleEdit(remark)}
                            title="Edit remark"
                          >
                            <Edit2 className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-destructive hover:text-destructive"
                            onClick={() => setDeleteId(remark.id)}
                            title="Delete remark"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {editingId === remark.id ? (
                    <div className="space-y-2">
                      <Textarea
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="min-h-[80px]"
                        placeholder="Edit remark..."
                      />
                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={handleCancelEdit}
                        >
                          <X className="h-4 w-4 mr-1" />
                          Cancel
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleSaveEdit(remark.id)}
                        >
                          <Save className="h-4 w-4 mr-1" />
                          Save
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm whitespace-pre-wrap">{remark.remark}</p>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </DialogContent>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Remark</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this remark? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Dialog>
  );
}
