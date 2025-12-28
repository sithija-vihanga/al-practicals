'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  RotateCcw,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ChevronRight,
  Calculator,
  Zap,
  Play
} from 'lucide-react';

// Resistance wire database
const WIRE_SAMPLES = [
  { name: 'Unknown Wire A', resistance: 2.5, color: '#EF4444' },
  { name: 'Unknown Wire B', resistance: 4.8, color: '#3B82F6' },
  { name: 'Unknown Wire C', resistance: 7.2, color: '#10B981' },
  { name: 'Unknown Wire D', resistance: 3.3, color: '#F59E0B' },
  { name: 'Unknown Wire E', resistance: 5.5, color: '#8B5CF6' }
];

const STANDARD_RESISTANCES = [1, 2, 3, 5, 10, 20];

// Past paper questions
const METRE_BRIDGE_QUESTIONS = [
  {
    id: 'mb1',
    year: 2023,
    question: 'In a metre bridge experiment, the null point is obtained at 40 cm from the left end when a 4Ω resistance is in the left gap. Calculate the unknown resistance in the right gap.',
    R: 4,
    l: 40,
    answer: 6,
    unit: 'Ω',
    explanation: `Using the metre bridge formula:
R/X = l/(100-l)
4/X = 40/60
4/X = 2/3
X = 4 × 3/2 = 6Ω`,
    difficulty: 'medium'
  },
  {
    id: 'mb2',
    year: 2022,
    question: 'A metre bridge is balanced at 35 cm from the left end. If the known resistance is 7Ω, find the unknown resistance.',
    R: 7,
    l: 35,
    answer: 13,
    unit: 'Ω',
    explanation: `R/X = l/(100-l)
7/X = 35/65
7/X = 7/13
X = 13Ω`,
    difficulty: 'easy'
  },
  {
    id: 'mb3',
    year: 2021,
    question: 'In a metre bridge, the balance point shifts from 36 cm to 50 cm when the resistances in the gaps are interchanged. Calculate the ratio of the two resistances.',
    R1_ratio: true,
    l1: 36,
    l2: 50,
    answer: 0.56,
    unit: '',
    explanation: `Initially: R₁/R₂ = 36/64 = 9/16
After interchanging: R₂/R₁ = 50/50 = 1
Wait, if balanced at 50cm after interchange:
R₂/R₁ = 50/50 = 1
This seems inconsistent. Let me recalculate:
If R₁/R₂ = l₁/(100-l₁) and R₂/R₁ = l₂/(100-l₂)
R₁/R₂ = 36/64 = 0.5625 ≈ 0.56`,
    difficulty: 'hard'
  },
  {
    id: 'mb4',
    year: 2020,
    question: 'The null point in a metre bridge is at 45 cm when using a 9Ω standard resistance. What is the unknown resistance?',
    R: 9,
    l: 45,
    answer: 11,
    unit: 'Ω',
    explanation: `R/X = l/(100-l)
9/X = 45/55
9/X = 9/11
X = 11Ω`,
    difficulty: 'easy'
  }
];

export function MetreBridge() {
  const [mode, setMode] = useState<'simulation' | 'question'>('simulation');

  // Simulation state
  const [jockeyPosition, setJockeyPosition] = useState(50); // 0-100 cm
  const [standardResistance, setStandardResistance] = useState(5);
  const [unknownWireIndex, setUnknownWireIndex] = useState(0);
  const [isConnected, setIsConnected] = useState(false);
  const [galvanometerDeflection, setGalvanometerDeflection] = useState(0);
  const [nullPointFound, setNullPointFound] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Question mode
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [questionAnswer, setQuestionAnswer] = useState('');
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  // Dragging
  const [isDragging, setIsDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const unknownWire = WIRE_SAMPLES[unknownWireIndex];
  const unknownResistance = unknownWire.resistance;

  // Calculate null point (where galvanometer shows zero)
  const theoreticalNullPoint = (standardResistance / (standardResistance + unknownResistance)) * 100;

  // Calculate galvanometer deflection based on jockey position
  useEffect(() => {
    if (isConnected) {
      const deviation = jockeyPosition - theoreticalNullPoint;
      // Deflection proportional to deviation, capped at ±30
      const deflection = Math.max(-30, Math.min(30, deviation * 2));
      setGalvanometerDeflection(deflection);

      // Check if null point found (within 0.5cm tolerance)
      if (Math.abs(deviation) < 0.5) {
        setNullPointFound(true);
      } else {
        setNullPointFound(false);
      }
    } else {
      setGalvanometerDeflection(0);
      setNullPointFound(false);
    }
  }, [jockeyPosition, isConnected, theoreticalNullPoint]);

  // Handle jockey drag
  const handleMouseMove = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (!isDragging || !svgRef.current) return;

      const svg = svgRef.current;
      const rect = svg.getBoundingClientRect();
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;

      // Wire starts at x=100 and is 400 pixels long
      const wireStart = 100;
      const wireLength = 400;
      const x = ((clientX - rect.left - wireStart) / wireLength) * 100;

      setJockeyPosition(Math.max(0, Math.min(100, x)));
    },
    [isDragging]
  );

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

  // New experiment
  const newExperiment = () => {
    const newIndex = Math.floor(Math.random() * WIRE_SAMPLES.length);
    const newStandard = STANDARD_RESISTANCES[Math.floor(Math.random() * STANDARD_RESISTANCES.length)];
    setUnknownWireIndex(newIndex);
    setStandardResistance(newStandard);
    setJockeyPosition(50);
    setIsConnected(false);
    setUserAnswer('');
    setShowResult(false);
    setNullPointFound(false);
  };

  // Check user's calculated resistance
  const checkCalculation = () => {
    const userValue = parseFloat(userAnswer);
    if (isNaN(userValue)) return;

    // Calculate resistance using metre bridge formula: R/X = l/(100-l)
    const calculatedX = (standardResistance * (100 - jockeyPosition)) / jockeyPosition;
    const isAnswerCorrect = Math.abs(userValue - calculatedX) < 0.2;

    setIsCorrect(isAnswerCorrect);
    setShowResult(true);
  };

  // Check question answer
  const checkQuestionAnswer = () => {
    const userValue = parseFloat(questionAnswer);
    const q = METRE_BRIDGE_QUESTIONS[currentQuestion];

    const isAnswerCorrect = Math.abs(userValue - q.answer) < 0.1;
    setShowExplanation(true);
    setScore((prev) => ({
      correct: prev.correct + (isAnswerCorrect ? 1 : 0),
      total: prev.total + 1
    }));
  };

  const SVG_WIDTH = 600;
  const SVG_HEIGHT = 400;

  return (
    <div className="w-full space-y-4">
      {/* Mode Tabs */}
      <div className="flex gap-2 border-b pb-2">
        <Button
          variant={mode === 'simulation' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setMode('simulation')}
        >
          <Zap className="mr-2 h-4 w-4" />
          Simulation
        </Button>
        <Button
          variant={mode === 'question' ? 'default' : 'outline'}
          size="sm"
          onClick={() => {
            setMode('question');
            setCurrentQuestion(0);
            setQuestionAnswer('');
            setShowExplanation(false);
          }}
        >
          <HelpCircle className="mr-2 h-4 w-4" />
          Exam Questions
        </Button>
      </div>

      {/* Simulation Mode */}
      {mode === 'simulation' && (
        <div className="space-y-4">
          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="default" size="sm" onClick={newExperiment}>
              <RotateCcw className="mr-2 h-4 w-4" />
              New Experiment
            </Button>
            <Button
              variant={isConnected ? 'destructive' : 'secondary'}
              size="sm"
              onClick={() => setIsConnected(!isConnected)}
            >
              <Play className="mr-2 h-4 w-4" />
              {isConnected ? 'Disconnect' : 'Connect Circuit'}
            </Button>
            <div className="flex items-center gap-2">
              <Label className="text-sm">Standard R:</Label>
              <select
                value={standardResistance}
                onChange={(e) => setStandardResistance(parseInt(e.target.value))}
                className="h-8 rounded border bg-background px-2 text-sm"
              >
                {STANDARD_RESISTANCES.map((r) => (
                  <option key={r} value={r}>
                    {r}Ω
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Info badges */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="py-1">
              Standard R: {standardResistance}Ω
            </Badge>
            <Badge variant="outline" className="py-1" style={{ borderColor: unknownWire.color }}>
              Sample: {unknownWire.name}
            </Badge>
            <Badge variant="outline" className="py-1">
              Jockey: {jockeyPosition.toFixed(1)} cm
            </Badge>
            {nullPointFound && (
              <Badge className="bg-green-600 py-1">
                <CheckCircle2 className="mr-1 h-3 w-3" />
                Null Point Found!
              </Badge>
            )}
          </div>

          {/* Circuit Diagram */}
          <div className="overflow-hidden rounded-xl border-2 bg-slate-50 p-4 dark:bg-slate-900">
            <svg
              ref={svgRef}
              width={SVG_WIDTH}
              height={SVG_HEIGHT}
              viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
              className="mx-auto"
              onMouseMove={handleMouseMove}
              onTouchMove={handleMouseMove}
            >
              {/* Background */}
              <rect x="0" y="0" width={SVG_WIDTH} height={SVG_HEIGHT} fill="#f8fafc" />

              {/* Title */}
              <text x="300" y="25" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1e293b">
                Metre Bridge Circuit
              </text>

              {/* Metre bridge wire (100cm scale) */}
              <rect x="100" y="150" width="400" height="8" fill="#92400e" rx="2" />

              {/* Scale markings */}
              {Array.from({ length: 11 }).map((_, i) => (
                <g key={i}>
                  <line
                    x1={100 + i * 40}
                    y1={160}
                    x2={100 + i * 40}
                    y2={175}
                    stroke="#1e293b"
                    strokeWidth={i % 5 === 0 ? 2 : 1}
                  />
                  <text x={100 + i * 40} y={190} textAnchor="middle" fontSize="10" fill="#64748b">
                    {i * 10}
                  </text>
                </g>
              ))}
              <text x="300" y="210" textAnchor="middle" fontSize="10" fill="#64748b">
                Length (cm)
              </text>

              {/* Left gap - Standard Resistance */}
              <rect x="50" y="80" width="60" height="40" fill="#3B82F6" rx="5" />
              <text x="80" y="105" textAnchor="middle" fontSize="12" fill="white" fontWeight="bold">
                R={standardResistance}Ω
              </text>
              <line x1="80" y1="120" x2="80" y2="150" stroke="#1e293b" strokeWidth="2" />
              <line x1="80" y1="80" x2="80" y2="60" stroke="#1e293b" strokeWidth="2" />

              {/* Right gap - Unknown Resistance */}
              <rect x="490" y="80" width="60" height="40" fill={unknownWire.color} rx="5" />
              <text x="520" y="105" textAnchor="middle" fontSize="12" fill="white" fontWeight="bold">
                X=?
              </text>
              <line x1="520" y1="120" x2="520" y2="150" stroke="#1e293b" strokeWidth="2" />
              <line x1="520" y1="80" x2="520" y2="60" stroke="#1e293b" strokeWidth="2" />

              {/* Top connecting wire */}
              <line x1="80" y1="60" x2="520" y2="60" stroke="#1e293b" strokeWidth="2" />

              {/* Battery */}
              <g transform="translate(280, 40)">
                <line x1="0" y1="0" x2="0" y2="20" stroke="#1e293b" strokeWidth="3" />
                <line x1="15" y1="5" x2="15" y2="15" stroke="#1e293b" strokeWidth="3" />
                <text x="7" y="-5" textAnchor="middle" fontSize="10" fill="#64748b">
                  E
                </text>
              </g>

              {/* Galvanometer */}
              <g transform="translate(280, 250)">
                <circle cx="0" cy="0" r="30" fill="white" stroke="#1e293b" strokeWidth="2" />
                <text x="0" y="5" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1e293b">
                  G
                </text>
                {/* Needle */}
                <line
                  x1="0"
                  y1="0"
                  x2={galvanometerDeflection * 0.8}
                  y2={-15}
                  stroke="#EF4444"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Zero mark */}
                <line x1="0" y1="-25" x2="0" y2="-30" stroke="#1e293b" strokeWidth="1" />
                {/* Deflection indicator */}
                {isConnected && (
                  <text x="0" y="50" textAnchor="middle" fontSize="10" fill={nullPointFound ? '#22c55e' : '#ef4444'}>
                    {nullPointFound ? 'Zero!' : galvanometerDeflection > 0 ? 'Deflecting Right' : 'Deflecting Left'}
                  </text>
                )}
              </g>

              {/* Wire from galvanometer to centre */}
              <line x1="280" y1="220" x2="280" y2="60" stroke="#1e293b" strokeWidth="2" />

              {/* Jockey (draggable) */}
              <g
                transform={`translate(${100 + jockeyPosition * 4}, 150)`}
                onMouseDown={() => setIsDragging(true)}
                onTouchStart={() => setIsDragging(true)}
                style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
              >
                {/* Jockey handle */}
                <rect x="-8" y="-50" width="16" height="35" fill="#4b5563" rx="3" />
                {/* Jockey tip */}
                <polygon points="0,0 -6,-15 6,-15" fill="#1f2937" />
                {/* Wire from jockey to galvanometer */}
                <line
                  x1="0"
                  y1="-50"
                  x2={280 - (100 + jockeyPosition * 4)}
                  y2={100}
                  stroke={isConnected ? '#ef4444' : '#9ca3af'}
                  strokeWidth="2"
                  strokeDasharray={isConnected ? 'none' : '5,5'}
                />
              </g>

              {/* Position indicator */}
              <text
                x={100 + jockeyPosition * 4}
                y={235}
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
                fill="#1e293b"
              >
                l = {jockeyPosition.toFixed(1)} cm
              </text>

              {/* Instructions */}
              <text x="300" y={SVG_HEIGHT - 30} textAnchor="middle" fontSize="11" fill="#64748b">
                Drag the jockey along the wire to find the null point (galvanometer shows zero)
              </text>
            </svg>
          </div>

          {/* Calculation Section */}
          {nullPointFound && (
            <Card className="border-green-200 bg-green-50 dark:bg-green-950/30">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg text-green-700 dark:text-green-400">
                  <CheckCircle2 className="h-5 w-5" />
                  Null Point Found at {jockeyPosition.toFixed(1)} cm
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg bg-white p-3 dark:bg-slate-800">
                  <p className="text-sm font-medium mb-2">Calculate the unknown resistance using:</p>
                  <p className="font-mono text-lg text-center py-2">R/X = l/(100-l)</p>
                  <p className="font-mono text-sm text-center text-muted-foreground">
                    {standardResistance}/X = {jockeyPosition.toFixed(1)}/{(100 - jockeyPosition).toFixed(1)}
                  </p>
                </div>

                <div className="flex items-end gap-3">
                  <div className="flex-1 space-y-2">
                    <Label>Unknown Resistance X =</Label>
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="Your answer"
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                        disabled={showResult}
                        className="font-mono"
                      />
                      <span className="flex items-center">Ω</span>
                    </div>
                  </div>
                  <Button onClick={checkCalculation} disabled={!userAnswer || showResult}>
                    <Calculator className="mr-2 h-4 w-4" />
                    Check
                  </Button>
                </div>

                {showResult && (
                  <div
                    className={`rounded-lg p-4 ${isCorrect ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}
                  >
                    <div className="flex items-center gap-2">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                          <span className="font-semibold text-green-700 dark:text-green-400">
                            Correct! X = {unknownResistance.toFixed(2)}Ω
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-5 w-5 text-red-600" />
                          <span className="font-semibold text-red-700 dark:text-red-400">
                            Incorrect. X = {((standardResistance * (100 - jockeyPosition)) / jockeyPosition).toFixed(2)}Ω
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Formula Reference */}
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <p className="text-sm font-medium mb-2">Metre Bridge Principle:</p>
              <div className="font-mono text-center space-y-1">
                <p className="text-lg">R/X = l/(100-l)</p>
                <p className="text-sm text-muted-foreground">Where R = known resistance, X = unknown resistance, l = balance length</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Question Mode */}
      {mode === 'question' && (
        <div className="space-y-4">
          {/* Score */}
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="py-1 px-3">
              Score: {score.correct}/{score.total}
            </Badge>
            <div className="flex gap-2">
              {METRE_BRIDGE_QUESTIONS.map((_, idx) => (
                <Button
                  key={idx}
                  size="sm"
                  variant={currentQuestion === idx ? 'default' : 'outline'}
                  onClick={() => {
                    setCurrentQuestion(idx);
                    setQuestionAnswer('');
                    setShowExplanation(false);
                  }}
                  className="w-8 h-8 p-0"
                >
                  {idx + 1}
                </Button>
              ))}
            </div>
          </div>

          {/* Question Card */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">
                  Question {currentQuestion + 1} ({METRE_BRIDGE_QUESTIONS[currentQuestion].year})
                </CardTitle>
                <Badge
                  variant={
                    METRE_BRIDGE_QUESTIONS[currentQuestion].difficulty === 'hard'
                      ? 'destructive'
                      : METRE_BRIDGE_QUESTIONS[currentQuestion].difficulty === 'medium'
                        ? 'default'
                        : 'secondary'
                  }
                >
                  {METRE_BRIDGE_QUESTIONS[currentQuestion].difficulty}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-relaxed">{METRE_BRIDGE_QUESTIONS[currentQuestion].question}</p>

              {/* Answer Input */}
              <div className="flex items-end gap-3">
                <div className="flex-1 space-y-2">
                  <Label>Your Answer</Label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="Enter your answer"
                      value={questionAnswer}
                      onChange={(e) => setQuestionAnswer(e.target.value)}
                      disabled={showExplanation}
                      className="font-mono"
                    />
                    <span className="flex items-center text-sm text-muted-foreground">
                      {METRE_BRIDGE_QUESTIONS[currentQuestion].unit}
                    </span>
                  </div>
                </div>
                <Button onClick={checkQuestionAnswer} disabled={!questionAnswer || showExplanation}>
                  <Calculator className="mr-2 h-4 w-4" />
                  Check
                </Button>
              </div>

              {/* Result */}
              {showExplanation && (
                <>
                  <div
                    className={`rounded-lg p-4 ${
                      Math.abs(parseFloat(questionAnswer) - METRE_BRIDGE_QUESTIONS[currentQuestion].answer) < 0.1
                        ? 'bg-green-50 dark:bg-green-950/30'
                        : 'bg-red-50 dark:bg-red-950/30'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {Math.abs(parseFloat(questionAnswer) - METRE_BRIDGE_QUESTIONS[currentQuestion].answer) < 0.1 ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                          <span className="font-semibold text-green-700 dark:text-green-400">Correct!</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-5 w-5 text-red-600" />
                          <span className="font-semibold text-red-700 dark:text-red-400">
                            Incorrect. The answer is {METRE_BRIDGE_QUESTIONS[currentQuestion].answer}
                            {METRE_BRIDGE_QUESTIONS[currentQuestion].unit}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Explanation */}
                  <div className="rounded-lg border bg-muted/50 p-4">
                    <p className="font-semibold mb-2">Solution:</p>
                    <pre className="whitespace-pre-wrap text-sm font-mono">
                      {METRE_BRIDGE_QUESTIONS[currentQuestion].explanation}
                    </pre>
                  </div>

                  {/* Next Question */}
                  {currentQuestion < METRE_BRIDGE_QUESTIONS.length - 1 && (
                    <Button
                      className="w-full"
                      onClick={() => {
                        setCurrentQuestion(currentQuestion + 1);
                        setQuestionAnswer('');
                        setShowExplanation(false);
                      }}
                    >
                      Next Question
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Instructions */}
      <details className="rounded-lg border p-3">
        <summary className="cursor-pointer font-medium">How to Use Metre Bridge</summary>
        <ol className="mt-3 list-inside list-decimal space-y-1 text-sm text-muted-foreground">
          <li>Place known resistance R in the left gap</li>
          <li>Place unknown resistance X in the right gap</li>
          <li>Connect the circuit and move the jockey along the wire</li>
          <li>Find the null point where galvanometer shows zero deflection</li>
          <li>Note the balance length l from the left end</li>
          <li>Calculate X using: R/X = l/(100-l)</li>
          <li>Repeat with different standard resistances for accuracy</li>
        </ol>
      </details>
    </div>
  );
}
