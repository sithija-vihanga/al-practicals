'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Play, Pause, RotateCcw, Plus, Trash2 } from 'lucide-react';

interface SimplePendulumProps {
  graphConfig?: {
    xAxis: { label: string; unit: string };
    yAxis: { label: string; unit: string };
  };
}

interface DataPoint {
  length: number;
  time20: number;
  period: number;
  periodSquared: number;
}

export function SimplePendulum({ graphConfig }: SimplePendulumProps) {
  const [length, setLength] = useState(60); // cm
  const [isRunning, setIsRunning] = useState(false);
  const [angle, setAngle] = useState(0);
  const [oscillationCount, setOscillationCount] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [data, setData] = useState<DataPoint[]>([]);
  const [isTiming, setIsTiming] = useState(false);
  const [timingStart, setTimingStart] = useState(0);

  const animationRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const angularVelocityRef = useRef<number>(0);

  // Physics constants
  const g = 9.8; // m/s²
  const lengthM = length / 100; // Convert cm to m
  const omega = Math.sqrt(g / lengthM); // Angular frequency
  const period = 2 * Math.PI / omega; // Period in seconds

  // Animation loop
  useEffect(() => {
    if (!isRunning) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      return;
    }

    const maxAngle = 10 * (Math.PI / 180); // 10 degrees in radians
    let startTime = performance.now();
    lastTimeRef.current = startTime;

    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTimeRef.current) / 1000;
      lastTimeRef.current = currentTime;

      const elapsed = (currentTime - startTime) / 1000;

      // Simple harmonic motion: θ = θ₀ * cos(ωt)
      const newAngle = maxAngle * Math.cos(omega * elapsed);
      setAngle(newAngle);

      // Count oscillations (when crossing center from left to right)
      const prevAngle = maxAngle * Math.cos(omega * (elapsed - deltaTime));
      if (prevAngle < 0 && newAngle >= 0) {
        setOscillationCount((prev) => prev + 1);
      }

      // Update elapsed time if timing
      if (isTiming) {
        setElapsedTime((currentTime - timingStart) / 1000);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRunning, omega, isTiming, timingStart]);

  const handleStart = useCallback(() => {
    setIsRunning(true);
    setAngle(10 * (Math.PI / 180)); // Start at 10 degrees
  }, []);

  const handleStop = useCallback(() => {
    setIsRunning(false);
  }, []);

  const handleReset = useCallback(() => {
    setIsRunning(false);
    setAngle(0);
    setOscillationCount(0);
    setElapsedTime(0);
    setIsTiming(false);
  }, []);

  const startTiming = useCallback(() => {
    setIsTiming(true);
    setTimingStart(performance.now());
    setOscillationCount(0);
    setElapsedTime(0);
    if (!isRunning) {
      handleStart();
    }
  }, [isRunning, handleStart]);

  const stopTiming = useCallback(() => {
    setIsTiming(false);
    // Record data point when we have 20 oscillations
    if (oscillationCount >= 20) {
      const time20 = elapsedTime;
      const periodValue = time20 / 20;
      setData((prev) => [
        ...prev,
        {
          length: length / 100, // Convert to meters
          time20: parseFloat(time20.toFixed(2)),
          period: parseFloat(periodValue.toFixed(3)),
          periodSquared: parseFloat((periodValue * periodValue).toFixed(4)),
        },
      ]);
    }
  }, [oscillationCount, elapsedTime, length]);

  const removeDataPoint = useCallback((index: number) => {
    setData((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearData = useCallback(() => {
    setData([]);
  }, []);

  // Calculate g from data if we have enough points
  const calculatedG = data.length >= 2 ? (() => {
    const n = data.length;
    const sumL = data.reduce((s, d) => s + d.length, 0);
    const sumT2 = data.reduce((s, d) => s + d.periodSquared, 0);
    const sumLT2 = data.reduce((s, d) => s + d.length * d.periodSquared, 0);
    const sumL2 = data.reduce((s, d) => s + d.length * d.length, 0);

    const slope = (n * sumLT2 - sumL * sumT2) / (n * sumL2 - sumL * sumL);
    return (4 * Math.PI * Math.PI) / slope;
  })() : null;

  // SVG dimensions
  const SVG_WIDTH = 400;
  const SVG_HEIGHT = 400;
  const PIVOT_X = SVG_WIDTH / 2;
  const PIVOT_Y = 50;
  const SCALE = 3; // pixels per cm

  const bobX = PIVOT_X + (length * SCALE) * Math.sin(angle);
  const bobY = PIVOT_Y + (length * SCALE) * Math.cos(angle);

  return (
    <div className="w-full space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Simulation Panel */}
        <div className="space-y-4">
          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {!isRunning ? (
              <Button onClick={handleStart} className="bg-green-600 hover:bg-green-700">
                <Play className="mr-2 h-4 w-4" />
                Start
              </Button>
            ) : (
              <Button onClick={handleStop} variant="destructive">
                <Pause className="mr-2 h-4 w-4" />
                Stop
              </Button>
            )}
            <Button variant="outline" onClick={handleReset}>
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset
            </Button>
            {!isTiming ? (
              <Button onClick={startTiming} className="bg-blue-600 hover:bg-blue-700">
                Start Timing
              </Button>
            ) : (
              <Button onClick={stopTiming} variant="secondary">
                Stop Timing ({oscillationCount}/20)
              </Button>
            )}
          </div>

          {/* Pendulum SVG */}
          <div className="rounded-lg border bg-gradient-to-b from-sky-100 to-sky-50 p-4">
            <svg width={SVG_WIDTH} height={SVG_HEIGHT} className="mx-auto">
              {/* Stand */}
              <rect x={PIVOT_X - 60} y={10} width={120} height={15} fill="#64748b" rx={3} />
              <rect x={PIVOT_X - 5} y={25} width={10} height={30} fill="#475569" />

              {/* Pivot point */}
              <circle cx={PIVOT_X} cy={PIVOT_Y} r={5} fill="#1e293b" />

              {/* String */}
              <line
                x1={PIVOT_X}
                y1={PIVOT_Y}
                x2={bobX}
                y2={bobY}
                stroke="#1e293b"
                strokeWidth={2}
              />

              {/* Bob */}
              <circle
                cx={bobX}
                cy={bobY}
                r={20}
                fill="#3b82f6"
                stroke="#1e40af"
                strokeWidth={2}
              />
              <circle cx={bobX - 5} cy={bobY - 5} r={5} fill="#60a5fa" opacity={0.5} />

              {/* Length indicator */}
              <line
                x1={PIVOT_X + 50}
                y1={PIVOT_Y}
                x2={PIVOT_X + 50}
                y2={PIVOT_Y + length * SCALE}
                stroke="#dc2626"
                strokeWidth={1}
                strokeDasharray="4"
              />
              <text
                x={PIVOT_X + 55}
                y={PIVOT_Y + (length * SCALE) / 2}
                fontSize={12}
                fill="#dc2626"
              >
                L = {length} cm
              </text>

              {/* Ground reference */}
              <line
                x1={50}
                y1={SVG_HEIGHT - 20}
                x2={SVG_WIDTH - 50}
                y2={SVG_HEIGHT - 20}
                stroke="#94a3b8"
                strokeWidth={2}
              />
            </svg>
          </div>

          {/* Length Slider */}
          <div className="space-y-2">
            <Label>Pendulum Length: {length} cm ({(length/100).toFixed(2)} m)</Label>
            <Slider
              value={[length]}
              onValueChange={([value]) => {
                if (!isRunning) setLength(value);
              }}
              min={40}
              max={120}
              step={5}
              disabled={isRunning}
              className="w-full"
            />
          </div>

          {/* Timer Display */}
          <Card className={isTiming ? 'bg-green-50 dark:bg-green-950/30' : ''}>
            <CardContent className="p-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-sm text-muted-foreground">Time</p>
                  <p className="text-2xl font-bold font-mono">{elapsedTime.toFixed(2)}s</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Oscillations</p>
                  <p className="text-2xl font-bold font-mono">{oscillationCount}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Theoretical T</p>
                  <p className="text-2xl font-bold font-mono">{period.toFixed(3)}s</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Data Collection Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Data Collection</CardTitle>
                {data.length > 0 && (
                  <Button variant="outline" size="sm" onClick={clearData}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    Clear All
                  </Button>
                )}
              </div>
              <CardDescription>
                Time 20 oscillations for each length
              </CardDescription>
            </CardHeader>
            <CardContent>
              {data.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No data yet. Start the pendulum and time 20 oscillations.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="px-2 py-1 text-left">L (m)</th>
                        <th className="px-2 py-1 text-left">t₂₀ (s)</th>
                        <th className="px-2 py-1 text-left">T (s)</th>
                        <th className="px-2 py-1 text-left">T² (s²)</th>
                        <th className="px-2 py-1"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((point, idx) => (
                        <tr key={idx} className="border-b">
                          <td className="px-2 py-1">{point.length.toFixed(2)}</td>
                          <td className="px-2 py-1">{point.time20.toFixed(2)}</td>
                          <td className="px-2 py-1">{point.period.toFixed(3)}</td>
                          <td className="px-2 py-1">{point.periodSquared.toFixed(4)}</td>
                          <td className="px-2 py-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeDataPoint(idx)}
                              className="h-6 w-6 p-0 text-red-500"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results */}
          {calculatedG && (
            <Card className="bg-green-50 dark:bg-green-950/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Calculated Result</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">From slope of T² vs L:</span>
                    <Badge className="bg-green-600">g = {calculatedG.toFixed(2)} m/s²</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Standard value:</span>
                    <span>9.8 m/s²</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Error:</span>
                    <span className={Math.abs(calculatedG - 9.8) < 0.5 ? 'text-green-600' : 'text-yellow-600'}>
                      {(((calculatedG - 9.8) / 9.8) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Instructions */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">How to Use</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <ol className="list-inside list-decimal space-y-1">
                <li>Set the pendulum length (start with 60 cm)</li>
                <li>Click "Start" to begin oscillation</li>
                <li>Click "Start Timing" to begin counting</li>
                <li>Wait for 20 complete oscillations</li>
                <li>Click "Stop Timing" to record the data</li>
                <li>Change the length and repeat (5+ readings)</li>
                <li>Plot T² vs L to find g</li>
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
