'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { RotateCcw, Check, X, Eye, EyeOff, Target, Shuffle, RotateCw, ChevronUp, ChevronDown } from 'lucide-react';

interface ObjectToMeasure {
  diameter: number;
  type: 'wire' | 'rod' | 'sheet' | 'ball';
  name: string;
}

const SAMPLE_OBJECTS: ObjectToMeasure[] = [
  { diameter: 0.56, type: 'wire', name: 'Copper Wire (SWG 24)' },
  { diameter: 1.22, type: 'wire', name: 'Steel Wire' },
  { diameter: 2.45, type: 'rod', name: 'Metal Pin' },
  { diameter: 0.82, type: 'wire', name: 'Nichrome Wire' },
  { diameter: 3.18, type: 'ball', name: 'Ball Bearing' },
  { diameter: 0.35, type: 'sheet', name: 'Aluminum Foil' },
  { diameter: 1.95, type: 'rod', name: 'Pencil Lead' },
  { diameter: 4.76, type: 'ball', name: 'Steel Ball' },
  { diameter: 0.91, type: 'wire', name: 'Fuse Wire' },
  { diameter: 2.87, type: 'rod', name: 'Glass Rod' },
];

export function MicrometerRealistic() {
  const [thimbleRotation, setThimbleRotation] = useState(0);
  const [zeroError, setZeroError] = useState(0);
  const [showGuide, setShowGuide] = useState(false);
  const [userReading, setUserReading] = useState('');
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [lastMouseY, setLastMouseY] = useState(0);
  const [currentObject, setCurrentObject] = useState<ObjectToMeasure | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  // Calculate readings
  const pitch = 0.5;
  const divisions = 50;
  const leastCount = pitch / divisions; // 0.01mm

  const totalLinearMovement = (thimbleRotation / 360) * pitch; // mm
  const sleeveReading = Math.floor(totalLinearMovement / 0.5) * 0.5;
  const thimbleDivision = Math.round(((totalLinearMovement % 0.5) / leastCount)) % 50;
  const totalReading = Math.max(0, sleeveReading + thimbleDivision * leastCount);
  const correctedReading = Math.max(0, totalReading - zeroError);

  // Convert object diameter to rotation
  const objectRotation = currentObject ? (currentObject.diameter / pitch) * 360 : 0;

  // Handle rotation with collision detection
  const handleMouseDown = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    setLastMouseY(clientY);
    e.preventDefault();
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent | TouchEvent) => {
    if (!isDragging) return;

    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const deltaY = lastMouseY - clientY;
    setLastMouseY(clientY);

    const rotationChange = deltaY * 2;
    setThimbleRotation(prev => {
      let newRotation = prev + rotationChange;
      // Clamp to valid range (0 to 25mm = 0 to 18000 degrees)
      newRotation = Math.max(0, Math.min(360 * 50, newRotation));

      // COLLISION DETECTION: Stop at object boundary
      if (currentObject) {
        // Cannot close beyond object diameter
        const minRotation = objectRotation;
        newRotation = Math.max(minRotation, newRotation);
      }

      return newRotation;
    });
  }, [isDragging, lastMouseY, currentObject, objectRotation]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('touchmove', handleMouseMove);
      return () => {
        window.removeEventListener('mouseup', handleMouseUp);
        window.removeEventListener('touchend', handleMouseUp);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('touchmove', handleMouseMove);
      };
    }
  }, [isDragging, handleMouseUp, handleMouseMove]);

  const handleReset = useCallback(() => {
    setThimbleRotation(0);
    setZeroError(0);
    setCurrentObject(null);
    setUserReading('');
    setFeedback(null);
    setShowAnswer(false);
  }, []);

  const generateRandomZeroError = useCallback(() => {
    const errors = [-0.03, -0.02, -0.01, 0, 0.01, 0.02, 0.03];
    setZeroError(errors[Math.floor(Math.random() * errors.length)]);
    setThimbleRotation(0);
    setCurrentObject(null);
    setFeedback(null);
  }, []);

  const setRandomObject = useCallback(() => {
    const obj = SAMPLE_OBJECTS[Math.floor(Math.random() * SAMPLE_OBJECTS.length)];
    setCurrentObject(obj);
    // Open wider than object
    const openRotation = (obj.diameter + 3) / pitch * 360;
    setThimbleRotation(openRotation);
    setUserReading('');
    setFeedback(null);
    setShowAnswer(false);
  }, []);

  const closeToObject = useCallback(() => {
    if (currentObject) {
      setThimbleRotation(objectRotation);
    }
  }, [currentObject, objectRotation]);

  const rotateThimble = useCallback((direction: 'cw' | 'ccw') => {
    const step = 7.2; // One division = 7.2 degrees
    setThimbleRotation(prev => {
      let newRotation = direction === 'cw' ? prev + step : prev - step;
      newRotation = Math.max(0, Math.min(360 * 50, newRotation));

      if (currentObject) {
        newRotation = Math.max(objectRotation, newRotation);
      }

      return newRotation;
    });
  }, [currentObject, objectRotation]);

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
        message: `Try again! PSR = ${sleeveReading.toFixed(2)} mm, HSR = ${thimbleDivision}`
      });
    }
  }, [userReading, correctedReading, sleeveReading, thimbleDivision]);

  const SVG_WIDTH = 650;
  const SVG_HEIGHT = 300;
  const visualRotation = thimbleRotation % 360;

  return (
    <div className="w-full space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="default" size="sm" onClick={setRandomObject}>
          <Shuffle className="mr-2 h-4 w-4" />
          New Object
        </Button>
        {currentObject && (
          <Button variant="secondary" size="sm" onClick={closeToObject}>
            Close Spindle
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
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => rotateThimble('ccw')}>
            <ChevronDown className="h-4 w-4" />
          </Button>
          <span className="px-2 text-xs">Fine</span>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => rotateThimble('cw')}>
            <ChevronUp className="h-4 w-4" />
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
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-200 text-lg dark:bg-amber-800">
            {currentObject.type === 'wire' && '〰'}
            {currentObject.type === 'rod' && '|'}
            {currentObject.type === 'sheet' && '▭'}
            {currentObject.type === 'ball' && '●'}
          </div>
          <div>
            <p className="font-medium">{currentObject.name}</p>
            <p className="text-sm text-muted-foreground">
              Measure the diameter/thickness
            </p>
          </div>
        </div>
      )}

      {/* Micrometer SVG */}
      <div className="overflow-x-auto rounded-xl border-2 bg-gradient-to-b from-slate-100 to-slate-50 p-4 shadow-inner dark:from-slate-800 dark:to-slate-900">
        <svg
          ref={svgRef}
          width={SVG_WIDTH}
          height={SVG_HEIGHT}
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          className="mx-auto select-none"
        >
          <defs>
            <linearGradient id="frameGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4a5568" />
              <stop offset="50%" stopColor="#2d3748" />
              <stop offset="100%" stopColor="#1a202c" />
            </linearGradient>
            <linearGradient id="steelBody" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="30%" stopColor="#cbd5e0" />
              <stop offset="70%" stopColor="#a0aec0" />
              <stop offset="100%" stopColor="#718096" />
            </linearGradient>
            <linearGradient id="sleeveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f7fafc" />
              <stop offset="50%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#cbd5e0" />
            </linearGradient>
            <linearGradient id="thimbleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#718096" />
              <stop offset="20%" stopColor="#a0aec0" />
              <stop offset="50%" stopColor="#e2e8f0" />
              <stop offset="80%" stopColor="#a0aec0" />
              <stop offset="100%" stopColor="#718096" />
            </linearGradient>
            <linearGradient id="ratchetGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4a5568" />
              <stop offset="30%" stopColor="#718096" />
              <stop offset="70%" stopColor="#718096" />
              <stop offset="100%" stopColor="#4a5568" />
            </linearGradient>
            <linearGradient id="objectGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
            <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="3" dy="4" stdDeviation="4" floodOpacity="0.3" />
            </filter>
          </defs>

          <rect x="0" y="0" width={SVG_WIDTH} height={SVG_HEIGHT} fill="#f8fafc" />

          {/* C-Frame */}
          <path
            d={`
              M 50 150
              C 50 70, 80 40, 140 40
              L 180 40 L 180 55 L 150 55
              C 95 55, 70 85, 70 150
              C 70 215, 95 245, 150 245
              L 180 245 L 180 260 L 140 260
              C 80 260, 50 230, 50 150 Z
            `}
            fill="url(#frameGradient)"
            filter="url(#dropShadow)"
          />

          {/* Anvil */}
          <rect x={165} y={135} width={45} height={30} fill="url(#steelBody)" />
          <rect x={205} y={140} width={12} height={20} fill="#a0aec0" rx={2} />

          {/* Object being measured */}
          {currentObject && (
            <g>
              {currentObject.type === 'wire' || currentObject.type === 'rod' ? (
                <ellipse
                  cx={222}
                  cy={150}
                  rx={Math.max(currentObject.diameter * 8, 3)}
                  ry={Math.min(currentObject.diameter * 15, 25)}
                  fill="url(#objectGradient)"
                  stroke="#b45309"
                  strokeWidth={1.5}
                  filter="url(#dropShadow)"
                />
              ) : currentObject.type === 'ball' ? (
                <circle
                  cx={222}
                  cy={150}
                  r={Math.min(currentObject.diameter * 8, 20)}
                  fill="url(#objectGradient)"
                  stroke="#b45309"
                  strokeWidth={1.5}
                  filter="url(#dropShadow)"
                />
              ) : (
                <rect
                  x={215}
                  y={145 - currentObject.diameter * 5}
                  width={15}
                  height={currentObject.diameter * 10}
                  fill="url(#objectGradient)"
                  stroke="#b45309"
                  strokeWidth={1.5}
                  rx={1}
                />
              )}
            </g>
          )}

          {/* Sleeve */}
          <rect
            x={270}
            y={125}
            width={140}
            height={50}
            fill="url(#sleeveGradient)"
            stroke="#a0aec0"
            strokeWidth={1}
            rx={3}
          />

          {/* Reference line */}
          <line x1={280} y1={150} x2={400} y2={150} stroke="#1a202c" strokeWidth={1.5} />

          {/* Sleeve scale markings */}
          {Array.from({ length: 26 }).map((_, i) => {
            const x = 285 + i * 4.5;
            const isWhole = i % 2 === 0;
            const value = i * 0.5;
            const isVisible = value <= totalLinearMovement + 0.5;

            return (
              <g key={`sleeve-${i}`} opacity={isVisible ? 1 : 0.3}>
                <line
                  x1={x}
                  y1={150}
                  x2={x}
                  y2={isWhole ? 137 : 143}
                  stroke="#1a202c"
                  strokeWidth={isWhole ? 1.5 : 1}
                />
                {!isWhole && (
                  <line x1={x} y1={150} x2={x} y2={157} stroke="#1a202c" strokeWidth={1} />
                )}
                {isWhole && i <= 24 && (
                  <text x={x} y={133} textAnchor="middle" fontSize={9} fontWeight="bold" fill="#1a202c">
                    {i / 2}
                  </text>
                )}
              </g>
            );
          })}

          {/* Thimble */}
          <g
            transform={`translate(${285 + totalLinearMovement * 9}, 0)`}
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
            style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
          >
            <ellipse cx={115} cy={150} rx={45} ry={50} fill="url(#thimbleGradient)" filter="url(#dropShadow)" />
            <rect x={70} y={100} width={45} height={100} fill="url(#thimbleGradient)" />
            <ellipse cx={70} cy={150} rx={7} ry={50} fill="#a0aec0" />

            {/* Thimble scale */}
            {Array.from({ length: 50 }).map((_, i) => {
              const angle = (i * 7.2 - visualRotation + 360) % 360;
              if (angle > 100 && angle < 260) return null;

              const radians = ((angle - 90) * Math.PI) / 180;
              const radius = 47;
              const innerRadius = i % 5 === 0 ? 37 : 42;
              const x1 = 70 + Math.cos(radians) * radius;
              const y1 = 150 + Math.sin(radians) * radius;
              const x2 = 70 + Math.cos(radians) * innerRadius;
              const y2 = 150 + Math.sin(radians) * innerRadius;
              const isReference = angle < 5 || angle > 355;
              const isFive = i % 5 === 0;

              return (
                <g key={`thimble-${i}`}>
                  <line
                    x1={x1} y1={y1} x2={x2} y2={y2}
                    stroke={isReference ? '#dc2626' : '#1a202c'}
                    strokeWidth={isReference ? 2 : isFive ? 1.5 : 0.8}
                  />
                  {isFive && (
                    <text
                      x={70 + Math.cos(radians) * 29}
                      y={150 + Math.sin(radians) * 29 + 3}
                      textAnchor="middle"
                      fontSize={7}
                      fontWeight={isReference ? 'bold' : 'normal'}
                      fill={isReference ? '#dc2626' : '#1a202c'}
                    >
                      {i}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Reference line on thimble edge */}
            <line x1={65} y1={100} x2={65} y2={200} stroke="#dc2626" strokeWidth={2} />

            {/* Ratchet */}
            <ellipse cx={160} cy={150} rx={22} ry={38} fill="url(#ratchetGradient)" />
            {Array.from({ length: 10 }).map((_, i) => (
              <line
                key={`ratchet-${i}`}
                x1={160 + Math.cos((i * 36 * Math.PI) / 180) * 19}
                y1={150 + Math.sin((i * 36 * Math.PI) / 180) * 34}
                x2={160 + Math.cos((i * 36 * Math.PI) / 180) * 15}
                y2={150 + Math.sin((i * 36 * Math.PI) / 180) * 28}
                stroke="#2d3748"
                strokeWidth={2}
              />
            ))}
          </g>

          {/* Spindle */}
          <rect
            x={217}
            y={142}
            width={68 + totalLinearMovement * 9}
            height={16}
            fill="url(#steelBody)"
            rx={2}
          />

          {/* Collision indicator */}
          {currentObject && Math.abs(totalLinearMovement - currentObject.diameter) < 0.02 && (
            <text x={170} y={270} textAnchor="middle" fontSize={11} fill="#16a34a" fontWeight="600">
              ✓ Spindle touching object
            </text>
          )}

          <text x={SVG_WIDTH / 2} y={SVG_HEIGHT - 10} textAnchor="middle" fontSize={10} fill="#666" fontStyle="italic">
            Drag thimble up/down to rotate • Spindle stops at object
          </text>
        </svg>
      </div>

      {/* Reading Display */}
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

      {/* Reading Guide */}
      {showGuide && (
        <Card className="border-blue-200 bg-blue-50/50 dark:bg-blue-950/20">
          <CardContent className="p-4">
            <div className="grid gap-3 sm:grid-cols-4">
              <div className="rounded-lg bg-white p-2 shadow-sm dark:bg-background">
                <p className="text-xs text-muted-foreground">PSR (Sleeve)</p>
                <p className="text-lg font-bold text-blue-600">{sleeveReading.toFixed(2)} mm</p>
              </div>
              <div className="rounded-lg bg-white p-2 shadow-sm dark:bg-background">
                <p className="text-xs text-muted-foreground">HSR (Thimble)</p>
                <p className="text-lg font-bold text-red-600">{thimbleDivision}</p>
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
              <strong>Formula:</strong> Reading = PSR + (HSR × LC) = {sleeveReading.toFixed(2)} + ({thimbleDivision} × {leastCount}) = {totalReading.toFixed(2)} mm
            </p>
          </CardContent>
        </Card>
      )}

      {/* Answer Input */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3">
            <div className="flex-1 min-w-[150px]">
              <Input
                type="number"
                step="0.01"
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
                <strong>Actual diameter:</strong> {currentObject.diameter.toFixed(2)} mm
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Instructions */}
      <details className="rounded-lg border p-3">
        <summary className="cursor-pointer font-medium">How to Read a Micrometer</summary>
        <ol className="mt-3 list-inside list-decimal space-y-1 text-sm text-muted-foreground">
          <li><strong>PSR:</strong> Read last visible 0.5mm line on sleeve</li>
          <li><strong>HSR:</strong> Read thimble division at reference line (red)</li>
          <li><strong>Calculate:</strong> Reading = PSR + (HSR × 0.01 mm)</li>
          <li><strong>Zero Error:</strong> Check with jaws closed, correct accordingly</li>
        </ol>
      </details>
    </div>
  );
}
