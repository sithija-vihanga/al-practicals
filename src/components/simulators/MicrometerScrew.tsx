'use client';

import { useState, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RotateCcw, ZoomIn, ZoomOut, Check, X, Eye, EyeOff } from 'lucide-react';

export function MicrometerScrew() {
  const [thimblePosition, setThimblePosition] = useState(0); // 0-25mm range
  const [zeroError, setZeroError] = useState(0); // -0.05 to +0.05 mm
  const [zoom, setZoom] = useState(1);
  const [showReadingGuide, setShowReadingGuide] = useState(true);
  const [userReading, setUserReading] = useState('');
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);

  // Calculate readings
  // Pitch = 0.5mm, 50 divisions on thimble, so LC = 0.5/50 = 0.01mm
  const fullRotations = Math.floor(thimblePosition / 0.5);
  const sleeveReading = fullRotations * 0.5; // Main scale in 0.5mm divisions
  const thimbleDivision = Math.round((thimblePosition % 0.5) / 0.01);
  const thimbleReading = thimbleDivision * 0.01;
  const totalReading = sleeveReading + thimbleReading;
  const correctedReading = totalReading - zeroError;

  const handleReset = useCallback(() => {
    setThimblePosition(0);
    setZeroError(0);
    setUserReading('');
    setFeedback(null);
  }, []);

  const generateRandomZeroError = useCallback(() => {
    const errors = [-0.03, -0.02, -0.01, 0, 0.01, 0.02, 0.03];
    setZeroError(errors[Math.floor(Math.random() * errors.length)]);
  }, []);

  const setRandomObject = useCallback(() => {
    const randomValue = Math.round((Math.random() * 20 + 2) * 100) / 100;
    setThimblePosition(randomValue);
    setUserReading('');
    setFeedback(null);
  }, []);

  const checkAnswer = useCallback(() => {
    const userValue = parseFloat(userReading);
    if (isNaN(userValue)) {
      setFeedback({ correct: false, message: 'Please enter a valid number' });
      return;
    }

    const diff = Math.abs(userValue - correctedReading);
    if (diff < 0.005) {
      setFeedback({ correct: true, message: `Correct! The reading is ${correctedReading.toFixed(2)} mm` });
    } else {
      setFeedback({
        correct: false,
        message: `Incorrect. Try again! (Your answer: ${userValue} mm)`
      });
    }
  }, [userReading, correctedReading]);

  // SVG dimensions
  const SCALE = zoom;
  const WIDTH = 500 * SCALE;
  const HEIGHT = 200 * SCALE;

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

      {/* Micrometer SVG */}
      <div className="overflow-x-auto rounded-lg border bg-white p-4">
        <svg
          width={WIDTH}
          height={HEIGHT}
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="mx-auto"
        >
          {/* Background */}
          <rect x="0" y="0" width={WIDTH} height={HEIGHT} fill="#f8fafc" />

          {/* Frame (U-shaped) */}
          <path
            d={`M ${50 * SCALE} ${60 * SCALE}
                L ${50 * SCALE} ${140 * SCALE}
                Q ${50 * SCALE} ${160 * SCALE} ${70 * SCALE} ${160 * SCALE}
                L ${120 * SCALE} ${160 * SCALE}
                L ${120 * SCALE} ${140 * SCALE}
                L ${80 * SCALE} ${140 * SCALE}
                Q ${70 * SCALE} ${140 * SCALE} ${70 * SCALE} ${130 * SCALE}
                L ${70 * SCALE} ${70 * SCALE}
                Q ${70 * SCALE} ${60 * SCALE} ${80 * SCALE} ${60 * SCALE}
                L ${120 * SCALE} ${60 * SCALE}
                L ${120 * SCALE} ${40 * SCALE}
                L ${70 * SCALE} ${40 * SCALE}
                Q ${50 * SCALE} ${40 * SCALE} ${50 * SCALE} ${60 * SCALE}
                Z`}
            fill="#475569"
          />

          {/* Anvil */}
          <rect
            x={115 * SCALE}
            y={85 * SCALE}
            width={25 * SCALE}
            height={30 * SCALE}
            fill="#64748b"
          />
          <rect
            x={135 * SCALE}
            y={90 * SCALE}
            width={10 * SCALE}
            height={20 * SCALE}
            fill="#94a3b8"
          />

          {/* Sleeve (Main Scale) */}
          <rect
            x={200 * SCALE}
            y={80 * SCALE}
            width={150 * SCALE}
            height={40 * SCALE}
            fill="#e2e8f0"
            stroke="#475569"
            strokeWidth={2}
          />

          {/* Sleeve Markings (0.5mm divisions) */}
          {Array.from({ length: 26 }).map((_, i) => {
            const x = (200 + i * 5) * SCALE;
            const isWhole = i % 2 === 0;
            return (
              <g key={`sleeve-${i}`}>
                <line
                  x1={x}
                  y1={100 * SCALE}
                  x2={x}
                  y2={(100 + (isWhole ? 15 : 10)) * SCALE}
                  stroke="#1e293b"
                  strokeWidth={isWhole ? 2 : 1}
                />
                {isWhole && (
                  <text
                    x={x}
                    y={95 * SCALE}
                    textAnchor="middle"
                    fontSize={10 * SCALE}
                    fill="#1e293b"
                  >
                    {i / 2}
                  </text>
                )}
              </g>
            );
          })}

          {/* Thimble */}
          <g transform={`translate(${(200 + thimblePosition * 10) * SCALE}, 0)`}>
            {/* Thimble body */}
            <rect
              x={0}
              y={70 * SCALE}
              width={80 * SCALE}
              height={60 * SCALE}
              fill="#3b82f6"
              rx={5}
            />

            {/* Thimble edge with divisions */}
            <rect
              x={0}
              y={75 * SCALE}
              width={15 * SCALE}
              height={50 * SCALE}
              fill="#dbeafe"
            />

            {/* Thimble scale (50 divisions for one rotation) */}
            {Array.from({ length: 11 }).map((_, i) => {
              const division = (thimbleDivision + i - 5 + 50) % 50;
              const yOffset = (i - 5) * 4 * SCALE;
              const isFive = division % 5 === 0;
              const isZero = division === 0;

              if (Math.abs(yOffset) > 20 * SCALE) return null;

              return (
                <g key={`thimble-${i}`}>
                  <line
                    x1={0}
                    y1={(100 + yOffset / SCALE) * SCALE}
                    x2={(isFive ? 12 : 8) * SCALE}
                    y2={(100 + yOffset / SCALE) * SCALE}
                    stroke={isZero ? '#dc2626' : '#1e293b'}
                    strokeWidth={isZero ? 2 : 1}
                  />
                  {isFive && (
                    <text
                      x={-5 * SCALE}
                      y={(102 + yOffset / SCALE) * SCALE}
                      textAnchor="end"
                      fontSize={8 * SCALE}
                      fill={isZero ? '#dc2626' : '#1e293b'}
                      fontWeight={isZero ? 'bold' : 'normal'}
                    >
                      {division}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Ratchet */}
            <rect
              x={60 * SCALE}
              y={85 * SCALE}
              width={30 * SCALE}
              height={30 * SCALE}
              fill="#1e40af"
              rx={3}
            />
            {/* Ratchet stripes */}
            {[0, 1, 2, 3].map((i) => (
              <line
                key={`ratchet-${i}`}
                x1={(65 + i * 6) * SCALE}
                y1={88 * SCALE}
                x2={(65 + i * 6) * SCALE}
                y2={112 * SCALE}
                stroke="#3b82f6"
                strokeWidth={2}
              />
            ))}
          </g>

          {/* Spindle */}
          <rect
            x={145 * SCALE}
            y={92 * SCALE}
            width={(55 + thimblePosition * 10) * SCALE}
            height={16 * SCALE}
            fill="#94a3b8"
          />

          {/* Object being measured */}
          {thimblePosition > 0 && (
            <rect
              x={145 * SCALE}
              y={88 * SCALE}
              width={Math.min(thimblePosition * 10, 50) * SCALE}
              height={24 * SCALE}
              fill="#fbbf24"
              stroke="#f59e0b"
              strokeWidth={2}
              rx={2}
            />
          )}

          {/* Reference line */}
          <line
            x1={(200 + thimblePosition * 10 - 2) * SCALE}
            y1={75 * SCALE}
            x2={(200 + thimblePosition * 10 - 2) * SCALE}
            y2={125 * SCALE}
            stroke="#dc2626"
            strokeWidth={2}
          />
        </svg>
      </div>

      {/* Thimble Position Slider */}
      <div className="space-y-2">
        <Label>Rotate Thimble ({thimblePosition.toFixed(2)} mm)</Label>
        <Slider
          value={[thimblePosition]}
          onValueChange={([value]) => setThimblePosition(value)}
          min={0}
          max={25}
          step={0.01}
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
                <span className="text-muted-foreground">Sleeve Reading (PSR):</span>
                <span className="ml-2 font-bold">{sleeveReading.toFixed(2)} mm</span>
              </div>
              <div>
                <span className="text-muted-foreground">Thimble Division (HSR):</span>
                <span className="ml-2 font-bold text-red-600">{thimbleDivision}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Least Count (LC):</span>
                <span className="ml-2 font-bold">0.01 mm</span>
              </div>
              <div>
                <span className="text-muted-foreground">Total Reading:</span>
                <span className="ml-2 font-bold">{sleeveReading.toFixed(2)} + ({thimbleDivision} × 0.01) = {totalReading.toFixed(2)} mm</span>
              </div>
            </div>
            {zeroError !== 0 && (
              <div className="mt-2 rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900/30">
                <span className="text-muted-foreground">Zero Error:</span>
                <span className="ml-2 font-bold text-yellow-700 dark:text-yellow-400">
                  {zeroError > 0 ? '+' : ''}{zeroError.toFixed(2)} mm
                </span>
                <br />
                <span className="text-muted-foreground">Corrected Reading:</span>
                <span className="ml-2 font-bold text-green-700 dark:text-green-400">
                  {totalReading.toFixed(2)} - ({zeroError > 0 ? '+' : ''}{zeroError.toFixed(2)}) = {correctedReading.toFixed(2)} mm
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
                placeholder="e.g., 5.67"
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
              {feedback.correct ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />}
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
            <li>Read the Pitch Scale Reading (PSR) - the last visible 0.5mm mark on the sleeve</li>
            <li>Read the Head Scale Reading (HSR) - which thimble division aligns with the reference line</li>
            <li>Calculate: <strong>Total Reading = PSR + (HSR × 0.01) mm</strong></li>
            <li>If there is zero error, subtract it: <strong>Corrected = Total - Zero Error</strong></li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
