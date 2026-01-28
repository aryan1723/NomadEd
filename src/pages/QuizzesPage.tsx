import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import StudentLayout from '@/components/layouts/StudentLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { ClipboardList, Trophy, CheckCircle2 } from 'lucide-react';
import * as api from '@/db/api';
import type { Quiz, QuizQuestion, QuizResult } from '@/types/types';
import Chatbot from '@/components/Chatbot';
import LanguageTranslator from '@/components/LanguageTranslator';

export default function QuizzesPage() {
  const { profile } = useAuth();
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [results, setResults] = useState<QuizResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, [profile?.id]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [quizzesData, resultsData] = await Promise.all([
        api.getAllQuizzes(),
        profile?.id ? api.getQuizResults(profile.id) : Promise.resolve([]),
      ]);
      setQuizzes(quizzesData);
      setResults(resultsData);
    } catch (error) {
      console.error('Failed to load quizzes:', error);
    } finally {
      setLoading(false);
    }
  };

  const hasCompleted = (quizId: string) => {
    return results.some((r) => r.quiz_id === quizId);
  };

  const getQuizScore = (quizId: string) => {
    const result = results.find((r) => r.quiz_id === quizId);
    if (!result) return null;
    return Math.round((result.score / result.total_questions) * 100);
  };

  const handleStartQuiz = async (quiz: Quiz) => {
    try {
      const questionsData = await api.getQuizQuestions(quiz.id);
      setQuestions(questionsData);
      setSelectedQuiz(quiz);
      setAnswers({});
      setShowResult(false);
    } catch (error) {
      console.error('Failed to load quiz questions:', error);
      toast({
        title: 'Error',
        description: 'Failed to load quiz questions',
        variant: 'destructive',
      });
    }
  };

  const handleSubmit = async () => {
    if (!selectedQuiz || !profile?.id) return;

    let correctCount = 0;
    const userAnswers: number[] = [];

    questions.forEach((q) => {
      const userAnswer = answers[q.id] ?? -1;
      userAnswers.push(userAnswer);
      if (userAnswer === q.correct_answer) {
        correctCount++;
      }
    });

    setScore(correctCount);
    setShowResult(true);

    try {
      await api.submitQuizResult({
        user_id: profile.id,
        quiz_id: selectedQuiz.id,
        score: correctCount,
        total_questions: questions.length,
        answers: userAnswers,
      });

      const newResults = await api.getQuizResults(profile.id);
      setResults(newResults);

      toast({
        title: 'Quiz Completed',
        description: `You scored ${correctCount} out of ${questions.length}`,
      });
    } catch (error) {
      console.error('Failed to submit quiz result:', error);
    }
  };

  const handleClose = () => {
    setSelectedQuiz(null);
    setQuestions([]);
    setAnswers({});
    setShowResult(false);
  };

  if (loading) {
    return (
      <StudentLayout>
        <div className="space-y-6">
          <Skeleton className="h-8 w-64 bg-muted" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-48 bg-muted" />
            ))}
          </div>
        </div>
      </StudentLayout>
    );
  }

  return (
    <StudentLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Quizzes</h1>
          <p className="text-muted-foreground">
            Test your knowledge and track your scores
          </p>
        </div>

        {quizzes.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <ClipboardList className="w-12 h-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No quizzes available yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {quizzes.map((quiz) => {
              const completed = hasCompleted(quiz.id);
              const quizScore = getQuizScore(quiz.id);

              return (
                <Card key={quiz.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      {quiz.title}
                      {completed && (
                        <CheckCircle2 className="w-5 h-5 text-secondary" />
                      )}
                    </CardTitle>
                    {quiz.description && (
                      <CardDescription>{quiz.description}</CardDescription>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {completed && quizScore !== null && (
                      <div className="flex items-center gap-2 text-sm">
                        <Trophy className="w-4 h-4 text-secondary" />
                        <span>Best Score: {quizScore}%</span>
                      </div>
                    )}
                    <Button
                      className="w-full"
                      onClick={() => handleStartQuiz(quiz)}
                    >
                      {completed ? 'Retake Quiz' : 'Start Quiz'}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Quiz Dialog */}
        <Dialog open={!!selectedQuiz} onOpenChange={(open) => !open && handleClose()}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{selectedQuiz?.title}</DialogTitle>
            </DialogHeader>

            {!showResult ? (
              <div className="space-y-6">
                {questions.map((question, index) => (
                  <Card key={question.id}>
                    <CardHeader>
                      <CardTitle className="text-base">
                        Question {index + 1}
                      </CardTitle>
                      <p className="text-sm">{question.question}</p>
                    </CardHeader>
                    <CardContent>
                      <RadioGroup
                        value={answers[question.id]?.toString()}
                        onValueChange={(value) =>
                          setAnswers({ ...answers, [question.id]: parseInt(value) })
                        }
                      >
                        {question.options.map((option, optIndex) => (
                          <div key={optIndex} className="flex items-center space-x-2">
                            <RadioGroupItem
                              value={optIndex.toString()}
                              id={`${question.id}-${optIndex}`}
                            />
                            <Label
                              htmlFor={`${question.id}-${optIndex}`}
                              className="cursor-pointer"
                            >
                              {option}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </CardContent>
                  </Card>
                ))}

                <Button
                  className="w-full"
                  onClick={handleSubmit}
                  disabled={Object.keys(answers).length !== questions.length}
                >
                  Submit Quiz
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                <Card className="bg-secondary/10">
                  <CardContent className="pt-6">
                    <div className="text-center space-y-4">
                      <Trophy className="w-16 h-16 mx-auto text-secondary" />
                      <div>
                        <h3 className="text-2xl font-bold">
                          {score} / {questions.length}
                        </h3>
                        <p className="text-muted-foreground">
                          Score: {Math.round((score / questions.length) * 100)}%
                        </p>
                      </div>
                      <Progress
                        value={(score / questions.length) * 100}
                        className="h-2"
                      />
                    </div>
                  </CardContent>
                </Card>

                <div className="space-y-4">
                  {questions.map((question, index) => {
                    const userAnswer = answers[question.id];
                    const isCorrect = userAnswer === question.correct_answer;

                    return (
                      <Card key={question.id}>
                        <CardHeader>
                          <CardTitle className="text-base flex items-center gap-2">
                            Question {index + 1}
                            {isCorrect ? (
                              <CheckCircle2 className="w-5 h-5 text-secondary" />
                            ) : (
                              <span className="text-destructive">✗</span>
                            )}
                          </CardTitle>
                          <p className="text-sm">{question.question}</p>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div>
                            <p className="text-sm font-medium">Your answer:</p>
                            <p className="text-sm text-muted-foreground">
                              {question.options[userAnswer]}
                            </p>
                          </div>
                          {!isCorrect && (
                            <div>
                              <p className="text-sm font-medium text-secondary">
                                Correct answer:
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {question.options[question.correct_answer]}
                              </p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>

                <Button className="w-full" onClick={handleClose}>
                  Close
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>

      {/* AI Features */}
      <Chatbot />
      <LanguageTranslator />
    </StudentLayout>
  );
}
