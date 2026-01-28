import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import StudentLayout from '@/components/layouts/StudentLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2, Edit, StickyNote, Download } from 'lucide-react';
import * as api from '@/db/api';
import * as syncService from '@/services/syncService';
import type { Note } from '@/types/types';
import Chatbot from '@/components/Chatbot';
import LanguageTranslator from '@/components/LanguageTranslator';

export default function NotebookPage() {
  const { profile } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    loadNotes();
  }, [profile?.id]);

  const loadNotes = async () => {
    if (!profile?.id) return;

    try {
      setLoading(true);
      const cloudNotes = await api.getNotes(profile.id);
      setNotes(cloudNotes);
    } catch (error) {
      const localData = syncService.getLocalData();
      setNotes(localData.notes);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!title.trim() || !content.trim() || !profile?.id) return;

    try {
      if (editingNote) {
        const updated = await api.updateNote(editingNote.id, {
          title: title.trim(),
          content: content.trim(),
        });
        if (updated) {
          setNotes(notes.map((n) => (n.id === editingNote.id ? updated : n)));
        }
      } else {
        const newNote = await api.createNote({
          user_id: profile.id,
          title: title.trim(),
          content: content.trim(),
        });
        if (newNote) {
          setNotes([newNote, ...notes]);
        }
      }

      resetForm();
      toast({
        title: 'Success',
        description: editingNote ? 'Note updated' : 'Note created',
      });
    } catch (error) {
      if (editingNote) {
        syncService.updateLocalNote(editingNote.id, {
          title: title.trim(),
          content: content.trim(),
        });
        setNotes(
          notes.map((n) =>
            n.id === editingNote.id
              ? { ...n, title: title.trim(), content: content.trim() }
              : n
          )
        );
      } else {
        const localNote = syncService.addLocalNote({
          user_id: profile.id,
          title: title.trim(),
          content: content.trim(),
        });
        setNotes([localNote, ...notes]);
      }

      resetForm();
      toast({
        title: 'Saved Locally',
        description: 'Note saved locally. Sync to upload to cloud.',
      });
    }
  };

  const handleEdit = (note: Note) => {
    setEditingNote(note);
    setTitle(note.title);
    setContent(note.content);
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await api.deleteNote(id);
      setNotes(notes.filter((n) => n.id !== id));
      toast({
        title: 'Success',
        description: 'Note deleted',
      });
    } catch (error) {
      syncService.deleteLocalNote(id);
      setNotes(notes.filter((n) => n.id !== id));
      toast({
        title: 'Deleted Locally',
        description: 'Note deleted locally. Sync to update cloud.',
      });
    }
  };

  const handleDownload = (note: Note) => {
    const blob = new Blob([note.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${note.title}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: 'Downloaded',
      description: `${note.title}.txt downloaded`,
    });
  };

  const resetForm = () => {
    setTitle('');
    setContent('');
    setEditingNote(null);
    setDialogOpen(false);
  };

  if (loading) {
    return (
      <StudentLayout>
        <div className="text-center py-8">Loading notes...</div>
      </StudentLayout>
    );
  }

  return (
    <StudentLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Notebook</h1>
            <p className="text-muted-foreground">
              Create and manage your study notes
            </p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => resetForm()}>
                <Plus className="w-4 h-4 mr-2" />
                New Note
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>
                  {editingNote ? 'Edit Note' : 'Create New Note'}
                </DialogTitle>
                <DialogDescription>
                  {editingNote
                    ? 'Update your note content'
                    : 'Create a new note for your studies'}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter note title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="content">Content</Label>
                  <Textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Enter note content"
                    rows={12}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
                <Button onClick={handleSave}>
                  {editingNote ? 'Update' : 'Create'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {notes.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <StickyNote className="w-12 h-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">
                No notes yet. Create your first note!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <Card key={note.id} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="line-clamp-1">{note.title}</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {new Date(note.updated_at).toLocaleDateString()}
                  </p>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-sm text-muted-foreground line-clamp-4 flex-1">
                    {note.content}
                  </p>
                  <div className="flex gap-2 mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleEdit(note)}
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDownload(note)}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(note.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* AI Features */}
      <Chatbot />
      <LanguageTranslator />
    </StudentLayout>
  );
}
