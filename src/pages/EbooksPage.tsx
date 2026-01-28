import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import StudentLayout from '@/components/layouts/StudentLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { BookOpen, CheckCircle2, Download, Eye } from 'lucide-react';
import * as api from '@/db/api';
import type { Ebook, EbookReading } from '@/types/types';
import Chatbot from '@/components/Chatbot';
import LanguageTranslator from '@/components/LanguageTranslator';

export default function EbooksPage() {
  const { profile } = useAuth();
  const [ebooks, setEbooks] = useState<Ebook[]>([]);
  const [readings, setReadings] = useState<EbookReading[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, [profile?.id]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [ebooksData, readingsData] = await Promise.all([
        api.getAllEbooks(),
        profile?.id ? api.getEbookReadings(profile.id) : Promise.resolve([]),
      ]);
      setEbooks(ebooksData);
      setReadings(readingsData);
    } catch (error) {
      console.error('Failed to load ebooks:', error);
    } finally {
      setLoading(false);
    }
  };

  const isRead = (ebookId: string) => {
    return readings.some((r) => r.ebook_id === ebookId);
  };

  const handleMarkRead = async (ebookId: string) => {
    if (!profile?.id) return;

    try {
      await api.markEbookRead(profile.id, ebookId);
      const newReadings = await api.getEbookReadings(profile.id);
      setReadings(newReadings);
      toast({
        title: 'Success',
        description: 'E-book marked as read',
      });
    } catch (error) {
      console.error('Failed to mark ebook read:', error);
    }
  };

  const handleDownload = (ebook: Ebook) => {
    window.open(ebook.file_url, '_blank');
    toast({
      title: 'Downloading',
      description: `Downloading ${ebook.title}`,
    });
  };

  const formatFileSize = (bytes: number | null) => {
    if (!bytes) return 'Unknown size';
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(2)} MB`;
  };

  if (loading) {
    return (
      <StudentLayout>
        <div className="space-y-6">
          <Skeleton className="h-8 w-64 bg-muted" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-80 bg-muted" />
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
          <h1 className="text-3xl font-bold">E-books</h1>
          <p className="text-muted-foreground">
            Read and download e-books for offline access
          </p>
        </div>

        {ebooks.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <BookOpen className="w-12 h-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No e-books available yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ebooks.map((ebook) => (
              <Card key={ebook.id} className="overflow-hidden">
                <div className="h-64 bg-muted relative flex items-center justify-center">
                  {ebook.cover_url ? (
                    <img
                      src={ebook.cover_url}
                      alt={ebook.title}
                      className="max-h-full max-w-full object-contain p-2"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <BookOpen className="w-12 h-12 text-muted-foreground" />
                    </div>
                  )}
                  {isRead(ebook.id) && (
                    <Badge className="absolute top-2 right-2 bg-secondary">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Read
                    </Badge>
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="line-clamp-2">{ebook.title}</CardTitle>
                  {ebook.description && (
                    <CardDescription className="line-clamp-2">
                      {ebook.description}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Size: {formatFileSize(ebook.file_size)}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      className="flex-1"
                      onClick={() => handleDownload(ebook)}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Read
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => handleDownload(ebook)}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                    {!isRead(ebook.id) && (
                      <Button
                        variant="outline"
                        onClick={() => handleMarkRead(ebook.id)}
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
      </div>

      {/* AI Features */}
      <Chatbot />
      <LanguageTranslator />
    </StudentLayout>
  );
}
