'use client';

import { useState, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { RotateCcw, Trash2, Power, PowerOff } from 'lucide-react';

interface DataPoint {
  voltage: number;
  current: number;
}

export function OhmsLaw() {
  const [voltage, setVoltage] = useState(0); // 0-6V
  const [resistance, setResistance] = useState(10); // Fixed resistance (10 ohms)
  const [circuitOn, setCircuitOn] = useState(false);
  const [data, setData] = useState<DataPoint[]>([]);

  // Calculate current using Ohm's Law: I = V/R
  const current = circuitOn ? voltage / resistance : 0;

  const recordReading = useCallback(() => {
    if (circuitOn && voltage > 0) {
      // Check if this voltage already exists
      const exists = data.some(d => Math.abs(d.voltage - voltage) < 0.1);
      if (!exists) {
        setData(prev => [...prev, { voltage, current: parseFloat(current.toFixed(3)) }].sort((a, b) => a.voltage - b.voltage));
      }
    }
  }, [circuitOn, voltage, current, data]);

  const clearData = useCallback(() => {
    setData([]);
  }, []);

  // Calculate resistance from data using linear regression
  const calculatedR = data.length >= 2 ? (() => {
    const n = data.length;
    const sumV = data.reduce((s, d) => s + d.voltage, 0);
    const sumI = data.reduce((s, d) => s + d.current, 0);
    const sumVI = data.reduce((s, d) => s + d.voltage * d.current, 0);
    const sumI2 = data.reduce((s, d) => s + d.current * d.current, 0);

    // V = IR, slope of V vs I = R
    const slope = (n * sumVI - sumV * sumI) / (n * sumI2 - sumI * sumI);
    return slope;
  })() : null;

  // SVG Circuit Diagram
  const SVG_WIDTH = 500;
  const SVG_HEIGHT = 300;

  return (
    <div className="w-full space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Circuit Panel */}
        <div className="space-y-4">
          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <Button
              onClick={() => setCircuitOn(!circuitOn)}
              className={circuitOn ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'}
            >
              {circuitOn ? <PowerOff className="mr-2 h-4 w-4" /> : <Power className="mr-2 h-4 w-4" />}
              {circuitOn ? 'Switch OFF' : 'Switch ON'}
            </Button>
            <Button onClick={recordReading} disabled={!circuitOn || voltage === 0}>
              Record Reading
            </Button>
            <Button variant="outline" onClick={() => { setVoltage(0); setCircuitOn(false); }}>
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset
            </Button>
          </div>

          {/* Circuit SVG */}
          <div className="rounded-lg border bg-white p-4">
            <svg width={SVG_WIDTH} height={SVG_HEIGHT} className="mx-auto">
              {/* Background */}
              <rect x="0" y="0" width={SVG_WIDTH} height={SVG_HEIGHT} fill="#f8fafc" />

              {/* Power Supply */}
              <rect x={30} y={100} width={60} height={100} fill="#475569" rx={5} />
              <text x={60} y={90} textAnchor="middle" fontSize={12} fill="#1e293b">Power Supply</text>
              <text x={60} y={155} textAnchor="middle" fontSize={14} fill="#fff" fontWeight="bold">
                {voltage.toFixed(1)}V
              </text>
              {/* + and - terminals */}
              <circle cx={90} cy={120} r={8} fill="#dc2626" />
              <text x={90} y={124} textAnchor="middle" fontSize={12} fill="#fff">+</text>
              <circle cx={90} cy={180} r={8} fill="#1e293b" />
              <text x={90} y={184} textAnchor="middle" fontSize={12} fill="#fff">−</text>

              {/* Wires */}
              {/* Top wire from + to switch */}
              <line x1={98} y1={120} x2={140} y2={120} stroke={circuitOn ? '#dc2626' : '#94a3b8'} strokeWidth={3} />

              {/* Switch */}
              <circle cx={150} cy={120} r={6} fill="#1e293b" />
              {circuitOn ? (
                <line x1={150} y1={114} x2={180} y2={114} stroke="#1e293b" strokeWidth={3} />
              ) : (
                <line x1={150} y1={114} x2={175} y2={100} stroke="#1e293b" strokeWidth={3} />
              )}
              <circle cx={180} cy={120} r={6} fill="#1e293b" />
              <text x={165} y={105} textAnchor="middle" fontSize={10} fill="#64748b">Switch</text>

              {/* Wire to ammeter */}
              <line x1={186} y1={120} x2={220} y2={120} stroke={circuitOn ? '#dc2626' : '#94a3b8'} strokeWidth={3} />

              {/* Ammeter */}
              <circle cx={250} cy={120} r={25} fill="#dbeafe" stroke="#3b82f6" strokeWidth={2} />
              <text x={250} y={115} textAnchor="middle" fontSize={10} fill="#1e293b">A</text>
              <text x={250} y={130} textAnchor="middle" fontSize={12} fill="#3b82f6" fontWeight="bold">
                {circuitOn ? current.toFixed(2) : '0.00'}A
              </text>

              {/* Wire from ammeter to resistor */}
              <line x1={275} y1={120} x2={310} y2={120} stroke={circuitOn ? '#dc2626' : '#94a3b8'} strokeWidth={3} />

              {/* Resistor (zigzag) */}
              <path
                d={`M 310 120 L 320 120 L 325 110 L 335 130 L 345 110 L 355 130 L 365 110 L 375 130 L 380 120 L 390 120`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth={3}
              />
              <text x={350} y={100} textAnchor="middle" fontSize={10} fill="#64748b">R = {resistance}Ω</text>

              {/* Wire from resistor to voltmeter connection */}
              <line x1={390} y1={120} x2={430} y2={120} stroke={circuitOn ? '#dc2626' : '#94a3b8'} strokeWidth={3} />

              {/* Right side down */}
              <line x1={430} y1={120} x2={430} y2={220} stroke={circuitOn ? '#dc2626' : '#94a3b8'} strokeWidth={3} />

              {/* Bottom wire back to power supply */}
              <line x1={430} y1={220} x2={98} y2={220} stroke={circuitOn ? '#1e293b' : '#94a3b8'} strokeWidth={3} />
              <line x1={98} y1={220} x2={98} y2={180} stroke={circuitOn ? '#1e293b' : '#94a3b8'} strokeWidth={3} />

              {/* Voltmeter (connected in parallel) */}
              <line x1={310} y1={120} x2={310} y2={170} stroke={circuitOn ? '#dc2626' : '#94a3b8'} strokeWidth={2} strokeDasharray="4" />
              <circle cx={350} cy={200} r={25} fill="#dcfce7" stroke="#22c55e" strokeWidth={2} />
              <text x={350} y={195} textAnchor="middle" fontSize={10} fill="#1e293b">V</text>
              <text x={350} y={210} textAnchor="middle" fontSize={12} fill="#22c55e" fontWeight="bold">
                {circuitOn ? voltage.toFixed(1) : '0.0'}V
              </text>
              <line x1={310} y1={170} x2={325} y2={200} stroke={circuitOn ? '#dc2626' : '#94a3b8'} strokeWidth={2} strokeDasharray="4" />
              <line x1={390} y1={120} x2={390} y2={170} stroke={circuitOn ? '#1e293b' : '#94a3b8'} strokeWidth={2} strokeDasharray="4" />
              <line x1={390} y1={170} x2={375} y2={200} stroke={circuitOn ? '#1e293b' : '#94a3b8'} strokeWidth={2} strokeDasharray="4" />

              {/* Current flow arrows (if circuit is on) */}
              {circuitOn && voltage > 0 && (
                <>
                  <polygon points="200,117 210,120 200,123" fill="#dc2626" />
                  <polygon points="400,117 410,120 400,123" fill="#dc2626" />
                  <polygon points="433,180 430,170 427,180" fill="#1e293b" />
                  <polygon points="200,217 190,220 200,223" fill="#1e293b" />
                </>
              )}
            </svg>
          </div>

          {/* Voltage Control */}
          <div className="space-y-2">
            <Label>Supply Voltage: {voltage.toFixed(1)} V</Label>
            <Slider
              value={[voltage]}
              onValueChange={([value]) => setVoltage(value)}
              min={0}
              max={6}
              step={0.5}
              className="w-full"
            />
          </div>

          {/* Current Display */}
          <Card className={circuitOn ? 'bg-blue-50 dark:bg-blue-950/30' : ''}>
            <CardContent className="p-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-sm text-muted-foreground">Voltage (V)</p>
                  <p className="text-2xl font-bold font-mono text-green-600">
                    {circuitOn ? voltage.toFixed(1) : '0.0'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Current (A)</p>
                  <p className="text-2xl font-bold font-mono text-blue-600">
                    {circuitOn ? current.toFixed(3) : '0.000'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Resistance (Ω)</p>
                  <p className="text-2xl font-bold font-mono text-orange-600">{resistance}</p>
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
                    Clear
                  </Button>
                )}
              </div>
              <CardDescription>Record V-I readings to verify Ohm's Law</CardDescription>
            </CardHeader>
            <CardContent>
              {data.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No data yet. Turn on the circuit and record readings.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="px-2 py-1 text-left">#</th>
                        <th className="px-2 py-1 text-left">V (V)</th>
                        <th className="px-2 py-1 text-left">I (A)</th>
                        <th className="px-2 py-1 text-left">V/I (Ω)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((point, idx) => (
                        <tr key={idx} className="border-b">
                          <td className="px-2 py-1">{idx + 1}</td>
                          <td className="px-2 py-1">{point.voltage.toFixed(1)}</td>
                          <td className="px-2 py-1">{point.current.toFixed(3)}</td>
                          <td className="px-2 py-1">{(point.voltage / point.current).toFixed(1)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results */}
          {calculatedR && (
            <Card className="bg-green-50 dark:bg-green-950/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Analysis Result</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">From slope of V-I graph:</span>
                    <Badge className="bg-green-600">R = {calculatedR.toFixed(1)} Ω</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Actual value:</span>
                    <span>{resistance} Ω</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Error:</span>
                    <span className={Math.abs(calculatedR - resistance) < 1 ? 'text-green-600' : 'text-yellow-600'}>
                      {(((calculatedR - resistance) / resistance) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="mt-3 rounded-lg bg-white p-2 dark:bg-background">
                    <p className="text-xs text-muted-foreground">Ohm's Law Verified:</p>
                    <p className="font-mono">V = I × R → V is proportional to I</p>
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
                <li>Turn ON the switch to complete the circuit</li>
                <li>Adjust the voltage using the slider</li>
                <li>Note the ammeter and voltmeter readings</li>
                <li>Click "Record Reading" to save the data point</li>
                <li>Repeat for at least 6 different voltages</li>
                <li>The V/I ratio should be constant (= R)</li>
                <li>Plot V vs I graph - should be straight line through origin</li>
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
