'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Beaker,
  RotateCcw,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ChevronRight,
  FlaskConical,
  Droplets,
  Plus
} from 'lucide-react';

// Cation database with tests and reactions
const CATIONS = {
  'Fe2+': {
    name: 'Iron(II) / Ferrous',
    symbol: 'Fe²⁺',
    solutionColor: '#90EE90', // Pale green
    group: 'd-Block',
    tests: {
      NaOH: {
        observation: 'Dirty green precipitate (turns brown on standing)',
        precipitateColor: '#556B2F',
        equation: 'Fe²⁺ + 2OH⁻ → Fe(OH)₂ (green)',
        secondary: 'On standing: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃ (brown)'
      },
      'K3FeCN6': {
        observation: "Dark blue precipitate (Turnbull's blue)",
        precipitateColor: '#000080',
        equation: '3Fe²⁺ + 2[Fe(CN)₆]³⁻ → Fe₃[Fe(CN)₆]₂'
      },
      KSCN: {
        observation: 'No significant color change',
        solutionColor: '#90EE90'
      },
      NH3: {
        observation: 'Dirty green precipitate, insoluble in excess',
        precipitateColor: '#556B2F'
      }
    }
  },
  'Fe3+': {
    name: 'Iron(III) / Ferric',
    symbol: 'Fe³⁺',
    solutionColor: '#DAA520', // Yellow-brown
    group: 'd-Block',
    tests: {
      NaOH: {
        observation: 'Reddish-brown precipitate',
        precipitateColor: '#8B4513',
        equation: 'Fe³⁺ + 3OH⁻ → Fe(OH)₃'
      },
      'K4FeCN6': {
        observation: 'Prussian blue precipitate',
        precipitateColor: '#000080',
        equation: '4Fe³⁺ + 3[Fe(CN)₆]⁴⁻ → Fe₄[Fe(CN)₆]₃'
      },
      KSCN: {
        observation: 'Blood red color',
        solutionColor: '#8B0000',
        equation: 'Fe³⁺ + SCN⁻ → [Fe(SCN)]²⁺'
      },
      NH3: {
        observation: 'Reddish-brown precipitate, insoluble in excess',
        precipitateColor: '#8B4513'
      }
    }
  },
  'Cu2+': {
    name: 'Copper(II) / Cupric',
    symbol: 'Cu²⁺',
    solutionColor: '#4169E1', // Blue
    group: 'd-Block',
    tests: {
      NaOH: {
        observation: 'Light blue precipitate (turns black on heating)',
        precipitateColor: '#87CEEB',
        equation: 'Cu²⁺ + 2OH⁻ → Cu(OH)₂'
      },
      'K4FeCN6': {
        observation: 'Chocolate brown precipitate',
        precipitateColor: '#8B4513',
        equation: '2Cu²⁺ + [Fe(CN)₆]⁴⁻ → Cu₂[Fe(CN)₆]'
      },
      NH3: {
        observation: 'Light blue precipitate → Deep blue-violet solution in excess',
        solutionColor: '#4B0082',
        equation: 'Cu(OH)₂ + 4NH₃ → [Cu(NH₃)₄]²⁺ + 2OH⁻'
      }
    }
  },
  'Zn2+': {
    name: 'Zinc',
    symbol: 'Zn²⁺',
    solutionColor: '#FAFAFA', // Colorless
    group: 'd-Block',
    tests: {
      NaOH: {
        observation: 'White gelatinous precipitate, soluble in excess',
        precipitateColor: '#F5F5F5',
        equation: 'Zn²⁺ + 2OH⁻ → Zn(OH)₂ → [Zn(OH)₄]²⁻ (in excess)'
      },
      'Na2S': {
        observation: 'White precipitate',
        precipitateColor: '#FFFAFA',
        equation: 'Zn²⁺ + S²⁻ → ZnS'
      },
      NH3: {
        observation: 'White precipitate, soluble in excess',
        solutionColor: '#FAFAFA',
        equation: 'Zn(OH)₂ + 4NH₃ → [Zn(NH₃)₄]²⁺ + 2OH⁻'
      }
    }
  },
  'Pb2+': {
    name: 'Lead(II)',
    symbol: 'Pb²⁺',
    solutionColor: '#FAFAFA', // Colorless
    group: 'Heavy Metal',
    tests: {
      NaOH: {
        observation: 'White precipitate, soluble in excess',
        precipitateColor: '#F5F5F5',
        equation: 'Pb²⁺ + 2OH⁻ → Pb(OH)₂ → [Pb(OH)₄]²⁻ (in excess)'
      },
      HCl: {
        observation: 'White precipitate (soluble in hot water)',
        precipitateColor: '#FFFAFA',
        equation: 'Pb²⁺ + 2Cl⁻ → PbCl₂'
      },
      KI: {
        observation: 'Bright yellow precipitate',
        precipitateColor: '#FFD700',
        equation: 'Pb²⁺ + 2I⁻ → PbI₂'
      },
      'K2CrO4': {
        observation: 'Yellow precipitate',
        precipitateColor: '#FFD700',
        equation: 'Pb²⁺ + CrO₄²⁻ → PbCrO₄'
      }
    }
  }
};

// Reagent database
const REAGENTS = {
  NaOH: { name: 'Sodium Hydroxide', formula: 'NaOH', color: '#FAFAFA' },
  HCl: { name: 'Hydrochloric Acid', formula: 'HCl', color: '#FAFAFA' },
  'K4FeCN6': { name: 'Potassium Ferrocyanide', formula: 'K₄[Fe(CN)₆]', color: '#FFFACD' },
  'K3FeCN6': { name: 'Potassium Ferricyanide', formula: 'K₃[Fe(CN)₆]', color: '#FF6347' },
  KSCN: { name: 'Potassium Thiocyanate', formula: 'KSCN', color: '#FAFAFA' },
  NH3: { name: 'Ammonia Solution', formula: 'NH₃', color: '#FAFAFA' },
  'Na2S': { name: 'Sodium Sulfide', formula: 'Na₂S', color: '#FAFAFA' },
  KI: { name: 'Potassium Iodide', formula: 'KI', color: '#FAFAFA' },
  'K2CrO4': { name: 'Potassium Chromate', formula: 'K₂CrO₄', color: '#FFD700' }
};

type CationKey = keyof typeof CATIONS;
type ReagentKey = keyof typeof REAGENTS;

// Questions
const QA_QUESTIONS = [
  {
    id: 'qa1',
    year: 2023,
    question: 'A solution gives a blood red color with KSCN and a Prussian blue precipitate with K₄[Fe(CN)₆]. Identify the cation.',
    options: ['Fe²⁺', 'Fe³⁺', 'Cu²⁺', 'Pb²⁺'],
    correctAnswer: 'Fe³⁺',
    explanation: 'Fe³⁺ gives blood red with KSCN ([Fe(SCN)]²⁺) and Prussian blue with K₄[Fe(CN)₆] (Fe₄[Fe(CN)₆]₃). Fe²⁺ would not give blood red with KSCN.',
    difficulty: 'medium'
  },
  {
    id: 'qa2',
    year: 2022,
    question: 'A blue solution gives a chocolate brown precipitate with K₄[Fe(CN)₆] and a deep blue-violet solution with excess NH₃. Identify the cation.',
    options: ['Fe²⁺', 'Fe³⁺', 'Cu²⁺', 'Zn²⁺'],
    correctAnswer: 'Cu²⁺',
    explanation: 'Cu²⁺ gives a blue solution, chocolate brown precipitate with K₄[Fe(CN)₆], and deep blue [Cu(NH₃)₄]²⁺ complex with excess NH₃.',
    difficulty: 'medium'
  },
  {
    id: 'qa3',
    year: 2021,
    question: 'A colorless solution gives a white precipitate with NaOH that dissolves in excess NaOH. Adding KI produces a bright yellow precipitate. Identify the cation.',
    options: ['Zn²⁺', 'Pb²⁺', 'Al³⁺', 'Mg²⁺'],
    correctAnswer: 'Pb²⁺',
    explanation: 'Pb²⁺ forms Pb(OH)₂ (white) with NaOH, which dissolves in excess to form [Pb(OH)₄]²⁻. The bright yellow precipitate with KI is PbI₂.',
    difficulty: 'hard'
  },
  {
    id: 'qa4',
    year: 2020,
    question: 'What is the difference between Turnbull\'s blue and Prussian blue?',
    options: [
      'They are the same compound',
      'Turnbull\'s blue is from Fe²⁺ + K₃[Fe(CN)₆], Prussian blue is from Fe³⁺ + K₄[Fe(CN)₆]',
      'Turnbull\'s blue is darker',
      'They have different colors'
    ],
    correctAnswer: 'Turnbull\'s blue is from Fe²⁺ + K₃[Fe(CN)₆], Prussian blue is from Fe³⁺ + K₄[Fe(CN)₆]',
    explanation: 'Turnbull\'s blue: Fe²⁺ + K₃[Fe(CN)₆] → Fe₃[Fe(CN)₆]₂. Prussian blue: Fe³⁺ + K₄[Fe(CN)₆] → Fe₄[Fe(CN)₆]₃. Modern research shows they are actually the same compound.',
    difficulty: 'hard'
  }
];

export function QualitativeAnalysis() {
  const [mode, setMode] = useState<'learn' | 'test' | 'question'>('learn');

  // Learn mode
  const [selectedCation, setSelectedCation] = useState<CationKey | null>(null);
  const [addedReagents, setAddedReagents] = useState<ReagentKey[]>([]);
  const [currentColor, setCurrentColor] = useState('#FAFAFA');
  const [hasPrecipitate, setHasPrecipitate] = useState(false);
  const [precipitateColor, setPrecipitateColor] = useState('#FAFAFA');
  const [observations, setObservations] = useState<string[]>([]);

  // Test mode
  const [unknownCation, setUnknownCation] = useState<CationKey | null>(null);
  const [userGuess, setUserGuess] = useState<CationKey | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [testScore, setTestScore] = useState({ correct: 0, total: 0 });

  // Question mode
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [questionScore, setQuestionScore] = useState({ correct: 0, total: 0 });

  // Add reagent
  const addReagent = (reagent: ReagentKey) => {
    if (!selectedCation) return;

    const cation = CATIONS[selectedCation];
    const test = cation.tests[reagent as keyof typeof cation.tests];

    if (!test) {
      setObservations([...observations, `No reaction with ${REAGENTS[reagent].name}`]);
      return;
    }

    setAddedReagents([...addedReagents, reagent]);

    const testResult = test as { observation: string; precipitateColor?: string; solutionColor?: string; equation?: string };

    if (testResult.precipitateColor) {
      setHasPrecipitate(true);
      setPrecipitateColor(testResult.precipitateColor);
      setObservations([...observations, testResult.observation]);
    } else if (testResult.solutionColor) {
      setCurrentColor(testResult.solutionColor);
      setHasPrecipitate(false);
      setObservations([...observations, testResult.observation]);
    } else {
      setObservations([...observations, testResult.observation]);
    }
  };

  // Reset
  const handleReset = () => {
    setSelectedCation(null);
    setAddedReagents([]);
    setCurrentColor('#FAFAFA');
    setHasPrecipitate(false);
    setPrecipitateColor('#FAFAFA');
    setObservations([]);
  };

  // Start test
  const startTest = () => {
    const cations = Object.keys(CATIONS) as CationKey[];
    const random = cations[Math.floor(Math.random() * cations.length)];
    setUnknownCation(random);
    setCurrentColor(CATIONS[random].solutionColor);
    setAddedReagents([]);
    setHasPrecipitate(false);
    setObservations([]);
    setUserGuess(null);
    setShowAnswer(false);
  };

  // Add reagent in test mode
  const addReagentTest = (reagent: ReagentKey) => {
    if (!unknownCation) return;

    const cation = CATIONS[unknownCation];
    const test = cation.tests[reagent as keyof typeof cation.tests];

    setAddedReagents([...addedReagents, reagent]);

    if (!test) {
      setObservations([...observations, `No reaction with ${REAGENTS[reagent].name}`]);
      return;
    }

    const testResult = test as { observation: string; precipitateColor?: string; solutionColor?: string; equation?: string };

    if (testResult.precipitateColor) {
      setHasPrecipitate(true);
      setPrecipitateColor(testResult.precipitateColor);
      setObservations([...observations, testResult.observation]);
    } else if (testResult.solutionColor) {
      setCurrentColor(testResult.solutionColor);
      setHasPrecipitate(false);
      setObservations([...observations, testResult.observation]);
    } else {
      setObservations([...observations, testResult.observation]);
    }
  };

  // Check guess
  const checkGuess = (guess: CationKey) => {
    setUserGuess(guess);
    setShowAnswer(true);
    setTestScore((prev) => ({
      correct: prev.correct + (guess === unknownCation ? 1 : 0),
      total: prev.total + 1
    }));
  };

  // Check question
  const checkQuestionAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    setShowExplanation(true);
    const isCorrect = answer === QA_QUESTIONS[currentQuestion].correctAnswer;
    setQuestionScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1
    }));
  };

  return (
    <div className="w-full space-y-4">
      {/* Mode Tabs */}
      <div className="flex gap-2 border-b pb-2">
        <Button
          variant={mode === 'learn' ? 'default' : 'outline'}
          size="sm"
          onClick={() => { setMode('learn'); handleReset(); }}
        >
          <Beaker className="mr-2 h-4 w-4" />
          Learn Tests
        </Button>
        <Button
          variant={mode === 'test' ? 'default' : 'outline'}
          size="sm"
          onClick={() => { setMode('test'); startTest(); }}
        >
          <FlaskConical className="mr-2 h-4 w-4" />
          Identify Unknown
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
          {/* Cation Selection */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Select Cation to Test</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {(Object.keys(CATIONS) as CationKey[]).map((cation) => {
                  const info = CATIONS[cation];
                  return (
                    <Button
                      key={cation}
                      variant={selectedCation === cation ? 'default' : 'outline'}
                      className="flex flex-col h-auto py-2"
                      onClick={() => {
                        setSelectedCation(cation);
                        setCurrentColor(info.solutionColor);
                        setAddedReagents([]);
                        setHasPrecipitate(false);
                        setObservations([]);
                      }}
                    >
                      <div
                        className="h-4 w-4 rounded-full mb-1 border-2"
                        style={{ backgroundColor: info.solutionColor }}
                      />
                      <span className="text-xs font-bold">{info.symbol}</span>
                      <span className="text-[10px] text-muted-foreground">{info.name}</span>
                    </Button>
                  );
                })}
              </div>

              {selectedCation && (
                <div className="mt-4 space-y-3">
                  <p className="font-semibold">Add Reagent:</p>
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(CATIONS[selectedCation].tests).map((reagent) => (
                      <Button
                        key={reagent}
                        size="sm"
                        variant={addedReagents.includes(reagent as ReagentKey) ? 'secondary' : 'outline'}
                        onClick={() => addReagent(reagent as ReagentKey)}
                        disabled={addedReagents.includes(reagent as ReagentKey)}
                      >
                        <Droplets className="mr-1 h-3 w-3" />
                        {REAGENTS[reagent as ReagentKey]?.formula || reagent}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Test Tube Visualization */}
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="relative">
                {/* Test tube */}
                <svg width="120" height="250" viewBox="0 0 120 250">
                  <defs>
                    <linearGradient id="tubeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#e0e7ff" stopOpacity="0.3" />
                      <stop offset="50%" stopColor="#c7d2fe" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0.3" />
                    </linearGradient>
                  </defs>

                  {/* Tube body */}
                  <path
                    d="M 30 20 L 30 180 Q 30 220 60 220 Q 90 220 90 180 L 90 20"
                    fill="url(#tubeGrad)"
                    stroke="#94a3b8"
                    strokeWidth="2"
                  />

                  {/* Solution */}
                  <path
                    d="M 33 80 L 33 178 Q 33 215 60 215 Q 87 215 87 178 L 87 80"
                    fill={currentColor}
                    opacity="0.8"
                  />

                  {/* Precipitate at bottom */}
                  {hasPrecipitate && (
                    <path
                      d="M 35 190 Q 35 212 60 212 Q 85 212 85 190 L 85 180 L 35 180 Z"
                      fill={precipitateColor}
                      opacity="0.9"
                    />
                  )}

                  {/* Tube rim */}
                  <ellipse cx="60" cy="20" rx="32" ry="8" fill="url(#tubeGrad)" stroke="#94a3b8" strokeWidth="1" />
                </svg>
              </div>
            </div>

            {/* Observations */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">Observations</CardTitle>
                  <Button size="sm" variant="ghost" onClick={handleReset}>
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {observations.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Add reagents to see observations</p>
                ) : (
                  <ul className="space-y-2">
                    {observations.map((obs, idx) => (
                      <li key={idx} className="text-sm flex items-start gap-2">
                        <Plus className="h-4 w-4 mt-0.5 text-muted-foreground" />
                        {obs}
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>

            {/* Equations */}
            {selectedCation && addedReagents.length > 0 && (
              <Card className="bg-muted/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Chemical Equations</CardTitle>
                </CardHeader>
                <CardContent>
                  {addedReagents.map((reagent) => {
                    const test = CATIONS[selectedCation].tests[reagent as keyof typeof CATIONS[typeof selectedCation]['tests']];
                    if (!test || !('equation' in test)) return null;
                    return (
                      <div key={reagent} className="text-xs font-mono mb-1">
                        {test.equation}
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* Test Mode */}
      {mode === 'test' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="py-1 px-3">
              Score: {testScore.correct}/{testScore.total}
            </Badge>
            <Button variant="outline" size="sm" onClick={startTest}>
              <RotateCcw className="mr-2 h-4 w-4" />
              New Sample
            </Button>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Test Tube and Reagents */}
            <div className="space-y-4">
              <div className="flex justify-center">
                <svg width="120" height="250" viewBox="0 0 120 250">
                  <defs>
                    <linearGradient id="tubeGradTest" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#e0e7ff" stopOpacity="0.3" />
                      <stop offset="50%" stopColor="#c7d2fe" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0.3" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M 30 20 L 30 180 Q 30 220 60 220 Q 90 220 90 180 L 90 20"
                    fill="url(#tubeGradTest)"
                    stroke="#94a3b8"
                    strokeWidth="2"
                  />

                  <path
                    d="M 33 80 L 33 178 Q 33 215 60 215 Q 87 215 87 178 L 87 80"
                    fill={currentColor}
                    opacity="0.8"
                  />

                  {hasPrecipitate && (
                    <path
                      d="M 35 190 Q 35 212 60 212 Q 85 212 85 190 L 85 180 L 35 180 Z"
                      fill={precipitateColor}
                      opacity="0.9"
                    />
                  )}

                  <ellipse cx="60" cy="20" rx="32" ry="8" fill="url(#tubeGradTest)" stroke="#94a3b8" strokeWidth="1" />

                  <text x="60" y="250" textAnchor="middle" fontSize="12" fill="#64748b">Unknown Sample</text>
                </svg>
              </div>

              {/* Reagents */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Add Reagents</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {(Object.keys(REAGENTS) as ReagentKey[]).map((reagent) => (
                      <Button
                        key={reagent}
                        size="sm"
                        variant={addedReagents.includes(reagent) ? 'secondary' : 'outline'}
                        onClick={() => addReagentTest(reagent)}
                        disabled={addedReagents.includes(reagent) || showAnswer}
                      >
                        <Droplets className="mr-1 h-3 w-3" />
                        {REAGENTS[reagent].formula}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Observations */}
              {observations.length > 0 && (
                <Card className="bg-muted/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Observations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-1">
                      {observations.map((obs, idx) => (
                        <li key={idx} className="text-xs">{obs}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Identification */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Identify the Cation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(CATIONS) as CationKey[]).map((cation) => {
                    const isCorrect = showAnswer && cation === unknownCation;
                    const isWrong = showAnswer && cation === userGuess && cation !== unknownCation;

                    return (
                      <Button
                        key={cation}
                        variant={isCorrect ? 'default' : isWrong ? 'destructive' : 'outline'}
                        className={`justify-start ${isCorrect ? 'bg-green-600' : ''}`}
                        onClick={() => !showAnswer && checkGuess(cation)}
                        disabled={showAnswer}
                      >
                        {showAnswer && isCorrect && <CheckCircle2 className="mr-2 h-4 w-4" />}
                        {showAnswer && isWrong && <XCircle className="mr-2 h-4 w-4" />}
                        {CATIONS[cation].symbol}
                      </Button>
                    );
                  })}
                </div>

                {showAnswer && unknownCation && (
                  <div className={`mt-4 p-3 rounded-lg ${
                    userGuess === unknownCation ? 'bg-green-50 dark:bg-green-950/30' : 'bg-red-50 dark:bg-red-950/30'
                  }`}>
                    <div className="flex items-center gap-2 mb-2">
                      {userGuess === unknownCation ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                          <span className="font-semibold text-green-700 dark:text-green-400">Correct!</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-5 w-5 text-red-600" />
                          <span className="font-semibold text-red-700 dark:text-red-400">
                            Incorrect. It was {CATIONS[unknownCation].symbol}
                          </span>
                        </>
                      )}
                    </div>
                    <Button className="mt-2 w-full" onClick={startTest}>
                      Try Another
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
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="py-1 px-3">
              Score: {questionScore.correct}/{questionScore.total}
            </Badge>
            <div className="flex gap-2">
              {QA_QUESTIONS.map((_, idx) => (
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

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">
                  Question {currentQuestion + 1} ({QA_QUESTIONS[currentQuestion].year})
                </CardTitle>
                <Badge
                  variant={
                    QA_QUESTIONS[currentQuestion].difficulty === 'hard'
                      ? 'destructive'
                      : QA_QUESTIONS[currentQuestion].difficulty === 'medium'
                        ? 'default'
                        : 'secondary'
                  }
                >
                  {QA_QUESTIONS[currentQuestion].difficulty}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-relaxed">{QA_QUESTIONS[currentQuestion].question}</p>

              <div className="grid gap-2">
                {QA_QUESTIONS[currentQuestion].options.map((option) => {
                  const isCorrect = showExplanation && option === QA_QUESTIONS[currentQuestion].correctAnswer;
                  const isWrong = showExplanation && option === selectedAnswer && option !== QA_QUESTIONS[currentQuestion].correctAnswer;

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

              {showExplanation && (
                <div className="rounded-lg border bg-muted/50 p-4">
                  <p className="font-semibold mb-2">Explanation:</p>
                  <p className="text-sm">{QA_QUESTIONS[currentQuestion].explanation}</p>
                </div>
              )}

              {showExplanation && currentQuestion < QA_QUESTIONS.length - 1 && (
                <Button
                  className="w-full"
                  onClick={() => {
                    setCurrentQuestion(currentQuestion + 1);
                    setSelectedAnswer(null);
                    setShowExplanation(false);
                  }}
                >
                  Next Question
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Reference Table */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Quick Reference</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b">
                  <th className="px-2 py-1 text-left">Ion</th>
                  <th className="px-2 py-1 text-left">Color</th>
                  <th className="px-2 py-1 text-left">NaOH</th>
                  <th className="px-2 py-1 text-left">NH₃ (excess)</th>
                </tr>
              </thead>
              <tbody>
                {(Object.keys(CATIONS) as CationKey[]).slice(0, 4).map((cation) => {
                  const info = CATIONS[cation];
                  const naohTest = info.tests.NaOH as { observation: string } | undefined;
                  const nh3Test = 'NH3' in info.tests ? (info.tests as { NH3?: { observation: string } }).NH3 : undefined;
                  return (
                    <tr key={cation} className="border-b">
                      <td className="px-2 py-1 font-mono">{info.symbol}</td>
                      <td className="px-2 py-1">
                        <div className="flex items-center gap-1">
                          <div className="h-3 w-3 rounded-full border" style={{ backgroundColor: info.solutionColor }} />
                          <span>{info.solutionColor === '#FAFAFA' ? 'Colorless' : ''}</span>
                        </div>
                      </td>
                      <td className="px-2 py-1">{naohTest?.observation.split('(')[0]}</td>
                      <td className="px-2 py-1">{nh3Test?.observation.split('→')[1] || nh3Test?.observation.split(',')[0] || '-'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
