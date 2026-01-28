import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Play, Pause, RotateCcw, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import * as api from '@/db/api';

interface StudyTimerProps {
  userId: string;
  onSessionComplete?: () => void;
}

export default function StudyTimer({ userId, onSessionComplete }: StudyTimerProps) {
  const [duration, setDuration] = useState(25); // Default 25 minutes (Pomodoro)
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const { toast } = useToast();

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const startTimer = () => {
    if (!isRunning) {
      // Starting fresh
      setTimeLeft(duration * 60);
      setIsRunning(true);
      setIsPaused(false);
      startTimeRef.current = Date.now();
    } else if (isPaused) {
      // Resuming from pause
      setIsPaused(false);
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleTimerComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    toast({
      title: isRunning && isPaused ? 'Timer Resumed' : 'Timer Started',
      description: `Focus for ${duration} minutes! 🎯`,
    });
  };

  const pauseTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsPaused(true);
    toast({
      title: 'Timer Paused',
      description: 'Take a break if you need! ⏸️',
    });
  };

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setTimeLeft(0);
    setIsRunning(false);
    setIsPaused(false);
    toast({
      title: 'Timer Reset',
      description: 'Ready for a new session! 🔄',
    });
  };

  const handleTimerComplete = async () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setIsRunning(false);
    setIsPaused(false);

    // Save study session
    try {
      await api.createStudySession({
        user_id: userId,
        duration: duration * 60, // Convert minutes to seconds
        session_date: new Date().toISOString().split('T')[0],
      });

      toast({
        title: '🎉 Session Complete!',
        description: `Great work! You studied for ${duration} minutes.`,
      });

      if (onSessionComplete) {
        onSessionComplete();
      }
    } catch (error) {
      console.error('Failed to save study session:', error);
      toast({
        title: 'Error',
        description: 'Failed to save study session',
        variant: 'destructive',
      });
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgress = (): number => {
    if (!isRunning) return 0;
    const totalSeconds = duration * 60;
    return ((totalSeconds - timeLeft) / totalSeconds) * 100;
  };

  return (
    <Card className="border-2 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Study Timer
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Duration Input */}
        {!isRunning && (
          <div className="space-y-2">
            <Label htmlFor="duration">Duration (minutes)</Label>
            <Input
              id="duration"
              type="number"
              min="1"
              max="180"
              value={duration}
              onChange={(e) => setDuration(Math.max(1, Math.min(180, parseInt(e.target.value) || 1)))}
              className="text-center text-lg font-semibold"
            />
            <div className="flex gap-2 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDuration(15)}
              >
                15 min
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDuration(25)}
              >
                25 min
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDuration(45)}
              >
                45 min
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDuration(60)}
              >
                60 min
              </Button>
            </div>
          </div>
        )}

        {/* Timer Display */}
        {isRunning && (
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary">
                {formatTime(timeLeft)}
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                {duration} minute session
              </p>
            </div>
            <Progress value={getProgress()} className="h-2" />
          </div>
        )}

        {/* Control Buttons */}
        <div className="flex gap-2">
          {!isRunning || isPaused ? (
            <Button
              onClick={startTimer}
              className="flex-1"
              size="lg"
            >
              <Play className="w-4 h-4 mr-2" />
              {isRunning && isPaused ? 'Resume' : 'Start'}
            </Button>
          ) : (
            <Button
              onClick={pauseTimer}
              variant="secondary"
              className="flex-1"
              size="lg"
            >
              <Pause className="w-4 h-4 mr-2" />
              Pause
            </Button>
          )}
          
          {isRunning && (
            <Button
              onClick={resetTimer}
              variant="outline"
              size="lg"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          )}
        </div>

        {/* Tips */}
        {!isRunning && (
          <div className="text-xs text-muted-foreground text-center">
            💡 Tip: Try the Pomodoro technique - 25 minutes of focused study!
          </div>
        )}
      </CardContent>
    </Card>
  );
}
