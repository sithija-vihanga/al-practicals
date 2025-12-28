'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Flame,
  RotateCcw,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Eye,
  Glasses,
  ChevronRight
} from 'lucide-react';

// Metal ion database with accurate flame colors
const METAL_IONS = {
  Li: {
    name: 'Lithium',
    symbol: 'Li⁺',
    flameColor: '#DC143C', // Crimson red
    flameColorName: 'Crimson Red',
    wavelength: '671 nm',
    compound: 'LiCl',
    compoundName: 'Lithium Chloride',
    intensity: 0.9,
    group: 'Alkali Metal'
  },
  Na: {
    name: 'Sodium',
    symbol: 'Na⁺',
    flameColor: '#FFD700', // Golden yellow
    flameColorName: 'Golden Yellow',
    wavelength: '589 nm',
    compound: 'NaCl',
    compoundName: 'Sodium Chloride',
    intensity: 1.0, // Most intense
    group: 'Alkali Metal'
  },
  K: {
    name: 'Potassium',
    symbol: 'K⁺',
    flameColor: '#EE82EE', // Lilac/Violet
    flameColorName: 'Lilac/Violet',
    wavelength: '766 nm, 770 nm',
    compound: 'KCl',
    compoundName: 'Potassium Chloride',
    intensity: 0.6,
    group: 'Alkali Metal'
  },
  Ca: {
    name: 'Calcium',
    symbol: 'Ca²⁺',
    flameColor: '#FF4500', // Brick red/Orange-red
    flameColorName: 'Brick Red',
    wavelength: '622 nm',
    compound: 'CaCl₂',
    compoundName: 'Calcium Chloride',
    intensity: 0.7,
    group: 'Alkaline Earth Metal'
  },
  Sr: {
    name: 'Strontium',
    symbol: 'Sr²⁺',
    flameColor: '#FF0000', // Crimson/Scarlet red
    flameColorName: 'Crimson Red',
    wavelength: '606 nm',
    compound: 'SrCl₂',
    compoundName: 'Strontium Chloride',
    intensity: 0.8,
    group: 'Alkaline Earth Metal'
  },
  Ba: {
    name: 'Barium',
    symbol: 'Ba²⁺',
    flameColor: '#7CFC00', // Apple green
    flameColorName: 'Apple Green',
    wavelength: '524 nm',
    compound: 'BaCl₂',
    compoundName: 'Barium Chloride',
    intensity: 0.7,
    group: 'Alkaline Earth Metal'
  },
  Cu: {
    name: 'Copper',
    symbol: 'Cu²⁺',
    flameColor: '#00CED1', // Blue-green
    flameColorName: 'Blue-Green',
    wavelength: '510 nm',
    compound: 'CuCl₂',
    compoundName: 'Copper(II) Chloride',
    intensity: 0.8,
    group: 'd-Block Metal'
  }
};

type MetalKey = keyof typeof METAL_IONS;

// Past paper questions for flame test
const FLAME_TEST_QUESTIONS = [
  {
    id: 'ft1',
    year: 2023,
    type: 'identification',
    question: 'A compound gives a golden yellow flame when tested. Identify the metal ion present.',
    options: ['Li⁺', 'Na⁺', 'K⁺', 'Ca²⁺'],
    correctAnswer: 'Na⁺',
    explanation: 'Sodium (Na⁺) produces a characteristic intense golden yellow flame (589 nm - sodium D line).',
    difficulty: 'easy'
  },
  {
    id: 'ft2',
    year: 2022,
    type: 'identification',
    question: 'What is the flame color of Barium compounds?',
    options: ['Crimson red', 'Golden yellow', 'Apple green', 'Blue-green'],
    correctAnswer: 'Apple green',
    explanation: 'Barium (Ba²⁺) produces an apple green flame color (524 nm wavelength).',
    difficulty: 'easy'
  },
  {
    id: 'ft3',
    year: 2021,
    type: 'reasoning',
    question: 'Why is a blue cobalt glass used when testing for potassium in the presence of sodium?',
    options: [
      'To intensify the lilac color',
      'To absorb the yellow sodium light',
      'To make the flame hotter',
      'To prevent burns'
    ],
    correctAnswer: 'To absorb the yellow sodium light',
    explanation:
      'Blue cobalt glass absorbs the intense yellow light from sodium (589 nm), allowing the lilac color of potassium (766-770 nm) to be seen clearly. Sodium contamination is very common and masks other colors.',
    difficulty: 'medium'
  },
  {
    id: 'ft4',
    year: 2020,
    type: 'matching',
    question: 'Match: A compound produced a flame that appears brick red through cobalt glass. Identify the metal.',
    options: ['Sodium', 'Potassium', 'Calcium', 'Lithium'],
    correctAnswer: 'Calcium',
    explanation:
      "Calcium produces a brick red/orange-red flame. Since it's visible through cobalt glass (which filters yellow), it confirms it's not sodium. Calcium (Ca²⁺) flame appears at 622 nm wavelength.",
    difficulty: 'medium'
  },
  {
    id: 'ft5',
    year: 2019,
    type: 'theory',
    question: 'What causes the characteristic flame colors in flame tests?',
    options: [
      'Chemical reaction with oxygen',
      'Electron transitions between energy levels',
      'Burning of the metal',
      'Light reflection from crystals'
    ],
    correctAnswer: 'Electron transitions between energy levels',
    explanation:
      'When heated, electrons absorb energy and jump to higher energy levels (excited state). When they return to ground state, they emit light of specific wavelengths (colors) characteristic of that element.',
    difficulty: 'hard'
  },
  {
    id: 'ft6',
    year: 2018,
    type: 'identification',
    question: 'A solution of unknown composition was tested. A blue-green flame was observed. What metal ion is likely present?',
    options: ['Fe²⁺', 'Cu²⁺', 'Zn²⁺', 'Mg²⁺'],
    correctAnswer: 'Cu²⁺',
    explanation:
      'Copper(II) ions (Cu²⁺) produce a characteristic blue-green flame color (510 nm). Fe²⁺ gives a golden color, while Zn²⁺ and Mg²⁺ do not produce distinctive flame colors.',
    difficulty: 'easy'
  }
];

export function FlameTest() {
  // Mode: test or learn or question
  const [mode, setMode] = useState<'learn' | 'test' | 'question'>('learn');

  // Selected sample
  const [selectedMetal, setSelectedMetal] = useState<MetalKey | null>(null);
  const [isFlameOn, setIsFlameOn] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [useCobaltGlass, setUseCobaltGlass] = useState(false);

  // Test mode
  const [testMetal, setTestMetal] = useState<MetalKey | null>(null);
  const [userGuess, setUserGuess] = useState<MetalKey | null>(null);
  const [testScore, setTestScore] = useState({ correct: 0, total: 0 });

  // Question mode
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [questionScore, setQuestionScore] = useState({ correct: 0, total: 0 });

  // Animation
  const [flameFlicker, setFlameFlicker] = useState(0);
  const flickerRef = useRef<number>(0);

  // Flicker animation
  useEffect(() => {
    if (isFlameOn) {
      const animate = () => {
        setFlameFlicker(Math.random() * 0.2 + 0.9); // Flicker between 0.9 and 1.1
        flickerRef.current = requestAnimationFrame(animate);
      };
      flickerRef.current = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(flickerRef.current);
      setFlameFlicker(1);
    }
    return () => cancelAnimationFrame(flickerRef.current);
  }, [isFlameOn]);

  // Start test
  const startTest = () => {
    const metals = Object.keys(METAL_IONS) as MetalKey[];
    const randomMetal = metals[Math.floor(Math.random() * metals.length)];
    setTestMetal(randomMetal);
    setUserGuess(null);
    setShowResult(false);
    setIsFlameOn(true);
  };

  const checkGuess = (guess: MetalKey) => {
    setUserGuess(guess);
    setShowResult(true);
    setTestScore((prev) => ({
      correct: prev.correct + (guess === testMetal ? 1 : 0),
      total: prev.total + 1
    }));
  };

  // Get flame color (with cobalt glass filter effect)
  const getDisplayedFlameColor = () => {
    const metal = mode === 'test' ? testMetal : selectedMetal;
    if (!metal || !isFlameOn) return '#3B82F6'; // Blue base flame

    const metalInfo = METAL_IONS[metal];

    // Cobalt glass absorbs yellow (sodium) light
    if (useCobaltGlass && metal === 'Na') {
      return '#3B82F6'; // Blue - sodium filtered out
    }

    return metalInfo.flameColor;
  };

  // Check question answer
  const checkQuestionAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    setShowExplanation(true);
    const isCorrect = answer === FLAME_TEST_QUESTIONS[currentQuestion].correctAnswer;
    setQuestionScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < FLAME_TEST_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const SVG_WIDTH = 350;
  const SVG_HEIGHT = 400;

  return (
    <div className="w-full space-y-4">
      {/* Mode Tabs */}
      <div className="flex gap-2 border-b pb-2">
        <Button
          variant={mode === 'learn' ? 'default' : 'outline'}
          size="sm"
          onClick={() => {
            setMode('learn');
            setIsFlameOn(false);
          }}
        >
          <Eye className="mr-2 h-4 w-4" />
          Learn Colors
        </Button>
        <Button
          variant={mode === 'test' ? 'default' : 'outline'}
          size="sm"
          onClick={() => {
            setMode('test');
            startTest();
          }}
        >
          <Flame className="mr-2 h-4 w-4" />
          Practice Test
        </Button>
        <Button
          variant={mode === 'question' ? 'default' : 'outline'}
          size="sm"
          onClick={() => {
            setMode('question');
            setCurrentQuestion(0);
            setSelectedAnswer(null);
            setShowExplanation(false);
          }}
        >
          <HelpCircle className="mr-2 h-4 w-4" />
          Exam Questions
        </Button>
      </div>

      {/* Learn Mode */}
      {mode === 'learn' && (
        <div className="grid gap-4 lg:grid-cols-2">
          {/* Sample Selection */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Select Metal Salt</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {(Object.keys(METAL_IONS) as MetalKey[]).map((metal) => {
                  const info = METAL_IONS[metal];
                  return (
                    <Button
                      key={metal}
                      variant={selectedMetal === metal ? 'default' : 'outline'}
                      className="flex flex-col h-auto py-2"
                      onClick={() => {
                        setSelectedMetal(metal);
                        setIsFlameOn(true);
                      }}
                    >
                      <div
                        className="h-4 w-4 rounded-full mb-1 border-2"
                        style={{ backgroundColor: info.flameColor }}
                      />
                      <span className="text-xs">{info.compound}</span>
                      <span className="text-[10px] text-muted-foreground">{info.name}</span>
                    </Button>
                  );
                })}
              </div>

              {selectedMetal && (
                <div className="mt-4 p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="h-6 w-6 rounded-full border-2"
                      style={{ backgroundColor: METAL_IONS[selectedMetal].flameColor }}
                    />
                    <span className="font-semibold">
                      {METAL_IONS[selectedMetal].name} ({METAL_IONS[selectedMetal].symbol})
                    </span>
                  </div>
                  <p className="text-sm">
                    <strong>Flame Color:</strong> {METAL_IONS[selectedMetal].flameColorName}
                  </p>
                  <p className="text-sm">
                    <strong>Wavelength:</strong> {METAL_IONS[selectedMetal].wavelength}
                  </p>
                  <p className="text-sm">
                    <strong>Group:</strong> {METAL_IONS[selectedMetal].group}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Flame Visualization */}
          <div className="flex flex-col items-center">
            <div className="overflow-hidden rounded-xl border-2 bg-slate-900 p-4">
              <svg width={SVG_WIDTH} height={SVG_HEIGHT} viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}>
                <defs>
                  <radialGradient id="flameGradientLearn" cx="50%" cy="100%" r="80%">
                    <stop
                      offset="0%"
                      stopColor={isFlameOn ? getDisplayedFlameColor() : '#3B82F6'}
                      stopOpacity="1"
                    />
                    <stop
                      offset="40%"
                      stopColor={isFlameOn ? getDisplayedFlameColor() : '#3B82F6'}
                      stopOpacity="0.8"
                    />
                    <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                  </radialGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="8" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  {useCobaltGlass && (
                    <filter id="cobaltFilter">
                      <feColorMatrix
                        type="matrix"
                        values="0.3 0 0 0 0
                                0 0 0.3 0 0
                                0 0 1 0 0
                                0 0 0 1 0"
                      />
                    </filter>
                  )}
                </defs>

                {/* Dark background */}
                <rect x="0" y="0" width={SVG_WIDTH} height={SVG_HEIGHT} fill="#0f172a" />

                {/* Cobalt glass overlay */}
                {useCobaltGlass && (
                  <rect x="0" y="0" width={SVG_WIDTH} height={SVG_HEIGHT} fill="#00008B" opacity="0.3" />
                )}

                {/* Bunsen burner base */}
                <rect x="140" y="320" width="70" height="80" fill="#374151" rx="5" />
                <rect x="150" y="340" width="50" height="20" fill="#1f2937" rx="3" />

                {/* Burner tube */}
                <rect x="160" y="200" width="30" height="120" fill="#4b5563" />
                <ellipse cx="175" cy="200" rx="20" ry="8" fill="#374151" />

                {/* Flame */}
                {isFlameOn && (
                  <g filter="url(#glow)" style={{ transform: `scale(${flameFlicker})`, transformOrigin: '175px 200px' }}>
                    {/* Outer flame */}
                    <ellipse
                      cx="175"
                      cy="130"
                      rx={40 * (selectedMetal ? METAL_IONS[selectedMetal].intensity : 0.5)}
                      ry={80 * (selectedMetal ? METAL_IONS[selectedMetal].intensity : 0.5)}
                      fill="url(#flameGradientLearn)"
                      opacity={0.9}
                    />
                    {/* Inner blue cone */}
                    <ellipse cx="175" cy="185" rx="12" ry="25" fill="#3B82F6" opacity="0.8" />
                  </g>
                )}

                {/* Wire loop */}
                <line x1="175" y1="200" x2="240" y2="280" stroke="#9ca3af" strokeWidth="2" />
                <circle cx="175" cy="165" r="8" fill="none" stroke="#9ca3af" strokeWidth="2" />

                {/* Labels */}
                <text x="175" y="390" textAnchor="middle" fontSize="12" fill="#9ca3af">
                  Bunsen Burner
                </text>
              </svg>
            </div>

            {/* Controls */}
            <div className="mt-4 flex gap-2">
              <Button
                variant={isFlameOn ? 'destructive' : 'default'}
                size="sm"
                onClick={() => setIsFlameOn(!isFlameOn)}
              >
                <Flame className="mr-2 h-4 w-4" />
                {isFlameOn ? 'Turn Off' : 'Turn On'}
              </Button>
              <Button
                variant={useCobaltGlass ? 'default' : 'outline'}
                size="sm"
                onClick={() => setUseCobaltGlass(!useCobaltGlass)}
              >
                <Glasses className="mr-2 h-4 w-4" />
                Cobalt Glass
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedMetal(null);
                  setIsFlameOn(false);
                  setUseCobaltGlass(false);
                }}
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
            </div>

            {useCobaltGlass && (
              <p className="mt-2 text-xs text-muted-foreground text-center max-w-xs">
                Blue cobalt glass absorbs yellow sodium light, allowing other colors (especially potassium&apos;s lilac) to be
                seen.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Test Mode */}
      {mode === 'test' && (
        <div className="space-y-4">
          {/* Score */}
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="py-1 px-3">
              Score: {testScore.correct}/{testScore.total}
            </Badge>
            <Button variant="outline" size="sm" onClick={startTest}>
              <RotateCcw className="mr-2 h-4 w-4" />
              New Test
            </Button>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Flame Display */}
            <div className="flex flex-col items-center">
              <div className="overflow-hidden rounded-xl border-2 bg-slate-900 p-4">
                <svg width={SVG_WIDTH} height={SVG_HEIGHT} viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}>
                  <defs>
                    <radialGradient id="flameGradientTest" cx="50%" cy="100%" r="80%">
                      <stop offset="0%" stopColor={getDisplayedFlameColor()} stopOpacity="1" />
                      <stop offset="40%" stopColor={getDisplayedFlameColor()} stopOpacity="0.8" />
                      <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                    </radialGradient>
                    <filter id="glowTest">
                      <feGaussianBlur stdDeviation="8" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <rect x="0" y="0" width={SVG_WIDTH} height={SVG_HEIGHT} fill="#0f172a" />

                  {useCobaltGlass && (
                    <rect x="0" y="0" width={SVG_WIDTH} height={SVG_HEIGHT} fill="#00008B" opacity="0.3" />
                  )}

                  <rect x="140" y="320" width="70" height="80" fill="#374151" rx="5" />
                  <rect x="150" y="340" width="50" height="20" fill="#1f2937" rx="3" />
                  <rect x="160" y="200" width="30" height="120" fill="#4b5563" />
                  <ellipse cx="175" cy="200" rx="20" ry="8" fill="#374151" />

                  {isFlameOn && testMetal && (
                    <g
                      filter="url(#glowTest)"
                      style={{ transform: `scale(${flameFlicker})`, transformOrigin: '175px 200px' }}
                    >
                      <ellipse
                        cx="175"
                        cy="130"
                        rx={40 * METAL_IONS[testMetal].intensity}
                        ry={80 * METAL_IONS[testMetal].intensity}
                        fill="url(#flameGradientTest)"
                        opacity={0.9}
                      />
                      <ellipse cx="175" cy="185" rx="12" ry="25" fill="#3B82F6" opacity="0.8" />
                    </g>
                  )}

                  <line x1="175" y1="200" x2="240" y2="280" stroke="#9ca3af" strokeWidth="2" />
                  <circle cx="175" cy="165" r="8" fill="none" stroke="#9ca3af" strokeWidth="2" />

                  <text x="175" y="50" textAnchor="middle" fontSize="14" fill="#fbbf24" fontWeight="bold">
                    What metal is this?
                  </text>
                </svg>
              </div>

              <Button
                variant={useCobaltGlass ? 'default' : 'outline'}
                size="sm"
                className="mt-4"
                onClick={() => setUseCobaltGlass(!useCobaltGlass)}
              >
                <Glasses className="mr-2 h-4 w-4" />
                Use Cobalt Glass
              </Button>
            </div>

            {/* Answer Options */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Identify the Metal Ion</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(METAL_IONS) as MetalKey[]).map((metal) => {
                    const info = METAL_IONS[metal];
                    const isCorrect = showResult && metal === testMetal;
                    const isWrong = showResult && metal === userGuess && metal !== testMetal;

                    return (
                      <Button
                        key={metal}
                        variant={isCorrect ? 'default' : isWrong ? 'destructive' : 'outline'}
                        className={`flex items-center justify-start gap-2 ${isCorrect ? 'bg-green-600' : ''}`}
                        onClick={() => !showResult && checkGuess(metal)}
                        disabled={showResult}
                      >
                        {showResult && isCorrect && <CheckCircle2 className="h-4 w-4" />}
                        {showResult && isWrong && <XCircle className="h-4 w-4" />}
                        <span>
                          {info.symbol} - {info.name}
                        </span>
                      </Button>
                    );
                  })}
                </div>

                {showResult && testMetal && (
                  <div
                    className={`mt-4 p-3 rounded-lg ${
                      userGuess === testMetal
                        ? 'bg-green-50 dark:bg-green-950/30'
                        : 'bg-red-50 dark:bg-red-950/30'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {userGuess === testMetal ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                          <span className="font-semibold text-green-700 dark:text-green-400">Correct!</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-5 w-5 text-red-600" />
                          <span className="font-semibold text-red-700 dark:text-red-400">
                            Incorrect. It was {METAL_IONS[testMetal].name}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-sm">
                      <strong>Flame Color:</strong> {METAL_IONS[testMetal].flameColorName}
                    </p>
                    <p className="text-sm">
                      <strong>Wavelength:</strong> {METAL_IONS[testMetal].wavelength}
                    </p>
                    <Button className="mt-3 w-full" onClick={startTest}>
                      Next Test
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Question Mode */}
      {mode === 'question' && (
        <div className="space-y-4">
          {/* Score */}
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="py-1 px-3">
              Score: {questionScore.correct}/{questionScore.total}
            </Badge>
            <div className="flex gap-2">
              {FLAME_TEST_QUESTIONS.map((_, idx) => (
                <Button
                  key={idx}
                  size="sm"
                  variant={currentQuestion === idx ? 'default' : 'outline'}
                  onClick={() => {
                    setCurrentQuestion(idx);
                    setSelectedAnswer(null);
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
                  Question {currentQuestion + 1} ({FLAME_TEST_QUESTIONS[currentQuestion].year})
                </CardTitle>
                <Badge
                  variant={
                    FLAME_TEST_QUESTIONS[currentQuestion].difficulty === 'hard'
                      ? 'destructive'
                      : FLAME_TEST_QUESTIONS[currentQuestion].difficulty === 'medium'
                        ? 'default'
                        : 'secondary'
                  }
                >
                  {FLAME_TEST_QUESTIONS[currentQuestion].difficulty}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-relaxed">{FLAME_TEST_QUESTIONS[currentQuestion].question}</p>

              {/* Options */}
              <div className="grid gap-2">
                {FLAME_TEST_QUESTIONS[currentQuestion].options.map((option) => {
                  const isCorrect =
                    showExplanation && option === FLAME_TEST_QUESTIONS[currentQuestion].correctAnswer;
                  const isWrong =
                    showExplanation &&
                    option === selectedAnswer &&
                    option !== FLAME_TEST_QUESTIONS[currentQuestion].correctAnswer;

                  return (
                    <Button
                      key={option}
                      variant={isCorrect ? 'default' : isWrong ? 'destructive' : 'outline'}
                      className={`justify-start ${isCorrect ? 'bg-green-600' : ''}`}
                      onClick={() => !showExplanation && checkQuestionAnswer(option)}
                      disabled={showExplanation}
                    >
                      {showExplanation && isCorrect && <CheckCircle2 className="mr-2 h-4 w-4" />}
                      {showExplanation && isWrong && <XCircle className="mr-2 h-4 w-4" />}
                      {option}
                    </Button>
                  );
                })}
              </div>

              {/* Explanation */}
              {showExplanation && (
                <div className="rounded-lg border bg-muted/50 p-4">
                  <p className="font-semibold mb-2">Explanation:</p>
                  <p className="text-sm">{FLAME_TEST_QUESTIONS[currentQuestion].explanation}</p>
                </div>
              )}

              {/* Next Question */}
              {showExplanation && currentQuestion < FLAME_TEST_QUESTIONS.length - 1 && (
                <Button className="w-full" onClick={nextQuestion}>
                  Next Question
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Flame Color Reference */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Flame Color Reference</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
            {(Object.keys(METAL_IONS) as MetalKey[]).map((metal) => {
              const info = METAL_IONS[metal];
              return (
                <div key={metal} className="flex flex-col items-center p-2 rounded-lg bg-muted/50">
                  <div
                    className="h-8 w-8 rounded-full border-2 shadow-lg"
                    style={{ backgroundColor: info.flameColor, boxShadow: `0 0 10px ${info.flameColor}` }}
                  />
                  <span className="text-xs font-medium mt-1">{info.symbol}</span>
                  <span className="text-[10px] text-muted-foreground">{info.flameColorName}</span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Instructions */}
      <details className="rounded-lg border p-3">
        <summary className="cursor-pointer font-medium">How to Perform Flame Test</summary>
        <ol className="mt-3 list-inside list-decimal space-y-1 text-sm text-muted-foreground">
          <li>Clean the platinum/nichrome wire by dipping in conc. HCl and heating until no color appears</li>
          <li>Dip the clean wire into the metal salt solution</li>
          <li>Introduce the wire into the non-luminous (blue) part of the Bunsen flame</li>
          <li>Observe the flame color - it may be brief, so observe quickly</li>
          <li>For potassium, use blue cobalt glass to filter out sodium&apos;s yellow interference</li>
          <li>Clean the wire thoroughly before testing another sample</li>
        </ol>
      </details>
    </div>
  );
}
