'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { RotateCcw, Droplet, Plus, Trash2, Play, Pause, ChevronDown } from 'lucide-react';

interface TitrationReading {
  trial: number;
  initial: number;
  final: number;
  volume: number;
}

type IndicatorType = 'phenolphthalein' | 'methyl-orange';

export function Titration() {
  const [buretteLevel, setBuretteLevel] = useState(0); // 0-50 mL
  const [flaskColor, setFlaskColor] = useState('#FF69B4'); // Pink (base + phenolphthalein)
  const [indicator, setIndicator] = useState<IndicatorType>('phenolphthalein');
  const [isDropping, setIsDropping] = useState(false);
  const [dropRate, setDropRate] = useState(1);
  const [readings, setReadings] = useState<TitrationReading[]>([]);
  const [initialReading, setInitialReading] = useState(0);
  const [endpointReached, setEndpointReached] = useState(false);
  const [showEndpointFlash, setShowEndpointFlash] = useState(false);

  const animationRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  // Endpoint volume (randomized between 20-25 mL for realism)
  const [endpointVolume] = useState(() => 20 + Math.random() * 5);

  // Calculate color based on burette level and indicator
  const calculateColor = useCallback((level: number) => {
    const progress = level / endpointVolume;

    if (indicator === 'phenolphthalein') {
      // Pink to colorless transition near endpoint
      if (progress < 0.9) {
        return '#FF69B4'; // Pink
      } else if (progress < 0.98) {
        // Fading pink
        const fade = (progress - 0.9) / 0.08;
        const r = Math.round(255 - fade * 50);
        const g = Math.round(105 + fade * 100);
        const b = Math.round(180 + fade * 50);
        return `rgb(${r},${g},${b})`;
      } else if (progress >= 1) {
        return '#FFFFFF'; // Colorless at endpoint
      }
      return '#FFB6C1'; // Light pink
    } else {
      // Methyl orange: Yellow to orange to red
      if (progress < 0.8) {
        return '#FFFF00'; // Yellow
      } else if (progress < 0.95) {
        const fade = (progress - 0.8) / 0.15;
        const r = 255;
        const g = Math.round(255 - fade * 100);
        const b = 0;
        return `rgb(${r},${g},${b})`;
      } else if (progress >= 1) {
        return '#FF4500'; // Red-orange at endpoint
      }
      return '#FFA500'; // Orange
    }
  }, [indicator, endpointVolume]);

  // Animation loop for dropping
  useEffect(() => {
    if (!isDropping || endpointReached) {
      cancelAnimationFrame(animationRef.current);
      return;
    }

    const animate = (currentTime: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = currentTime;
      const deltaTime = (currentTime - lastTimeRef.current) / 1000;
      lastTimeRef.current = currentTime;

      setBuretteLevel((prev) => {
        const newLevel = Math.min(50, prev + dropRate * deltaTime * 2);
        const newColor = calculateColor(newLevel);
        setFlaskColor(newColor);

        // Check for endpoint
        if (newLevel >= endpointVolume && !endpointReached) {
          setEndpointReached(true);
          setShowEndpointFlash(true);
          setTimeout(() => setShowEndpointFlash(false), 1000);
          setIsDropping(false);
          return endpointVolume;
        }

        return newLevel;
      });

      if (!endpointReached) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, [isDropping, dropRate, calculateColor, endpointReached, endpointVolume]);

  const handleDrop = () => {
    if (endpointReached) return;

    const newLevel = Math.min(50, buretteLevel + 0.1);
    setBuretteLevel(newLevel);
    setFlaskColor(calculateColor(newLevel));

    if (newLevel >= endpointVolume) {
      setEndpointReached(true);
      setShowEndpointFlash(true);
      setTimeout(() => setShowEndpointFlash(false), 1000);
    }
  };

  const handleReset = () => {
    setBuretteLevel(0);
    setFlaskColor(indicator === 'phenolphthalein' ? '#FF69B4' : '#FFFF00');
    setEndpointReached(false);
    setIsDropping(false);
    setInitialReading(0);
    lastTimeRef.current = 0;
  };

  const recordReading = () => {
    const volume = buretteLevel - initialReading;
    const newReading: TitrationReading = {
      trial: readings.length + 1,
      initial: initialReading,
      final: buretteLevel,
      volume: volume
    };
    setReadings([...readings, newReading]);
    setInitialReading(buretteLevel);
  };

  const clearReadings = () => {
    setReadings([]);
    setInitialReading(0);
  };

  // Calculate concordant average
  const concordantReadings = readings.filter((r, i, arr) => {
    const others = arr.filter((_, j) => j !== i);
    return others.some(o => Math.abs(o.volume - r.volume) <= 0.1);
  });

  const averageVolume = concordantReadings.length >= 2
    ? concordantReadings.reduce((sum, r) => sum + r.volume, 0) / concordantReadings.length
    : null;

  const SVG_WIDTH = 400;
  const SVG_HEIGHT = 500;

  return (
    <div className="w-full space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant={isDropping ? 'destructive' : 'default'}
          size="sm"
          onClick={() => setIsDropping(!isDropping)}
          disabled={endpointReached}
        >
          {isDropping ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
          {isDropping ? 'Stop' : 'Flow'}
        </Button>
        <Button variant="secondary" size="sm" onClick={handleDrop} disabled={endpointReached || isDropping}>
          <Droplet className="mr-2 h-4 w-4" />
          Drop
        </Button>
        <Button variant="outline" size="sm" onClick={recordReading} disabled={buretteLevel === initialReading}>
          <Plus className="mr-2 h-4 w-4" />
          Record
        </Button>
        <Button variant="outline" size="sm" onClick={handleReset}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset
        </Button>
        <select
          value={indicator}
          onChange={(e) => {
            setIndicator(e.target.value as IndicatorType);
            handleReset();
          }}
          className="h-9 rounded-md border bg-background px-3 text-sm"
        >
          <option value="phenolphthalein">Phenolphthalein</option>
          <option value="methyl-orange">Methyl Orange</option>
        </select>
      </div>

      {/* Endpoint notification */}
      {showEndpointFlash && (
        <div className="animate-pulse rounded-lg bg-green-100 p-3 text-center text-green-700 dark:bg-green-900/30 dark:text-green-400">
          <strong>Endpoint Reached!</strong> Color change is permanent.
        </div>
      )}

      {/* Titration Apparatus */}
      <div className="flex flex-col md:flex-row gap-6 items-center justify-center">
        <div className="overflow-hidden rounded-xl border-2 bg-gradient-to-b from-slate-100 to-slate-50 p-4 shadow-inner dark:from-slate-800 dark:to-slate-900">
          <svg
            width={SVG_WIDTH}
            height={SVG_HEIGHT}
            viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
            className="mx-auto"
          >
            <defs>
              <linearGradient id="glassGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e0e7ff" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#c7d2fe" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="acidGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fef3c7" />
                <stop offset="100%" stopColor="#fde68a" />
              </linearGradient>
            </defs>

            {/* Background */}
            <rect x="0" y="0" width={SVG_WIDTH} height={SVG_HEIGHT} fill="#f8fafc" />

            {/* Burette Stand */}
            <rect x="180" y="10" width="40" height="15" fill="#64748b" rx="2" />
            <rect x="195" y="25" width="10" height="180" fill="#475569" />
            <rect x="165" y="50" width="70" height="8" fill="#64748b" rx="2" />

            {/* Burette */}
            <rect
              x="230"
              y="58"
              width="30"
              height={300}
              fill="url(#glassGradient)"
              stroke="#94a3b8"
              strokeWidth="1"
              rx="2"
            />

            {/* Burette scale */}
            {Array.from({ length: 51 }).map((_, i) => {
              const y = 60 + i * 5.8;
              const isTen = i % 10 === 0;
              return (
                <g key={`scale-${i}`}>
                  <line
                    x1={isTen ? 260 : 255}
                    y1={y}
                    x2={260}
                    y2={y}
                    stroke="#1e293b"
                    strokeWidth={isTen ? 1 : 0.5}
                  />
                  {isTen && (
                    <text x={268} y={y + 3} fontSize="8" fill="#1e293b">
                      {i}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Acid in burette */}
            <rect
              x="232"
              y={60 + buretteLevel * 5.8}
              width="26"
              height={300 - buretteLevel * 5.8 - 2}
              fill="url(#acidGradient)"
              rx="1"
            />

            {/* Reading indicator */}
            <line
              x1="225"
              y1={60 + buretteLevel * 5.8}
              x2="290"
              y2={60 + buretteLevel * 5.8}
              stroke="#dc2626"
              strokeWidth="1"
              strokeDasharray="3,2"
            />
            <text
              x="295"
              y={60 + buretteLevel * 5.8 + 4}
              fontSize="10"
              fill="#dc2626"
              fontWeight="bold"
            >
              {buretteLevel.toFixed(2)} mL
            </text>

            {/* Burette tap */}
            <rect x="240" y="358" width="10" height="20" fill="#64748b" rx="2" />
            <circle cx="245" cy="368" r="6" fill={isDropping ? '#22c55e' : '#ef4444'} />

            {/* Burette tip */}
            <rect x="242" y="378" width="6" height="25" fill="#64748b" rx="1" />

            {/* Dropping animation */}
            {isDropping && (
              <circle
                cx="245"
                cy={400 + ((Date.now() / 100) % 30)}
                r="2"
                fill="#fde68a"
              >
                <animate
                  attributeName="cy"
                  values="403;430"
                  dur="0.3s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="1;0"
                  dur="0.3s"
                  repeatCount="indefinite"
                />
              </circle>
            )}

            {/* Conical Flask */}
            <path
              d={`
                M 170 480
                L 170 450
                Q 170 430, 200 420
                L 200 400
                L 290 400
                L 290 420
                Q 320 430, 320 450
                L 320 480
                Q 320 490, 245 490
                Q 170 490, 170 480
                Z
              `}
              fill="url(#glassGradient)"
              stroke="#94a3b8"
              strokeWidth="1"
            />

            {/* Solution in flask */}
            <path
              d={`
                M 175 475
                L 175 455
                Q 175 440, 200 432
                L 200 420
                L 290 420
                L 290 432
                Q 315 440, 315 455
                L 315 475
                Q 315 482, 245 482
                Q 175 482, 175 475
                Z
              `}
              fill={flaskColor}
              opacity="0.9"
            />

            {/* Flask neck */}
            <rect x="195" y="385" width="100" height="15" fill="url(#glassGradient)" stroke="#94a3b8" strokeWidth="0.5" />

            {/* White tile */}
            <rect x="140" y="490" width="210" height="8" fill="#f1f5f9" stroke="#e2e8f0" rx="1" />

            {/* Labels */}
            <text x="245" y="35" textAnchor="middle" fontSize="11" fill="#64748b">
              Burette (HCl)
            </text>
            <text x="245" y={SVG_HEIGHT - 5} textAnchor="middle" fontSize="11" fill="#64748b">
              Flask (NaOH + {indicator === 'phenolphthalein' ? 'Phenolphthalein' : 'Methyl Orange'})
            </text>
          </svg>
        </div>

        {/* Drop rate control */}
        <div className="w-full md:w-48 space-y-4">
          <div className="space-y-2">
            <Label>Drop Rate</Label>
            <Slider
              value={[dropRate]}
              onValueChange={([value]) => setDropRate(value)}
              min={0.5}
              max={5}
              step={0.5}
              disabled={isDropping}
            />
            <p className="text-xs text-muted-foreground text-center">{dropRate.toFixed(1)} mL/s</p>
          </div>

          <div className="space-y-1">
            <Badge variant="outline" className="w-full justify-center py-2">
              Burette: {buretteLevel.toFixed(2)} mL
            </Badge>
            <Badge variant={endpointReached ? 'default' : 'secondary'} className="w-full justify-center py-2">
              {endpointReached ? 'Endpoint Reached' : 'Titrating...'}
            </Badge>
          </div>
        </div>
      </div>

      {/* Data Table */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Titration Readings</h3>
            {readings.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearReadings}>
                <Trash2 className="h-4 w-4 mr-2" />
                Clear
              </Button>
            )}
          </div>

          {readings.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">
              Add acid until endpoint, then click "Record" to save the reading
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="px-3 py-2 text-left">Trial</th>
                    <th className="px-3 py-2 text-left">Initial (mL)</th>
                    <th className="px-3 py-2 text-left">Final (mL)</th>
                    <th className="px-3 py-2 text-left">Volume (mL)</th>
                    <th className="px-3 py-2 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {readings.map((reading, idx) => {
                    const isConcordant = concordantReadings.includes(reading);
                    return (
                      <tr key={idx} className="border-b">
                        <td className="px-3 py-2">{reading.trial}</td>
                        <td className="px-3 py-2">{reading.initial.toFixed(2)}</td>
                        <td className="px-3 py-2">{reading.final.toFixed(2)}</td>
                        <td className="px-3 py-2 font-mono">{reading.volume.toFixed(2)}</td>
                        <td className="px-3 py-2">
                          {isConcordant ? (
                            <Badge className="bg-green-600 text-xs">Concordant</Badge>
                          ) : (
                            <Badge variant="secondary" className="text-xs">-</Badge>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {averageVolume && (
            <div className="mt-4 rounded-lg bg-green-50 p-3 dark:bg-green-950/30">
              <p className="text-sm">
                <strong>Average Titre Value:</strong>{' '}
                <span className="text-green-700 dark:text-green-400 font-mono text-lg">
                  {averageVolume.toFixed(2)} mL
                </span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Based on {concordantReadings.length} concordant readings (within 0.1 mL)
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Instructions */}
      <details className="rounded-lg border p-3">
        <summary className="cursor-pointer font-medium">How to Perform Titration</summary>
        <ol className="mt-3 list-inside list-decimal space-y-1 text-sm text-muted-foreground">
          <li>Note the initial burette reading</li>
          <li>Click "Flow" or "Drop" to add acid slowly</li>
          <li>Watch the color change in the flask</li>
          <li>Stop when color change is permanent (endpoint)</li>
          <li>Record the final reading</li>
          <li>Reset and repeat for concordant results</li>
          <li>At least 3 readings within 0.1 mL are needed</li>
        </ol>
      </details>
    </div>
  );
}
