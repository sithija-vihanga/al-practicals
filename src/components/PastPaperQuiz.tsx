'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import {
  ChevronRight,
  ChevronLeft,
  Check,
  X,
  Eye,
  EyeOff,
  RotateCcw,
  Trophy,
  BookOpen,
  Calendar,
  Target
} from 'lucide-react';
import { getQuestionsForPractical, type PastPaperQuestion } from '@/data/past-papers';

interface PastPaperQuizProps {
  practicalId: string;
}

export function PastPaperQuiz({ practicalId }: PastPaperQuizProps) {
  const questions = useMemo(() => getQuestionsForPractical(practicalId), [practicalId]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<Set<string>>(new Set());
  const [results, setResults] = useState<Record<string, boolean>>({});

  if (questions.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <BookOpen className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <h3 className="font-semibold text-lg">No Past Papers Available</h3>
          <p className="text-sm text-muted-foreground mt-2">
            Past paper questions for this practical will be added soon.
          </p>
        </CardContent>
      </Card>
    );
  }

  const currentQuestion = questions[currentIndex];

  const handleSubmit = () => {
    if (!userAnswer.trim()) return;

    setShowAnswer(true);

    if (!answered.has(currentQuestion.id)) {
      setAnswered(prev => new Set(prev).add(currentQuestion.id));

      // Simple check - if answer contains key terms (for now, just mark as answered)
      const isCorrect = userAnswer.toLowerCase().includes(
        currentQuestion.answer.toLowerCase().split(' ')[0]
      );
      setResults(prev => ({ ...prev, [currentQuestion.id]: isCorrect }));
      if (isCorrect) {
        setScore(prev => prev + 1);
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserAnswer('');
      setShowAnswer(false);
      setShowExplanation(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setUserAnswer('');
      setShowAnswer(false);
      setShowExplanation(false);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setUserAnswer('');
    setShowAnswer(false);
    setShowExplanation(false);
    setScore(0);
    setAnswered(new Set());
    setResults({});
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'medium': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'hard': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-4">
      {/* Progress Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="gap-1">
            <BookOpen className="h-3 w-3" />
            {currentIndex + 1} / {questions.length}
          </Badge>
          <Badge variant="secondary" className="gap-1">
            <Trophy className="h-3 w-3" />
            Score: {score} / {answered.size}
          </Badge>
        </div>
        <Button variant="ghost" size="sm" onClick={handleReset}>
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset
        </Button>
      </div>

      {/* Question Card */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <Badge variant="outline" className="gap-1">
              <Calendar className="h-3 w-3" />
              {currentQuestion.year}
            </Badge>
            <Badge className={getDifficultyColor(currentQuestion.difficulty)}>
              {currentQuestion.difficulty}
            </Badge>
            <Badge variant="secondary">
              {currentQuestion.marks} marks
            </Badge>
            <Badge variant="outline">
              Q{currentQuestion.questionNumber}
            </Badge>
          </div>
          <CardTitle className="text-base leading-relaxed">
            {currentQuestion.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Answer Input */}
          {!showAnswer && (
            <div className="space-y-3">
              <Textarea
                placeholder="Type your answer here..."
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className="min-h-[100px]"
              />
              <div className="flex gap-2">
                <Button onClick={handleSubmit} disabled={!userAnswer.trim()}>
                  <Check className="h-4 w-4 mr-2" />
                  Submit Answer
                </Button>
                <Button variant="outline" onClick={() => setShowAnswer(true)}>
                  <Eye className="h-4 w-4 mr-2" />
                  Show Answer
                </Button>
              </div>
            </div>
          )}

          {/* Answer Display */}
          {showAnswer && (
            <div className="space-y-4">
              {userAnswer && (
                <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-950/30">
                  <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-1">Your Answer:</p>
                  <p className="text-sm">{userAnswer}</p>
                </div>
              )}

              <div className="rounded-lg bg-green-50 p-4 dark:bg-green-950/30">
                <p className="text-sm font-medium text-green-700 dark:text-green-400 mb-1">Correct Answer:</p>
                <p className="text-sm whitespace-pre-wrap">{currentQuestion.answer}</p>
              </div>

              {/* Explanation Toggle */}
              {currentQuestion.explanation && (
                <div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowExplanation(!showExplanation)}
                    className="mb-2"
                  >
                    {showExplanation ? (
                      <><EyeOff className="h-4 w-4 mr-2" />Hide Explanation</>
                    ) : (
                      <><Eye className="h-4 w-4 mr-2" />Show Explanation</>
                    )}
                  </Button>

                  {showExplanation && (
                    <div className="rounded-lg bg-amber-50 p-4 dark:bg-amber-950/30">
                      <p className="text-sm font-medium text-amber-700 dark:text-amber-400 mb-2">Explanation:</p>
                      <pre className="text-sm whitespace-pre-wrap font-sans">{currentQuestion.explanation}</pre>
                    </div>
                  )}
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {currentQuestion.tags.map((tag, idx) => (
                  <Badge key={idx} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>

        {/* Question dots */}
        <div className="flex gap-1 flex-wrap justify-center">
          {questions.map((q, idx) => (
            <button
              key={q.id}
              onClick={() => {
                setCurrentIndex(idx);
                setUserAnswer('');
                setShowAnswer(false);
                setShowExplanation(false);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                idx === currentIndex
                  ? 'bg-primary'
                  : answered.has(q.id)
                  ? results[q.id]
                    ? 'bg-green-500'
                    : 'bg-red-500'
                  : 'bg-muted hover:bg-muted-foreground/30'
              }`}
            />
          ))}
        </div>

        <Button
          variant="outline"
          onClick={handleNext}
          disabled={currentIndex === questions.length - 1}
        >
          Next
          <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>

      {/* Summary when all answered */}
      {answered.size === questions.length && (
        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30">
          <CardContent className="py-6 text-center">
            <Trophy className="h-12 w-12 text-yellow-500 mx-auto mb-3" />
            <h3 className="text-xl font-bold">Quiz Complete!</h3>
            <p className="text-lg mt-2">
              Your Score: <span className="font-bold text-green-600">{score}</span> / {questions.length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {score === questions.length
                ? 'Perfect score! Excellent work!'
                : score >= questions.length * 0.7
                ? 'Great job! Keep practicing!'
                : 'Keep studying and try again!'}
            </p>
            <Button onClick={handleReset} className="mt-4">
              <RotateCcw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
