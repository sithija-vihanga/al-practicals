'use client';

import { useState, useCallback, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { RotateCcw, Plus, Trash2, Check, X, Lightbulb } from 'lucide-react';

interface DataPoint {
  u: number;
  v: number;
  uv: number;
  invU: number;
  invV: number;
}

export function ConvexLens() {
  const [focalLength, setFocalLength] = useState(10); // cm
  const [objectDistance, setObjectDistance] = useState(25); // cm (u)
  const [data, setData] = useState<DataPoint[]>([]);
  const [showFormula, setShowFormula] = useState(false);

  // Calculate image distance using lens formula: 1/f = 1/v - 1/u
  // Note: u is negative (object on left), v is positive (real image on right)
  const imageDistance = useMemo(() => {
    // 1/v = 1/f + 1/u (with sign convention: u negative for real object)
    // For our purposes, using magnitudes: 1/v = 1/f - 1/u when u > f
    if (objectDistance <= focalLength) {
      // Virtual image case
      return -1 * (focalLength * objectDistance) / (focalLength - objectDistance);
    }
    return (focalLength * objectDistance) / (objectDistance - focalLength);
  }, [focalLength, objectDistance]);

  const magnification = useMemo(() => {
    return -imageDistance / objectDistance;
  }, [imageDistance, objectDistance]);

  const isRealImage = objectDistance > focalLength;
  const imageNature = isRealImage ? 'Real, Inverted' : 'Virtual, Erect';

  const addDataPoint = useCallback(() => {
    if (objectDistance <= focalLength) return; // Only add real image points

    const newPoint: DataPoint = {
      u: objectDistance,
      v: imageDistance,
      uv: objectDistance * imageDistance,
      invU: 1 / objectDistance,
      invV: 1 / imageDistance,
    };

    // Check if this u value already exists
    if (data.some(d => Math.abs(d.u - objectDistance) < 0.1)) return;

    setData(prev => [...prev, newPoint].sort((a, b) => a.u - b.u));
  }, [objectDistance, imageDistance, focalLength, data]);

  const removeDataPoint = (index: number) => {
    setData(prev => prev.filter((_, i) => i !== index));
  };

  const clearData = () => {
    setData([]);
  };

  // Calculate focal length from data using 1/v + 1/u = 1/f relationship
  const calculatedF = useMemo(() => {
    if (data.length < 2) return null;

    // Average of 1/u + 1/v = 1/f
    const invFValues = data.map(d => 1 / d.u + 1 / d.v);
    const avgInvF = invFValues.reduce((a, b) => a + b, 0) / invFValues.length;
    return 1 / avgInvF;
  }, [data]);

  // SVG dimensions and scaling
  const SVG_WIDTH = 700;
  const SVG_HEIGHT = 350;
  const CENTER_X = SVG_WIDTH / 2;
  const CENTER_Y = SVG_HEIGHT / 2;
  const SCALE = 8; // pixels per cm

  // Object and image positions
  const objectX = CENTER_X - objectDistance * SCALE;
  const imageX = CENTER_X + imageDistance * SCALE;
  const objectHeight = 40;
  const imageHeight = Math.abs(magnification) * objectHeight;

  return (
    <div className="w-full space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="default" size="sm" onClick={addDataPoint} disabled={objectDistance <= focalLength}>
          <Plus className="mr-2 h-4 w-4" />
          Record Reading
        </Button>
        <Button variant="outline" size="sm" onClick={clearData} disabled={data.length === 0}>
          <Trash2 className="mr-2 h-4 w-4" />
          Clear Data
        </Button>
        <Button
          variant={showFormula ? 'secondary' : 'ghost'}
          size="sm"
          onClick={() => setShowFormula(!showFormula)}
        >
          <Lightbulb className="h-4 w-4" />
        </Button>
      </div>

      {/* Lens Diagram */}
      <div className="overflow-x-auto rounded-xl border-2 bg-gradient-to-b from-amber-50 to-orange-50 p-4 shadow-inner dark:from-slate-800 dark:to-slate-900">
        <svg
          width={SVG_WIDTH}
          height={SVG_HEIGHT}
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          className="mx-auto"
        >
          <defs>
            <linearGradient id="lensGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.3" />
            </linearGradient>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#dc2626" />
            </marker>
          </defs>

          {/* Background */}
          <rect x="0" y="0" width={SVG_WIDTH} height={SVG_HEIGHT} fill="#fffbeb" />

          {/* Principal Axis */}
          <line
            x1="20"
            y1={CENTER_Y}
            x2={SVG_WIDTH - 20}
            y2={CENTER_Y}
            stroke="#64748b"
            strokeWidth="1.5"
            strokeDasharray="5,5"
          />

          {/* Lens */}
          <ellipse
            cx={CENTER_X}
            cy={CENTER_Y}
            rx={8}
            ry={120}
            fill="url(#lensGradient)"
            stroke="#3b82f6"
            strokeWidth="2"
          />

          {/* Focal points */}
          <circle cx={CENTER_X - focalLength * SCALE} cy={CENTER_Y} r={5} fill="#dc2626" />
          <text x={CENTER_X - focalLength * SCALE} y={CENTER_Y + 20} textAnchor="middle" fontSize="12" fill="#dc2626">
            F
          </text>
          <circle cx={CENTER_X + focalLength * SCALE} cy={CENTER_Y} r={5} fill="#dc2626" />
          <text x={CENTER_X + focalLength * SCALE} y={CENTER_Y + 20} textAnchor="middle" fontSize="12" fill="#dc2626">
            F'
          </text>

          {/* 2F points */}
          <circle cx={CENTER_X - 2 * focalLength * SCALE} cy={CENTER_Y} r={4} fill="#7c3aed" />
          <text x={CENTER_X - 2 * focalLength * SCALE} y={CENTER_Y + 20} textAnchor="middle" fontSize="11" fill="#7c3aed">
            2F
          </text>
          <circle cx={CENTER_X + 2 * focalLength * SCALE} cy={CENTER_Y} r={4} fill="#7c3aed" />
          <text x={CENTER_X + 2 * focalLength * SCALE} y={CENTER_Y + 20} textAnchor="middle" fontSize="11" fill="#7c3aed">
            2F'
          </text>

          {/* Optical center */}
          <circle cx={CENTER_X} cy={CENTER_Y} r={4} fill="#1e293b" />
          <text x={CENTER_X} y={CENTER_Y + 20} textAnchor="middle" fontSize="12" fill="#1e293b">
            O
          </text>

          {/* Object (arrow pointing up) */}
          <line
            x1={objectX}
            y1={CENTER_Y}
            x2={objectX}
            y2={CENTER_Y - objectHeight}
            stroke="#16a34a"
            strokeWidth="3"
            markerEnd="url(#arrowhead)"
          />
          <circle cx={objectX} cy={CENTER_Y} r={3} fill="#16a34a" />
          <text x={objectX} y={CENTER_Y + 18} textAnchor="middle" fontSize="11" fill="#16a34a" fontWeight="bold">
            Object
          </text>
          <text x={objectX} y={CENTER_Y + 32} textAnchor="middle" fontSize="10" fill="#16a34a">
            u = {objectDistance} cm
          </text>

          {/* Ray tracing - only for real images */}
          {isRealImage && (
            <g opacity="0.7">
              {/* Ray 1: Parallel to axis, through F' */}
              <line
                x1={objectX}
                y1={CENTER_Y - objectHeight}
                x2={CENTER_X}
                y2={CENTER_Y - objectHeight}
                stroke="#f59e0b"
                strokeWidth="1.5"
                strokeDasharray="4,2"
              />
              <line
                x1={CENTER_X}
                y1={CENTER_Y - objectHeight}
                x2={imageX}
                y2={CENTER_Y + imageHeight}
                stroke="#f59e0b"
                strokeWidth="1.5"
                strokeDasharray="4,2"
              />

              {/* Ray 2: Through optical center */}
              <line
                x1={objectX}
                y1={CENTER_Y - objectHeight}
                x2={imageX}
                y2={CENTER_Y + imageHeight}
                stroke="#8b5cf6"
                strokeWidth="1.5"
                strokeDasharray="4,2"
              />

              {/* Ray 3: Through F, emerges parallel */}
              <line
                x1={objectX}
                y1={CENTER_Y - objectHeight}
                x2={CENTER_X}
                y2={CENTER_Y - (objectDistance - focalLength) / objectDistance * objectHeight * focalLength / (focalLength - (objectDistance - focalLength) / objectDistance * objectHeight / (CENTER_Y - objectHeight + objectHeight))}
                stroke="#06b6d4"
                strokeWidth="1.5"
                strokeDasharray="4,2"
              />
            </g>
          )}

          {/* Image */}
          {isRealImage ? (
            <g>
              <line
                x1={imageX}
                y1={CENTER_Y}
                x2={imageX}
                y2={CENTER_Y + imageHeight}
                stroke="#dc2626"
                strokeWidth="3"
              />
              <polygon
                points={`${imageX},${CENTER_Y + imageHeight} ${imageX - 6},${CENTER_Y + imageHeight - 8} ${imageX + 6},${CENTER_Y + imageHeight - 8}`}
                fill="#dc2626"
              />
              <circle cx={imageX} cy={CENTER_Y} r={3} fill="#dc2626" />
              <text x={imageX} y={CENTER_Y + imageHeight + 20} textAnchor="middle" fontSize="11" fill="#dc2626" fontWeight="bold">
                Image
              </text>
              <text x={imageX} y={CENTER_Y + imageHeight + 34} textAnchor="middle" fontSize="10" fill="#dc2626">
                v = {imageDistance.toFixed(1)} cm
              </text>
            </g>
          ) : (
            <g opacity="0.6">
              <line
                x1={imageX}
                y1={CENTER_Y}
                x2={imageX}
                y2={CENTER_Y - Math.abs(imageHeight)}
                stroke="#dc2626"
                strokeWidth="2"
                strokeDasharray="4,4"
              />
              <text x={imageX} y={CENTER_Y - Math.abs(imageHeight) - 10} textAnchor="middle" fontSize="10" fill="#dc2626">
                Virtual Image
              </text>
            </g>
          )}

          {/* Labels */}
          <text x="30" y="25" fontSize="12" fill="#64748b">
            Convex Lens (f = {focalLength} cm)
          </text>
        </svg>
      </div>

      {/* Sliders */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Object Distance (u): {objectDistance} cm</Label>
          <Slider
            value={[objectDistance]}
            onValueChange={([value]) => setObjectDistance(value)}
            min={5}
            max={50}
            step={1}
          />
        </div>
        <div className="space-y-2">
          <Label>Focal Length (f): {focalLength} cm</Label>
          <Slider
            value={[focalLength]}
            onValueChange={([value]) => setFocalLength(value)}
            min={5}
            max={20}
            step={1}
          />
        </div>
      </div>

      {/* Reading Display */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Badge variant="outline" className="px-3 py-1.5 font-mono">
          u = {objectDistance} cm
        </Badge>
        <Badge variant="outline" className="px-3 py-1.5 font-mono">
          v = {isRealImage ? imageDistance.toFixed(2) : '∞'} cm
        </Badge>
        <Badge variant="secondary" className="px-3 py-1.5">
          m = {magnification.toFixed(2)}
        </Badge>
        <Badge className={isRealImage ? 'bg-green-600' : 'bg-amber-600'}>
          {imageNature}
        </Badge>
      </div>

      {/* Formula Guide */}
      {showFormula && (
        <Card className="border-blue-200 bg-blue-50/50 dark:bg-blue-950/20">
          <CardContent className="p-4">
            <div className="grid gap-4 sm:grid-cols-3 text-center">
              <div className="rounded-lg bg-white p-3 shadow-sm dark:bg-background">
                <p className="text-xs text-muted-foreground">Lens Formula</p>
                <p className="text-lg font-bold">1/f = 1/v - 1/u</p>
              </div>
              <div className="rounded-lg bg-white p-3 shadow-sm dark:bg-background">
                <p className="text-xs text-muted-foreground">Magnification</p>
                <p className="text-lg font-bold">m = v/u = h'/h</p>
              </div>
              <div className="rounded-lg bg-white p-3 shadow-sm dark:bg-background">
                <p className="text-xs text-muted-foreground">Graph Method</p>
                <p className="text-lg font-bold">uv vs (u+v)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Data Table */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-3">Data Collection</h3>
          {data.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">
              Move object beyond focal point (u &gt; f) and click "Record Reading" to collect data
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="px-2 py-1 text-left">u (cm)</th>
                    <th className="px-2 py-1 text-left">v (cm)</th>
                    <th className="px-2 py-1 text-left">uv (cm²)</th>
                    <th className="px-2 py-1 text-left">1/u (cm⁻¹)</th>
                    <th className="px-2 py-1 text-left">1/v (cm⁻¹)</th>
                    <th className="px-2 py-1"></th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((point, idx) => (
                    <tr key={idx} className="border-b">
                      <td className="px-2 py-1">{point.u.toFixed(1)}</td>
                      <td className="px-2 py-1">{point.v.toFixed(2)}</td>
                      <td className="px-2 py-1">{point.uv.toFixed(1)}</td>
                      <td className="px-2 py-1">{point.invU.toFixed(4)}</td>
                      <td className="px-2 py-1">{point.invV.toFixed(4)}</td>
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

          {/* Calculated focal length */}
          {calculatedF && (
            <div className="mt-4 rounded-lg bg-green-50 p-3 dark:bg-green-950/30">
              <p className="text-sm">
                <strong>Calculated Focal Length:</strong>{' '}
                <span className="text-green-700 dark:text-green-400 font-mono">
                  f = {calculatedF.toFixed(2)} cm
                </span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Actual: {focalLength} cm | Error: {(((calculatedF - focalLength) / focalLength) * 100).toFixed(1)}%
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Instructions */}
      <details className="rounded-lg border p-3">
        <summary className="cursor-pointer font-medium">How to Use</summary>
        <ol className="mt-3 list-inside list-decimal space-y-1 text-sm text-muted-foreground">
          <li>Set the focal length of the lens (typically 10-15 cm)</li>
          <li>Place object beyond 2F (u &gt; 2f) for diminished real image</li>
          <li>Place object at 2F (u = 2f) for same-size real image</li>
          <li>Place object between F and 2F for magnified real image</li>
          <li>Record readings at different positions</li>
          <li>Plot uv vs (u+v) to find f from intercept</li>
        </ol>
      </details>
    </div>
  );
}
