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
import { Plus, Trash2, Edit } from 'lucide-react';
import * as api from '@/db/api';
import type { Quiz, QuizQuestion } from '@/types/types';

export default function ManageQuizzesPage() {
  const { profile } = useAuth();
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [questionsDialogOpen, setQuestionsDialogOpen] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    loadQuizzes();
  }, []);

  const loadQuizzes = async () => {
    try {
      setLoading(true);
      const data = await api.getAllQuizzes();
      setQuizzes(data);
    } catch (error) {
      console.error('Failed to load quizzes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddQuiz = async () => {
    if (!title.trim() || !profile?.id) return;

    try {
      const newQuiz = await api.createQuiz({
        title: title.trim(),
        description: description.trim() || null,
        created_by: profile.id,
      });

      if (newQuiz) {
        setQuizzes([newQuiz, ...quizzes]);
        resetQuizForm();
        toast({ title: 'Success', description: 'Quiz created successfully' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to create quiz', variant: 'destructive' });
    }
  };

  const handleAddQuestion = async () => {
    if (!selectedQuiz || !question.trim() || options.some(o => !o.trim())) return;

    try {
      const questions = await api.getQuizQuestions(selectedQuiz.id);
      await api.createQuizQuestion({
        quiz_id: selectedQuiz.id,
        question: question.trim(),
        options: options.map(o => o.trim()),
        correct_answer: correctAnswer,
        order_index: questions.length,
      });

      resetQuestionForm();
      toast({ title: 'Success', description: 'Question added successfully' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to add question', variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.deleteQuiz(id);
      setQuizzes(quizzes.filter((q) => q.id !== id));
      toast({ title: 'Success', description: 'Quiz deleted successfully' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to delete quiz', variant: 'destructive' });
    }
  };

  const resetQuizForm = () => {
    setTitle('');
    setDescription('');
    setDialogOpen(false);
  };

  const resetQuestionForm = () => {
    setQuestion('');
    setOptions(['', '', '', '']);
    setCorrectAnswer(0);
    setQuestionsDialogOpen(false);
  };

  if (loading) {
    return <AdminLayout><div className="text-center py-8">Loading quizzes...</div></AdminLayout>;
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Manage Quizzes</h1>
            <p className="text-muted-foreground">Create and manage quizzes</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="w-4 h-4 mr-2" />Create Quiz</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Quiz</DialogTitle>
                <DialogDescription>Create a new quiz for students</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter quiz title" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Enter quiz description" rows={3} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={resetQuizForm}>Cancel</Button>
                <Button onClick={handleAddQuiz}>Create Quiz</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Quizzes ({quizzes.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {quizzes.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No quizzes yet. Create your first quiz!</div>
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
                  {quizzes.map((quiz) => (
                    <TableRow key={quiz.id}>
                      <TableCell className="font-medium">{quiz.title}</TableCell>
                      <TableCell>{new Date(quiz.created_at).toLocaleDateString()}</TableCell>
                      <TableCell className="flex gap-2">
                        <Button variant="ghost" size="sm" onClick={() => { setSelectedQuiz(quiz); setQuestionsDialogOpen(true); }}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(quiz.id)}>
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

        <Dialog open={questionsDialogOpen} onOpenChange={setQuestionsDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add Question to {selectedQuiz?.title}</DialogTitle>
              <DialogDescription>Add a new question with multiple choice options</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="question">Question</Label>
                <Textarea id="question" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Enter question" rows={3} />
              </div>
              {options.map((option, index) => (
                <div key={index} className="space-y-2">
                  <Label htmlFor={`option-${index}`}>Option {index + 1}</Label>
                  <Input id={`option-${index}`} value={option} onChange={(e) => { const newOptions = [...options]; newOptions[index] = e.target.value; setOptions(newOptions); }} placeholder={`Enter option ${index + 1}`} />
                </div>
              ))}
              <div className="space-y-2">
                <Label htmlFor="correct">Correct Answer</Label>
                <Input id="correct" type="number" min="0" max="3" value={correctAnswer} onChange={(e) => setCorrectAnswer(parseInt(e.target.value))} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={resetQuestionForm}>Cancel</Button>
              <Button onClick={handleAddQuestion}>Add Question</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
