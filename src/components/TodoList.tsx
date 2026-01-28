import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2, Edit } from 'lucide-react';
import * as api from '@/db/api';
import * as syncService from '@/services/syncService';
import type { Todo } from '@/types/types';

interface TodoListProps {
  onUpdate?: () => void;
}

export default function TodoList({ onUpdate }: TodoListProps) {
  const { profile } = useAuth();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    loadTodos();
  }, [profile?.id]);

  const loadTodos = async () => {
    if (!profile?.id) return;

    try {
      setLoading(true);
      // Try to load from cloud first
      const cloudTodos = await api.getTodos(profile.id);
      setTodos(cloudTodos);
    } catch (error) {
      // Fallback to local data
      const localData = syncService.getLocalData();
      setTodos(localData.todos);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    if (!title.trim() || !profile?.id) return;

    try {
      const newTodo = await api.createTodo({
        user_id: profile.id,
        title: title.trim(),
        description: description.trim() || null,
        completed: false,
        due_date: null,
      });

      if (newTodo) {
        setTodos([newTodo, ...todos]);
        setTitle('');
        setDescription('');
        setDialogOpen(false);
        toast({
          title: 'Success',
          description: 'Task added successfully',
        });
        // Trigger parent update
        if (onUpdate) onUpdate();
      }
    } catch (error) {
      // Fallback to local storage
      const localTodo = syncService.addLocalTodo({
        user_id: profile.id,
        title: title.trim(),
        description: description.trim() || null,
        completed: false,
        due_date: null,
      });
      setTodos([localTodo, ...todos]);
      setTitle('');
      setDescription('');
      setDialogOpen(false);
      toast({
        title: 'Saved Locally',
        description: 'Task saved locally. Sync to upload to cloud.',
      });
      // Trigger parent update
      if (onUpdate) onUpdate();
    }
  };

  const handleUpdate = async (todo: Todo) => {
    try {
      const updated = await api.updateTodo(todo.id, {
        completed: !todo.completed,
      });

      if (updated) {
        setTodos(todos.map((t) => (t.id === todo.id ? updated : t)));
        // Trigger parent update
        if (onUpdate) onUpdate();
      }
    } catch (error) {
      // Fallback to local storage
      syncService.updateLocalTodo(todo.id, { completed: !todo.completed });
      setTodos(
        todos.map((t) =>
          t.id === todo.id ? { ...t, completed: !t.completed } : t
        )
      );
      // Trigger parent update
      if (onUpdate) onUpdate();
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.deleteTodo(id);
      setTodos(todos.filter((t) => t.id !== id));
      toast({
        title: 'Success',
        description: 'Task deleted successfully',
      });
      // Trigger parent update
      if (onUpdate) onUpdate();
    } catch (error) {
      // Fallback to local storage
      syncService.deleteLocalTodo(id);
      setTodos(todos.filter((t) => t.id !== id));
      toast({
        title: 'Deleted Locally',
        description: 'Task deleted locally. Sync to update cloud.',
      });
      // Trigger parent update
      if (onUpdate) onUpdate();
    }
  };

  if (loading) {
    return <div className="text-center py-4 text-muted-foreground">Loading tasks...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Add New Task
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Task</DialogTitle>
              <DialogDescription>
                Create a new task to track your learning goals
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter task title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter task description"
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAdd}>Add Task</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {todos.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <div className="mb-2">📝</div>
          <p className="text-sm">No tasks yet</p>
          <p className="text-xs">Add your first task to get started!</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-all duration-200 group"
            >
              <Checkbox
                checked={todo.completed}
                onCheckedChange={() => handleUpdate(todo)}
                className="mt-1"
              />
              <div className="flex-1 min-w-0">
                <p
                  className={`font-medium transition-all ${
                    todo.completed ? 'line-through text-muted-foreground' : ''
                  }`}
                >
                  {todo.title}
                </p>
                {todo.description && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {todo.description}
                  </p>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDelete(todo.id)}
                className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 className="w-4 h-4 text-destructive" />
              </Button>
            </div>
          ))}
        </div>
      )}
      
      {todos.length > 0 && (
        <div className="pt-2 border-t text-xs text-muted-foreground text-center">
          {todos.filter(t => t.completed).length} of {todos.length} completed
        </div>
      )}
    </div>
  );
}
