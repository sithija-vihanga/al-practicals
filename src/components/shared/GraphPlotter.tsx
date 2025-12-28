'use client';

import { useState, useCallback, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ReferenceLine,
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, Download, RotateCcw, TrendingUp } from 'lucide-react';
import { DataPoint, GraphData } from '@/types';

interface GraphPlotterProps {
  initialConfig?: {
    xLabel?: string;
    yLabel?: string;
    xUnit?: string;
    yUnit?: string;
    title?: string;
  };
  onDataChange?: (data: GraphData) => void;
}

// Linear regression calculation
function calculateLinearRegression(points: DataPoint[]) {
  if (points.length < 2) return null;

  const n = points.length;
  const sumX = points.reduce((sum, p) => sum + p.x, 0);
  const sumY = points.reduce((sum, p) => sum + p.y, 0);
  const sumXY = points.reduce((sum, p) => sum + p.x * p.y, 0);
  const sumXX = points.reduce((sum, p) => sum + p.x * p.x, 0);
  const sumYY = points.reduce((sum, p) => sum + p.y * p.y, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  // R-squared calculation
  const yMean = sumY / n;
  const ssTotal = points.reduce((sum, p) => sum + Math.pow(p.y - yMean, 2), 0);
  const ssResidual = points.reduce((sum, p) => sum + Math.pow(p.y - (slope * p.x + intercept), 2), 0);
  const rSquared = ssTotal === 0 ? 1 : 1 - ssResidual / ssTotal;

  return { slope, intercept, rSquared };
}

export function GraphPlotter({ initialConfig, onDataChange }: GraphPlotterProps) {
  const [points, setPoints] = useState<DataPoint[]>([]);
  const [xLabel, setXLabel] = useState(initialConfig?.xLabel || 'X');
  const [yLabel, setYLabel] = useState(initialConfig?.yLabel || 'Y');
  const [xUnit, setXUnit] = useState(initialConfig?.xUnit || '');
  const [yUnit, setYUnit] = useState(initialConfig?.yUnit || '');
  const [title, setTitle] = useState(initialConfig?.title || 'Experimental Graph');
  const [showBestFit, setShowBestFit] = useState(true);
  const [newX, setNewX] = useState('');
  const [newY, setNewY] = useState('');

  // Calculate regression line
  const regression = useMemo(() => calculateLinearRegression(points), [points]);

  // Generate best fit line points
  const bestFitLine = useMemo(() => {
    if (!regression || points.length < 2) return [];

    const xValues = points.map((p) => p.x);
    const minX = Math.min(...xValues);
    const maxX = Math.max(...xValues);
    const padding = (maxX - minX) * 0.1;

    return [
      { x: minX - padding, y: regression.slope * (minX - padding) + regression.intercept },
      { x: maxX + padding, y: regression.slope * (maxX + padding) + regression.intercept },
    ];
  }, [regression, points]);

  // Add new point
  const addPoint = useCallback(() => {
    const x = parseFloat(newX);
    const y = parseFloat(newY);
    if (isNaN(x) || isNaN(y)) return;

    const newPoints = [...points, { x, y }].sort((a, b) => a.x - b.x);
    setPoints(newPoints);
    setNewX('');
    setNewY('');

    onDataChange?.({
      points: newPoints,
      xLabel,
      yLabel,
      xUnit,
      yUnit,
      title,
      bestFitLine: regression || undefined,
    });
  }, [newX, newY, points, xLabel, yLabel, xUnit, yUnit, title, regression, onDataChange]);

  // Remove point
  const removePoint = useCallback((index: number) => {
    const newPoints = points.filter((_, i) => i !== index);
    setPoints(newPoints);
  }, [points]);

  // Reset all
  const handleReset = useCallback(() => {
    setPoints([]);
    setNewX('');
    setNewY('');
  }, []);

  // Export as CSV
  const exportCSV = useCallback(() => {
    const headers = `${xLabel} (${xUnit}),${yLabel} (${yUnit})`;
    const rows = points.map((p) => `${p.x},${p.y}`).join('\n');
    const csv = `${headers}\n${rows}`;

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/\s+/g, '_')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [points, xLabel, yLabel, xUnit, yUnit, title]);

  return (
    <div className="space-y-6">
      {/* Graph Configuration */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Graph Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            <div className="col-span-2 sm:col-span-1">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Graph title"
              />
            </div>
            <div>
              <Label htmlFor="xLabel">X-Axis Label</Label>
              <Input
                id="xLabel"
                value={xLabel}
                onChange={(e) => setXLabel(e.target.value)}
                placeholder="X label"
              />
            </div>
            <div>
              <Label htmlFor="xUnit">X Unit</Label>
              <Input
                id="xUnit"
                value={xUnit}
                onChange={(e) => setXUnit(e.target.value)}
                placeholder="e.g., m"
              />
            </div>
            <div>
              <Label htmlFor="yLabel">Y-Axis Label</Label>
              <Input
                id="yLabel"
                value={yLabel}
                onChange={(e) => setYLabel(e.target.value)}
                placeholder="Y label"
              />
            </div>
            <div>
              <Label htmlFor="yUnit">Y Unit</Label>
              <Input
                id="yUnit"
                value={yUnit}
                onChange={(e) => setYUnit(e.target.value)}
                placeholder="e.g., s²"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Data Entry */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Add Data Points</CardTitle>
              <CardDescription>
                Enter your experimental values
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label htmlFor="newX">{xLabel} ({xUnit})</Label>
                    <Input
                      id="newX"
                      type="number"
                      step="any"
                      value={newX}
                      onChange={(e) => setNewX(e.target.value)}
                      placeholder="X value"
                      onKeyDown={(e) => e.key === 'Enter' && addPoint()}
                    />
                  </div>
                  <div>
                    <Label htmlFor="newY">{yLabel} ({yUnit})</Label>
                    <Input
                      id="newY"
                      type="number"
                      step="any"
                      value={newY}
                      onChange={(e) => setNewY(e.target.value)}
                      placeholder="Y value"
                      onKeyDown={(e) => e.key === 'Enter' && addPoint()}
                    />
                  </div>
                </div>
                <Button onClick={addPoint} className="w-full">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Point
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Data Table */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Data Points ({points.length})</CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={exportCSV} disabled={points.length === 0}>
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleReset} disabled={points.length === 0}>
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {points.length === 0 ? (
                <p className="py-4 text-center text-sm text-muted-foreground">
                  No data points yet. Add some above!
                </p>
              ) : (
                <div className="max-h-64 overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="sticky top-0 bg-background">
                      <tr className="border-b">
                        <th className="px-2 py-1 text-left">#</th>
                        <th className="px-2 py-1 text-left">{xLabel}</th>
                        <th className="px-2 py-1 text-left">{yLabel}</th>
                        <th className="px-2 py-1"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {points.map((point, index) => (
                        <tr key={index} className="border-b">
                          <td className="px-2 py-1 text-muted-foreground">{index + 1}</td>
                          <td className="px-2 py-1">{point.x}</td>
                          <td className="px-2 py-1">{point.y}</td>
                          <td className="px-2 py-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removePoint(index)}
                              className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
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
        </div>

        {/* Graph Display */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle>{title}</CardTitle>
                <Button
                  variant={showBestFit ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setShowBestFit(!showBestFit)}
                  disabled={points.length < 2}
                >
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Best Fit
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {points.length === 0 ? (
                <div className="flex h-80 items-center justify-center rounded-lg border-2 border-dashed bg-muted/30">
                  <p className="text-muted-foreground">Add data points to see the graph</p>
                </div>
              ) : (
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 40, left: 40 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="x"
                        type="number"
                        name={xLabel}
                        label={{
                          value: `${xLabel} (${xUnit})`,
                          position: 'bottom',
                          offset: 20,
                        }}
                        domain={['auto', 'auto']}
                      />
                      <YAxis
                        dataKey="y"
                        type="number"
                        name={yLabel}
                        label={{
                          value: `${yLabel} (${yUnit})`,
                          angle: -90,
                          position: 'insideLeft',
                          offset: 10,
                        }}
                        domain={['auto', 'auto']}
                      />
                      <Tooltip
                        formatter={(value) => typeof value === 'number' ? value.toFixed(4) : value}
                        labelFormatter={(label) => `${xLabel}: ${label}`}
                      />
                      <Scatter
                        name="Data Points"
                        data={points}
                        fill="#3b82f6"
                        shape="circle"
                      />
                      {showBestFit && bestFitLine.length > 0 && (
                        <Line
                          data={bestFitLine}
                          type="linear"
                          dataKey="y"
                          stroke="#dc2626"
                          strokeWidth={2}
                          dot={false}
                          isAnimationActive={false}
                        />
                      )}
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Analysis Results */}
          {regression && points.length >= 2 && (
            <Card className="bg-green-50 dark:bg-green-950/20">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Linear Regression Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-background">
                    <p className="text-sm text-muted-foreground">Gradient (Slope)</p>
                    <p className="text-2xl font-bold text-green-600">
                      {regression.slope.toFixed(4)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {yUnit}/{xUnit}
                    </p>
                  </div>
                  <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-background">
                    <p className="text-sm text-muted-foreground">Y-Intercept</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {regression.intercept.toFixed(4)}
                    </p>
                    <p className="text-xs text-muted-foreground">{yUnit}</p>
                  </div>
                  <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-background">
                    <p className="text-sm text-muted-foreground">R² Value</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {regression.rSquared.toFixed(4)}
                    </p>
                    <Badge
                      className={
                        regression.rSquared > 0.99
                          ? 'bg-green-100 text-green-700'
                          : regression.rSquared > 0.95
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }
                    >
                      {regression.rSquared > 0.99
                        ? 'Excellent'
                        : regression.rSquared > 0.95
                        ? 'Good'
                        : 'Poor'}
                    </Badge>
                  </div>
                </div>
                <div className="mt-4 rounded-lg bg-white p-4 shadow-sm dark:bg-background">
                  <p className="text-sm text-muted-foreground">Best Fit Line Equation</p>
                  <p className="text-lg font-mono font-bold">
                    {yLabel} = {regression.slope.toFixed(4)} × {xLabel} + {regression.intercept.toFixed(4)}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
