'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { RotateCcw, ZoomIn, ZoomOut, Check, X, Eye, EyeOff, Target, Shuffle } from 'lucide-react';

interface ObjectToMeasure {
  width: number;
  type: 'cylinder' | 'block' | 'sphere';
  name: string;
}

const SAMPLE_OBJECTS: ObjectToMeasure[] = [
  { width: 12.48, type: 'cylinder', name: 'Metal Rod' },
  { width: 25.76, type: 'block', name: 'Wooden Block' },
  { width: 8.34, type: 'sphere', name: 'Ball Bearing' },
  { width: 35.22, type: 'block', name: 'Glass Slide' },
  { width: 18.96, type: 'cylinder', name: 'PVC Pipe' },
  { width: 42.58, type: 'block', name: 'Metal Plate' },
  { width: 6.82, type: 'sphere', name: 'Marble' },
  { width: 28.14, type: 'cylinder', name: 'Copper Wire Bundle' },
  { width: 15.66, type: 'block', name: 'Eraser' },
  { width: 52.40, type: 'block', name: 'Textbook' },
];

export function VernierCaliperRealistic() {
  const [jawPosition, setJawPosition] = useState(0); // 0-150mm range
  const [zeroError, setZeroError] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [showGuide, setShowGuide] = useState(false);
  const [userReading, setUserReading] = useState('');
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [currentObject, setCurrentObject] = useState<ObjectToMeasure | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  // Calculate readings
  const leastCount = 0.02; // 0.02mm for 50-division vernier
  const mainScaleReading = Math.floor(jawPosition);
  const vernierCoincidence = Math.round((jawPosition - mainScaleReading) / leastCount);
  const totalReading = mainScaleReading + vernierCoincidence * leastCount;
  const correctedReading = totalReading - zeroError;

  // Handle mouse/touch drag with collision detection
  const handleMouseDown = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    e.preventDefault();
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || !svgRef.current) return;

    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const x = (clientX - rect.left) / zoom;

    // Convert pixel position to mm (scale: 4 pixels per mm)
    let mmPosition = Math.max(0, Math.min(150, (x - 80) / 4));

    // COLLISION DETECTION: Stop at object boundary if object exists
    if (currentObject) {
      // The jaw cannot go below the object width (object is rigid)
      mmPosition = Math.max(currentObject.width, mmPosition);
    }

    setJawPosition(Math.round(mmPosition * 50) / 50); // Snap to 0.02mm
  }, [isDragging, zoom, currentObject]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
      return () => {
        window.removeEventListener('mouseup', handleMouseUp);
        window.removeEventListener('touchend', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseUp]);

  const handleReset = useCallback(() => {
    setJawPosition(0);
    setZeroError(0);
    setCurrentObject(null);
    setUserReading('');
    setFeedback(null);
    setShowAnswer(false);
  }, []);

  const generateRandomZeroError = useCallback(() => {
    const errors = [-0.04, -0.02, 0, 0.02, 0.04, 0.06];
    setZeroError(errors[Math.floor(Math.random() * errors.length)]);
    setJawPosition(0);
    setCurrentObject(null);
    setFeedback(null);
  }, []);

  const setRandomObject = useCallback(() => {
    const obj = SAMPLE_OBJECTS[Math.floor(Math.random() * SAMPLE_OBJECTS.length)];
    setCurrentObject(obj);
    // Open jaws wider than object to place it
    setJawPosition(obj.width + 20);
    setUserReading('');
    setFeedback(null);
    setShowAnswer(false);
  }, []);

  const closeJawsToObject = useCallback(() => {
    if (currentObject) {
      // Animate closing to the object - snapping to exact object width
      setJawPosition(currentObject.width);
    }
  }, [currentObject]);

  const checkAnswer = useCallback(() => {
    const userValue = parseFloat(userReading);
    if (isNaN(userValue)) {
      setFeedback({ correct: false, message: 'Please enter a valid number' });
      return;
    }

    const diff = Math.abs(userValue - correctedReading);
    if (diff < 0.01) {
      setFeedback({ correct: true, message: `Correct! The reading is ${correctedReading.toFixed(2)} mm` });
    } else {
      setFeedback({
        correct: false,
        message: `Try again! Check: MSR = ${mainScaleReading} mm, VC = ${vernierCoincidence}`
      });
    }
  }, [userReading, correctedReading, mainScaleReading, vernierCoincidence]);

  // SVG dimensions
  const SCALE = 4 * zoom; // 4 pixels per mm
  const SVG_WIDTH = Math.max(800, 200 + 160 * SCALE);
  const SVG_HEIGHT = 280 * zoom;

  return (
    <div className="w-full space-y-4">
      {/* Controls - Simplified */}
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="default" size="sm" onClick={setRandomObject}>
          <Shuffle className="mr-2 h-4 w-4" />
          New Object
        </Button>
        {currentObject && (
          <Button variant="secondary" size="sm" onClick={closeJawsToObject}>
            Close Jaws
          </Button>
        )}
        <Button variant="outline" size="sm" onClick={generateRandomZeroError}>
          <Target className="mr-2 h-4 w-4" />
          Add Zero Error
        </Button>
        <Button variant="outline" size="sm" onClick={handleReset}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset
        </Button>
        <div className="flex items-center gap-1 rounded-lg border bg-muted/30 p-1">
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setZoom(Math.max(0.6, zoom - 0.2))}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="w-10 text-center text-xs">{Math.round(zoom * 100)}%</span>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setZoom(Math.min(1.5, zoom + 0.2))}>
            <ZoomIn className="h-4 w-4" />
          </Button>
        </div>
        <Button
          variant={showGuide ? 'secondary' : 'ghost'}
          size="sm"
          onClick={() => setShowGuide(!showGuide)}
        >
          {showGuide ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </Button>
      </div>

      {/* Object info */}
      {currentObject && (
        <div className="flex items-center gap-3 rounded-lg bg-amber-50 p-3 dark:bg-amber-950/30">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-200 dark:bg-amber-800">
            {currentObject.type === 'cylinder' && '⬭'}
            {currentObject.type === 'block' && '▭'}
            {currentObject.type === 'sphere' && '●'}
          </div>
          <div>
            <p className="font-medium">{currentObject.name}</p>
            <p className="text-sm text-muted-foreground">
              Measure the width/diameter of this object
            </p>
          </div>
        </div>
      )}

      {/* Vernier Caliper SVG */}
      <div className="overflow-x-auto rounded-xl border-2 bg-gradient-to-b from-slate-100 to-slate-50 p-4 shadow-inner dark:from-slate-800 dark:to-slate-900">
        <svg
          ref={svgRef}
          width={SVG_WIDTH}
          height={SVG_HEIGHT}
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          className="mx-auto cursor-crosshair select-none"
          onMouseMove={handleMouseMove}
          onTouchMove={handleMouseMove}
        >
          <defs>
            <linearGradient id="metalGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e8e8e8" />
              <stop offset="20%" stopColor="#d4d4d4" />
              <stop offset="50%" stopColor="#a8a8a8" />
              <stop offset="80%" stopColor="#c0c0c0" />
              <stop offset="100%" stopColor="#909090" />
            </linearGradient>
            <linearGradient id="steelGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f0f0f0" />
              <stop offset="15%" stopColor="#e0e0e0" />
              <stop offset="50%" stopColor="#b8b8b8" />
              <stop offset="85%" stopColor="#d0d0d0" />
              <stop offset="100%" stopColor="#a0a0a0" />
            </linearGradient>
            <linearGradient id="scaleGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f8f8f8" />
              <stop offset="100%" stopColor="#e8e8e8" />
            </linearGradient>
            <linearGradient id="vernierGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d0d0d0" />
              <stop offset="50%" stopColor="#a0a0a0" />
              <stop offset="100%" stopColor="#888888" />
            </linearGradient>
            <linearGradient id="objectGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="2" dy="3" stdDeviation="3" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* Background */}
          <rect x="0" y="0" width={SVG_WIDTH} height={SVG_HEIGHT} fill="#f1f5f9" />

          {/* ===== MAIN SCALE (Fixed Part) ===== */}
          <rect
            x={60}
            y={60 * zoom}
            width={160 * SCALE + 40}
            height={50 * zoom}
            rx={3}
            fill="url(#metalGradient)"
            filter="url(#shadow)"
          />

          <rect
            x={80}
            y={75 * zoom}
            width={155 * SCALE}
            height={25 * zoom}
            fill="url(#scaleGradient)"
            stroke="#999"
            strokeWidth={0.5}
          />

          {/* Main scale markings (mm) */}
          {Array.from({ length: 156 }).map((_, i) => {
            const x = 80 + i * SCALE;
            const isCm = i % 10 === 0;
            const is5mm = i % 5 === 0 && !isCm;
            const lineHeight = isCm ? 18 : is5mm ? 12 : 8;

            return (
              <g key={`main-${i}`}>
                <line
                  x1={x}
                  y1={75 * zoom}
                  x2={x}
                  y2={(75 + lineHeight) * zoom}
                  stroke="#1a1a1a"
                  strokeWidth={isCm ? 1.5 : 0.8}
                />
                {isCm && (
                  <text
                    x={x}
                    y={98 * zoom}
                    textAnchor="middle"
                    fontSize={10 * zoom}
                    fontWeight="bold"
                    fill="#1a1a1a"
                    fontFamily="Arial, sans-serif"
                  >
                    {i / 10}
                  </text>
                )}
              </g>
            );
          })}

          {/* Fixed jaw (external measurement) */}
          <path
            d={`
              M 60 ${60 * zoom}
              L 60 ${180 * zoom}
              L 80 ${180 * zoom}
              L 80 ${110 * zoom}
              L 60 ${110 * zoom}
              L 60 ${60 * zoom}
            `}
            fill="url(#steelGradient)"
            stroke="#666"
            strokeWidth={1}
            filter="url(#shadow)"
          />
          <rect x={75} y={110 * zoom} width={5} height={70 * zoom} fill="#888" />

          {/* Fixed internal jaw */}
          <path
            d={`M 60 ${60 * zoom} L 60 ${30 * zoom} L 80 ${30 * zoom} L 80 ${60 * zoom}`}
            fill="url(#steelGradient)"
            stroke="#666"
            strokeWidth={1}
          />

          {/* ===== OBJECT BEING MEASURED ===== */}
          {currentObject && (
            <g>
              {currentObject.type === 'block' && (
                <rect
                  x={80}
                  y={115 * zoom}
                  width={currentObject.width * SCALE - 5}
                  height={60 * zoom}
                  fill="url(#objectGradient)"
                  stroke="#b45309"
                  strokeWidth={2}
                  rx={2}
                  filter="url(#shadow)"
                />
              )}
              {currentObject.type === 'cylinder' && (
                <ellipse
                  cx={80 + (currentObject.width * SCALE - 5) / 2}
                  cy={145 * zoom}
                  rx={(currentObject.width * SCALE - 5) / 2}
                  ry={30 * zoom}
                  fill="url(#objectGradient)"
                  stroke="#b45309"
                  strokeWidth={2}
                  filter="url(#shadow)"
                />
              )}
              {currentObject.type === 'sphere' && (
                <circle
                  cx={80 + (currentObject.width * SCALE - 5) / 2}
                  cy={145 * zoom}
                  r={Math.min((currentObject.width * SCALE - 5) / 2, 30 * zoom)}
                  fill="url(#objectGradient)"
                  stroke="#b45309"
                  strokeWidth={2}
                  filter="url(#shadow)"
                />
              )}
              {/* Object label */}
              <text
                x={80 + (currentObject.width * SCALE) / 2}
                y={200 * zoom}
                textAnchor="middle"
                fontSize={10 * zoom}
                fill="#92400e"
                fontWeight="500"
              >
                {currentObject.name}
              </text>
            </g>
          )}

          {/* ===== VERNIER SCALE (Movable Part) ===== */}
          <g
            transform={`translate(${jawPosition * SCALE}, 0)`}
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
            style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
          >
            {/* Vernier body */}
            <rect
              x={80}
              y={105 * zoom}
              width={60 * SCALE}
              height={40 * zoom}
              rx={2}
              fill="url(#vernierGradient)"
              filter="url(#shadow)"
            />

            {/* Vernier scale strip */}
            <rect
              x={80}
              y={108 * zoom}
              width={49 * 0.98 * SCALE}
              height={18 * zoom}
              fill="#f5f5f5"
              stroke="#777"
              strokeWidth={0.5}
            />

            {/* Vernier scale markings (50 divisions = 49mm) */}
            {Array.from({ length: 51 }).map((_, i) => {
              const x = 80 + i * 0.98 * SCALE;
              const isFive = i % 5 === 0;
              const isZeroOrFifty = i === 0 || i === 50;
              const lineHeight = isZeroOrFifty ? 14 : isFive ? 10 : 6;
              const vernierPos = jawPosition + i * 0.98;
              const isCoinciding = Math.abs(vernierPos - Math.round(vernierPos)) < 0.02;

              return (
                <g key={`vernier-${i}`}>
                  <line
                    x1={x}
                    y1={(108 + 18) * zoom}
                    x2={x}
                    y2={(108 + 18 - lineHeight) * zoom}
                    stroke={isCoinciding && i === vernierCoincidence ? '#dc2626' : '#1a1a1a'}
                    strokeWidth={isCoinciding && i === vernierCoincidence ? 2 : isFive ? 1 : 0.6}
                  />
                  {isFive && (
                    <text
                      x={x}
                      y={(108 + 32) * zoom}
                      textAnchor="middle"
                      fontSize={7 * zoom}
                      fill="#1a1a1a"
                      fontFamily="Arial, sans-serif"
                    >
                      {i}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Movable external jaw */}
            <path
              d={`
                M 80 ${110 * zoom}
                L 80 ${180 * zoom}
                L 60 ${180 * zoom}
                L 60 ${145 * zoom}
                L 75 ${145 * zoom}
                L 75 ${110 * zoom}
                Z
              `}
              fill="url(#steelGradient)"
              stroke="#666"
              strokeWidth={1}
              filter="url(#shadow)"
            />
            <rect x={75} y={110 * zoom} width={5} height={70 * zoom} fill="#888" />

            {/* Movable internal jaw */}
            <path
              d={`
                M 80 ${60 * zoom}
                L 80 ${30 * zoom}
                L 60 ${30 * zoom}
                L 60 ${55 * zoom}
                L 75 ${55 * zoom}
                L 75 ${60 * zoom}
                Z
              `}
              fill="url(#steelGradient)"
              stroke="#666"
              strokeWidth={1}
            />

            {/* Depth rod */}
            <rect x={80 + 55 * SCALE} y={60 * zoom} width={4} height={120 * zoom} fill="#999" rx={1} />

            {/* Thumb wheel */}
            <ellipse cx={80 + 30 * SCALE} cy={125 * zoom} rx={15 * zoom} ry={12 * zoom} fill="#666" stroke="#555" strokeWidth={1} />
            {Array.from({ length: 8 }).map((_, i) => (
              <line
                key={`wheel-${i}`}
                x1={80 + 30 * SCALE + Math.cos((i * Math.PI) / 4) * 12 * zoom}
                y1={125 * zoom + Math.sin((i * Math.PI) / 4) * 9 * zoom}
                x2={80 + 30 * SCALE + Math.cos((i * Math.PI) / 4) * 8 * zoom}
                y2={125 * zoom + Math.sin((i * Math.PI) / 4) * 6 * zoom}
                stroke="#444"
                strokeWidth={1.5}
              />
            ))}

            {/* Lock screw */}
            <circle cx={80 + 45 * SCALE} cy={125 * zoom} r={6 * zoom} fill="#555" stroke="#444" strokeWidth={1} />
            <line
              x1={80 + 45 * SCALE - 4 * zoom}
              y1={125 * zoom}
              x2={80 + 45 * SCALE + 4 * zoom}
              y2={125 * zoom}
              stroke="#333"
              strokeWidth={2}
            />
          </g>

          {/* Reading indicator */}
          <line
            x1={80 + jawPosition * SCALE}
            y1={70 * zoom}
            x2={80 + jawPosition * SCALE}
            y2={105 * zoom}
            stroke="#dc2626"
            strokeWidth={1.5}
            strokeDasharray="4,2"
            opacity={0.7}
          />

          {/* Collision indicator */}
          {currentObject && jawPosition <= currentObject.width + 0.1 && (
            <text
              x={80 + currentObject.width * SCALE / 2}
              y={220 * zoom}
              textAnchor="middle"
              fontSize={11 * zoom}
              fill="#16a34a"
              fontWeight="600"
            >
              ✓ Jaws touching object
            </text>
          )}

          {/* Instructions */}
          <text
            x={SVG_WIDTH / 2}
            y={SVG_HEIGHT - 10}
            textAnchor="middle"
            fontSize={10 * zoom}
            fill="#666"
            fontStyle="italic"
          >
            Drag the vernier scale • Jaws stop at object boundary
          </text>
        </svg>
      </div>

      {/* Compact Reading Display */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Badge variant="outline" className="px-3 py-1.5 text-base font-mono">
          {totalReading.toFixed(2)} mm
        </Badge>
        {zeroError !== 0 && (
          <>
            <span className="text-muted-foreground">-</span>
            <Badge variant="secondary" className="px-3 py-1.5">
              Zero Error: {zeroError > 0 ? '+' : ''}{zeroError.toFixed(2)}
            </Badge>
            <span className="text-muted-foreground">=</span>
            <Badge className="bg-green-600 px-3 py-1.5 text-base font-mono">
              {correctedReading.toFixed(2)} mm
            </Badge>
          </>
        )}
      </div>

      {/* Reading Guide - Collapsible */}
      {showGuide && (
        <Card className="border-blue-200 bg-blue-50/50 dark:bg-blue-950/20">
          <CardContent className="p-4">
            <div className="grid gap-3 sm:grid-cols-4">
              <div className="rounded-lg bg-white p-2 shadow-sm dark:bg-background">
                <p className="text-xs text-muted-foreground">MSR</p>
                <p className="text-lg font-bold text-blue-600">{mainScaleReading} mm</p>
              </div>
              <div className="rounded-lg bg-white p-2 shadow-sm dark:bg-background">
                <p className="text-xs text-muted-foreground">VC (Red line)</p>
                <p className="text-lg font-bold text-red-600">{vernierCoincidence}</p>
              </div>
              <div className="rounded-lg bg-white p-2 shadow-sm dark:bg-background">
                <p className="text-xs text-muted-foreground">LC</p>
                <p className="text-lg font-bold">{leastCount} mm</p>
              </div>
              <div className="rounded-lg bg-white p-2 shadow-sm dark:bg-background">
                <p className="text-xs text-muted-foreground">Total</p>
                <p className="text-lg font-bold text-green-600">{totalReading.toFixed(2)} mm</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              <strong>Formula:</strong> Reading = MSR + (VC × LC) = {mainScaleReading} + ({vernierCoincidence} × {leastCount}) = {totalReading.toFixed(2)} mm
            </p>
          </CardContent>
        </Card>
      )}

      {/* Answer Input - Compact */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3">
            <div className="flex-1 min-w-[150px]">
              <Input
                type="number"
                step="0.02"
                placeholder="Enter reading (mm)"
                value={userReading}
                onChange={(e) => setUserReading(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
              />
            </div>
            <Button onClick={checkAnswer}>Check</Button>
            {currentObject && (
              <Button variant="outline" onClick={() => setShowAnswer(!showAnswer)}>
                {showAnswer ? 'Hide' : 'Show'} Answer
              </Button>
            )}
          </div>
          {feedback && (
            <div
              className={`mt-3 flex items-center gap-2 rounded-lg p-3 ${
                feedback.correct
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                  : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
              }`}
            >
              {feedback.correct ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
              <span className="text-sm">{feedback.message}</span>
            </div>
          )}
          {showAnswer && currentObject && (
            <div className="mt-3 rounded-lg bg-amber-50 p-3 dark:bg-amber-900/30">
              <p className="text-sm">
                <strong>Actual object width:</strong> {currentObject.width.toFixed(2)} mm
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Compact Instructions */}
      <details className="rounded-lg border p-3">
        <summary className="cursor-pointer font-medium">How to Read a Vernier Caliper</summary>
        <ol className="mt-3 list-inside list-decimal space-y-1 text-sm text-muted-foreground">
          <li><strong>MSR:</strong> Read main scale at vernier zero</li>
          <li><strong>VC:</strong> Find which vernier line aligns with main scale (shown in red)</li>
          <li><strong>Calculate:</strong> Reading = MSR + (VC × 0.02 mm)</li>
          <li><strong>Zero Error:</strong> Subtract if positive, add if negative</li>
        </ol>
      </details>
    </div>
  );
}
