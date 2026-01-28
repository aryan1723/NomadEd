import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import StudentLayout from '@/components/layouts/StudentLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Video, CheckCircle2, Play } from 'lucide-react';
import * as api from '@/db/api';
import type { Lecture, LectureCompletion } from '@/types/types';
import Chatbot from '@/components/Chatbot';
import LanguageTranslator from '@/components/LanguageTranslator';

export default function LecturesPage() {
  const { profile } = useAuth();
  const [lectures, setLectures] = useState<Lecture[]>([]);
  const [completions, setCompletions] = useState<LectureCompletion[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLecture, setSelectedLecture] = useState<Lecture | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, [profile?.id]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [lecturesData, completionsData] = await Promise.all([
        api.getAllLectures(),
        profile?.id ? api.getLectureCompletions(profile.id) : Promise.resolve([]),
      ]);
      setLectures(lecturesData);
      setCompletions(completionsData);
    } catch (error) {
      console.error('Failed to load lectures:', error);
    } finally {
      setLoading(false);
    }
  };

  const isCompleted = (lectureId: string) => {
    return completions.some((c) => c.lecture_id === lectureId);
  };

  const handleMarkComplete = async (lectureId: string) => {
    if (!profile?.id) return;

    try {
      await api.markLectureComplete(profile.id, lectureId);
      const newCompletions = await api.getLectureCompletions(profile.id);
      setCompletions(newCompletions);
      toast({
        title: 'Success',
        description: 'Lecture marked as complete',
      });
    } catch (error) {
      console.error('Failed to mark lecture complete:', error);
    }
  };

  if (loading) {
    return (
      <StudentLayout>
        <div className="space-y-6">
          <Skeleton className="h-8 w-64 bg-muted" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-64 bg-muted" />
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
          <h1 className="text-3xl font-bold">Lectures</h1>
          <p className="text-muted-foreground">
            Watch video lectures and track your progress
          </p>
        </div>

        {lectures.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Video className="w-12 h-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No lectures available yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {lectures.map((lecture) => (
              <Card key={lecture.id} className="overflow-hidden">
                <div className="aspect-video bg-muted relative">
                  {lecture.thumbnail_url ? (
                    <img
                      src={lecture.thumbnail_url}
                      alt={lecture.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <Video className="w-12 h-12 text-muted-foreground" />
                    </div>
                  )}
                  {isCompleted(lecture.id) && (
                    <Badge className="absolute top-2 right-2 bg-secondary">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Completed
                    </Badge>
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="line-clamp-2">{lecture.title}</CardTitle>
                  {lecture.description && (
                    <CardDescription className="line-clamp-2">
                      {lecture.description}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent className="space-y-2">
                  {lecture.duration && (
                    <p className="text-sm text-muted-foreground">
                      Duration: {Math.floor(lecture.duration / 60)} minutes
                    </p>
                  )}
                  <div className="flex gap-2">
                    <Button
                      className="flex-1"
                      onClick={() => setSelectedLecture(lecture)}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Watch
                    </Button>
                    {!isCompleted(lecture.id) && (
                      <Button
                        variant="outline"
                        onClick={() => handleMarkComplete(lecture.id)}
                        title="Mark as complete"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Video Player Dialog */}
        <Dialog
          open={!!selectedLecture}
          onOpenChange={(open) => !open && setSelectedLecture(null)}
        >
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>{selectedLecture?.title}</DialogTitle>
            </DialogHeader>
            <div className="aspect-video bg-black rounded-lg overflow-hidden">
              {selectedLecture?.video_type === 'iframe' ? (
                <iframe
                  src={selectedLecture.video_url}
                  className="w-full h-full"
                  allowFullScreen
                  title={selectedLecture.title}
                />
              ) : (
                <video
                  src={selectedLecture?.video_url}
                  controls
                  className="w-full h-full"
                >
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
            {selectedLecture?.description && (
              <p className="text-sm text-muted-foreground">
                {selectedLecture.description}
              </p>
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
