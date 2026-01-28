import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import AdminLayout from '@/components/layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2 } from 'lucide-react';
import * as api from '@/db/api';
import type { Ebook } from '@/types/types';

export default function ManageEbooksPage() {
  const { profile } = useAuth();
  const [ebooks, setEbooks] = useState<Ebook[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [fileUrl, setFileUrl] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    loadEbooks();
  }, []);

  const loadEbooks = async () => {
    try {
      setLoading(true);
      const data = await api.getAllEbooks();
      setEbooks(data);
    } catch (error) {
      console.error('Failed to load ebooks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    if (!title.trim() || !fileUrl.trim() || !profile?.id) return;

    try {
      const newEbook = await api.createEbook({
        title: title.trim(),
        description: description.trim() || null,
        file_url: fileUrl.trim(),
        cover_url: coverUrl.trim() || null,
        file_size: null,
        created_by: profile.id,
      });

      if (newEbook) {
        setEbooks([newEbook, ...ebooks]);
        resetForm();
        toast({ title: 'Success', description: 'E-book added successfully' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to add e-book', variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.deleteEbook(id);
      setEbooks(ebooks.filter((e) => e.id !== id));
      toast({ title: 'Success', description: 'E-book deleted successfully' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to delete e-book', variant: 'destructive' });
    }
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setFileUrl('');
    setCoverUrl('');
    setDialogOpen(false);
  };

  if (loading) {
    return <AdminLayout><div className="text-center py-8">Loading e-books...</div></AdminLayout>;
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Manage E-books</h1>
            <p className="text-muted-foreground">Upload and manage e-books</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="w-4 h-4 mr-2" />Add E-book</Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New E-book</DialogTitle>
                <DialogDescription>Upload a new e-book for students</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter e-book title" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Enter e-book description" rows={3} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fileUrl">File URL</Label>
                  <Input id="fileUrl" value={fileUrl} onChange={(e) => setFileUrl(e.target.value)} placeholder="https://example.com/ebook.pdf" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="coverUrl">Cover URL (Optional)</Label>
                  <Input id="coverUrl" value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} placeholder="https://example.com/cover.jpg" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={resetForm}>Cancel</Button>
                <Button onClick={handleAdd}>Add E-book</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All E-books ({ebooks.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {ebooks.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No e-books yet. Add your first e-book!</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ebooks.map((ebook) => (
                    <TableRow key={ebook.id}>
                      <TableCell className="font-medium">{ebook.title}</TableCell>
                      <TableCell>{new Date(ebook.created_at).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(ebook.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
