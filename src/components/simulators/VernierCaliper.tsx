'use client';

import { useState, useCallback, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RotateCcw, ZoomIn, ZoomOut, Check, X, Eye, EyeOff } from 'lucide-react';

interface VernierCaliperProps {
  onReadingSubmit?: (reading: number) => void;
  targetValue?: number;
}

export function VernierCaliper({ onReadingSubmit, targetValue }: VernierCaliperProps) {
  // Simulation state
  const [jawPosition, setJawPosition] = useState(0); // 0-50mm range
  const [zeroError, setZeroError] = useState(0); // -0.5 to +0.5 mm
  const [zoom, setZoom] = useState(1);
  const [showReadingGuide, setShowReadingGuide] = useState(true);
  const [userReading, setUserReading] = useState('');
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);

  // Calculate readings
  const mainScaleReading = Math.floor(jawPosition);
  const vernierCoincidence = Math.round((jawPosition - mainScaleReading) * 10);
  const totalReading = mainScaleReading + vernierCoincidence * 0.1;
  const correctedReading = totalReading - zeroError;

  // Constants for drawing
  const MAIN_SCALE_START = 50;
  const VERNIER_LENGTH = 50;
  const SCALE_HEIGHT = 120;
  const MM_TO_PX = 8 * zoom;

  // Handle reset
  const handleReset = useCallback(() => {
    setJawPosition(0);
    setZeroError(0);
    setUserReading('');
    setFeedback(null);
  }, []);

  // Generate random zero error
  const generateRandomZeroError = useCallback(() => {
    const errors = [-0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3];
    setZeroError(errors[Math.floor(Math.random() * errors.length)]);
  }, []);

  // Set random object
  const setRandomObject = useCallback(() => {
    const randomValue = Math.round((Math.random() * 40 + 5) * 10) / 10;
    setJawPosition(randomValue);
    setUserReading('');
    setFeedback(null);
  }, []);

  // Check user answer
  const checkAnswer = useCallback(() => {
    const userValue = parseFloat(userReading);
    if (isNaN(userValue)) {
      setFeedback({ correct: false, message: 'Please enter a valid number' });
      return;
    }

    const diff = Math.abs(userValue - correctedReading);
    if (diff < 0.05) {
      setFeedback({ correct: true, message: `Correct! The reading is ${correctedReading.toFixed(2)} mm` });
      onReadingSubmit?.(correctedReading);
    } else {
      setFeedback({
        correct: false,
        message: `Incorrect. Try again! (Your answer: ${userValue} mm)`
      });
    }
  }, [userReading, correctedReading, onReadingSubmit]);

  return (
    <div className="w-full space-y-6">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-sm text-muted-foreground">{Math.round(zoom * 100)}%</span>
          <Button variant="outline" size="sm" onClick={() => setZoom(Math.min(2, zoom + 0.25))}>
            <ZoomIn className="h-4 w-4" />
          </Button>
        </div>
        <Button variant="outline" size="sm" onClick={handleReset}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset
        </Button>
        <Button variant="outline" size="sm" onClick={generateRandomZeroError}>
          Set Zero Error
        </Button>
        <Button variant="outline" size="sm" onClick={setRandomObject}>
          New Object
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowReadingGuide(!showReadingGuide)}
        >
          {showReadingGuide ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
          {showReadingGuide ? 'Hide' : 'Show'} Guide
        </Button>
      </div>

      {/* Vernier Caliper SVG */}
      <div className="overflow-x-auto rounded-lg border bg-white p-4">
        <svg
          width={Math.max(600, 100 + 60 * MM_TO_PX)}
          height={200 * zoom}
          viewBox={`0 0 ${Math.max(600, 100 + 60 * MM_TO_PX)} ${200 * zoom}`}
          className="mx-auto"
        >
          {/* Background */}
          <rect x="0" y="0" width="100%" height="100%" fill="#f8fafc" />

          {/* Main Scale Body */}
          <rect
            x={MAIN_SCALE_START - 10}
            y={20 * zoom}
            width={55 * MM_TO_PX + 20}
            height={40 * zoom}
            fill="#64748b"
            rx="4"
          />

          {/* Main Scale */}
          <rect
            x={MAIN_SCALE_START}
            y={50 * zoom}
            width={55 * MM_TO_PX}
            height={SCALE_HEIGHT * zoom}
            fill="#e2e8f0"
          />

          {/* Main Scale Markings (mm) */}
          {Array.from({ length: 56 }).map((_, i) => {
            const x = MAIN_SCALE_START + i * MM_TO_PX;
            const isCm = i % 10 === 0;
            const is5mm = i % 5 === 0;
            return (
              <g key={`main-${i}`}>
                <line
                  x1={x}
                  y1={50 * zoom}
                  x2={x}
                  y2={(50 + (isCm ? 25 : is5mm ? 18 : 12)) * zoom}
                  stroke="#1e293b"
                  strokeWidth={isCm ? 2 : 1}
                />
                {isCm && (
                  <text
                    x={x}
                    y={85 * zoom}
                    textAnchor="middle"
                    fontSize={12 * zoom}
                    fill="#1e293b"
                    fontWeight="bold"
                  >
                    {i / 10}
                  </text>
                )}
              </g>
            );
          })}

          {/* Vernier Scale Body */}
          <rect
            x={MAIN_SCALE_START + jawPosition * MM_TO_PX - 5}
            y={95 * zoom}
            width={VERNIER_LENGTH * MM_TO_PX + 10}
            height={80 * zoom}
            fill="#3b82f6"
            rx="4"
          />

          {/* Vernier Scale */}
          <rect
            x={MAIN_SCALE_START + jawPosition * MM_TO_PX}
            y={95 * zoom}
            width={9 * MM_TO_PX}
            height={35 * zoom}
            fill="#dbeafe"
          />

          {/* Vernier Scale Markings (10 divisions = 9mm) */}
          {Array.from({ length: 11 }).map((_, i) => {
            const x = MAIN_SCALE_START + jawPosition * MM_TO_PX + i * 0.9 * MM_TO_PX;
            const isZeroOrTen = i === 0 || i === 10;
            const isMiddle = i === 5;

            // Check if this division coincides with main scale
            const isCoinciding = i === vernierCoincidence;

            return (
              <g key={`vernier-${i}`}>
                <line
                  x1={x}
                  y1={(95 + 35) * zoom}
                  x2={x}
                  y2={(95 + 35 - (isZeroOrTen ? 20 : isMiddle ? 15 : 10)) * zoom}
                  stroke={isCoinciding ? '#dc2626' : '#1e293b'}
                  strokeWidth={isCoinciding ? 2.5 : isZeroOrTen ? 1.5 : 1}
                />
                <text
                  x={x}
                  y={(95 + 50) * zoom}
                  textAnchor="middle"
                  fontSize={10 * zoom}
                  fill="#1e293b"
                  fontWeight={isZeroOrTen ? 'bold' : 'normal'}
                >
                  {i}
                </text>
              </g>
            );
          })}

          {/* Zero Error Indicator */}
          {zeroError !== 0 && jawPosition === 0 && (
            <g>
              <line
                x1={MAIN_SCALE_START}
                y1={55 * zoom}
                x2={MAIN_SCALE_START}
                y2={125 * zoom}
                stroke="#dc2626"
                strokeWidth={2}
                strokeDasharray="4"
              />
              <text
                x={MAIN_SCALE_START + 5}
                y={160 * zoom}
                fontSize={10 * zoom}
                fill="#dc2626"
              >
                Zero Error: {zeroError > 0 ? '+' : ''}{zeroError.toFixed(1)} mm
              </text>
            </g>
          )}

          {/* Jaws */}
          {/* Fixed Jaw */}
          <rect
            x={MAIN_SCALE_START - 8}
            y={45 * zoom}
            width={8}
            height={130 * zoom}
            fill="#475569"
            rx="2"
          />

          {/* Movable Jaw */}
          <rect
            x={MAIN_SCALE_START + jawPosition * MM_TO_PX - 5}
            y={45 * zoom}
            width={8}
            height={130 * zoom}
            fill="#475569"
            rx="2"
          />

          {/* Object being measured */}
          {jawPosition > 0 && (
            <rect
              x={MAIN_SCALE_START}
              y={60 * zoom}
              width={jawPosition * MM_TO_PX - 5}
              height={100 * zoom}
              fill="#fbbf24"
              stroke="#f59e0b"
              strokeWidth={2}
              rx="4"
            />
          )}
        </svg>
      </div>

      {/* Jaw Position Slider */}
      <div className="space-y-2">
        <Label>Move Jaw Position ({jawPosition.toFixed(1)} mm)</Label>
        <Slider
          value={[jawPosition]}
          onValueChange={([value]) => setJawPosition(value)}
          min={0}
          max={50}
          step={0.1}
          className="w-full"
        />
      </div>

      {/* Reading Guide */}
      {showReadingGuide && (
        <Card className="bg-blue-50 dark:bg-blue-950/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Reading Guide</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-muted-foreground">Main Scale Reading (MSR):</span>
                <span className="ml-2 font-bold">{mainScaleReading} mm</span>
              </div>
              <div>
                <span className="text-muted-foreground">Vernier Coincidence (VC):</span>
                <span className="ml-2 font-bold text-red-600">{vernierCoincidence}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Least Count (LC):</span>
                <span className="ml-2 font-bold">0.1 mm</span>
              </div>
              <div>
                <span className="text-muted-foreground">Total Reading:</span>
                <span className="ml-2 font-bold">{mainScaleReading} + ({vernierCoincidence} × 0.1) = {totalReading.toFixed(1)} mm</span>
              </div>
            </div>
            {zeroError !== 0 && (
              <div className="mt-2 rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900/30">
                <span className="text-muted-foreground">Zero Error:</span>
                <span className="ml-2 font-bold text-yellow-700 dark:text-yellow-400">
                  {zeroError > 0 ? '+' : ''}{zeroError.toFixed(1)} mm
                </span>
                <br />
                <span className="text-muted-foreground">Corrected Reading:</span>
                <span className="ml-2 font-bold text-green-700 dark:text-green-400">
                  {totalReading.toFixed(1)} - ({zeroError > 0 ? '+' : ''}{zeroError.toFixed(1)}) = {correctedReading.toFixed(2)} mm
                </span>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Answer Input */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Enter Your Reading</CardTitle>
          <CardDescription>
            What is the {zeroError !== 0 ? 'corrected' : 'total'} reading? (in mm)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <Input
                type="number"
                step="0.01"
                placeholder="e.g., 12.30"
                value={userReading}
                onChange={(e) => setUserReading(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
              />
            </div>
            <Button onClick={checkAnswer}>
              Check Answer
            </Button>
          </div>
          {feedback && (
            <div
              className={`mt-4 flex items-center gap-2 rounded-lg p-3 ${
                feedback.correct
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                  : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
              }`}
            >
              {feedback.correct ? (
                <Check className="h-5 w-5" />
              ) : (
                <X className="h-5 w-5" />
              )}
              {feedback.message}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">How to Read</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          <ol className="list-inside list-decimal space-y-1">
            <li>Read the Main Scale Reading (MSR) - the last visible mm mark before the vernier zero</li>
            <li>Find the Vernier Coincidence (VC) - which vernier line exactly aligns with a main scale line (shown in red)</li>
            <li>Calculate: <strong>Total Reading = MSR + (VC × 0.1) mm</strong></li>
            <li>If there is zero error, subtract it: <strong>Corrected = Total - Zero Error</strong></li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
