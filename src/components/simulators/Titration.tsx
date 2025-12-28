'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  RotateCcw,
  Droplet,
  Plus,
  Trash2,
  Play,
  Pause,
  ChevronRight,
  Beaker,
  FlaskConical,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Calculator
} from 'lucide-react';

// Chemical solution database with accurate colors
const CHEMICALS = {
  // Acids
  HCl: {
    name: 'Hydrochloric Acid',
    formula: 'HCl',
    color: '#FAFAFA', // Nearly colorless
    type: 'acid',
    molarMass: 36.46
  },
  H2SO4: {
    name: 'Sulfuric Acid',
    formula: 'H₂SO₄',
    color: '#FAFAFA',
    type: 'acid',
    molarMass: 98.079
  },
  HNO3: {
    name: 'Nitric Acid',
    formula: 'HNO₃',
    color: '#FAFAFA',
    type: 'acid',
    molarMass: 63.01
  },
  H2C2O4: {
    name: 'Oxalic Acid',
    formula: 'H₂C₂O₄',
    color: '#FAFAFA',
    type: 'acid',
    molarMass: 90.03
  },
  // Bases
  NaOH: {
    name: 'Sodium Hydroxide',
    formula: 'NaOH',
    color: '#FAFAFA',
    type: 'base',
    molarMass: 40.0
  },
  KOH: {
    name: 'Potassium Hydroxide',
    formula: 'KOH',
    color: '#FAFAFA',
    type: 'base',
    molarMass: 56.11
  },
  // Oxidizing agents
  KMnO4: {
    name: 'Potassium Permanganate',
    formula: 'KMnO₄',
    color: '#8B008B', // Deep purple
    type: 'oxidizer',
    molarMass: 158.034
  },
  // Reducing agents
  FeSO4: {
    name: 'Ferrous Sulfate',
    formula: 'FeSO₄',
    color: '#90EE90', // Pale green
    type: 'reducer',
    molarMass: 151.908
  },
  Na2S2O3: {
    name: 'Sodium Thiosulfate',
    formula: 'Na₂S₂O₃',
    color: '#FAFAFA',
    type: 'reducer',
    molarMass: 158.11
  }
};

// Indicator database with accurate pH-dependent colors
const INDICATORS = {
  phenolphthalein: {
    name: 'Phenolphthalein',
    acidColor: '#FAFAFA', // Colorless
    neutralColor: '#FFE4E1', // Very light pink
    baseColor: '#FF1493', // Deep pink/magenta
    transitionStart: 8.2,
    transitionEnd: 10.0
  },
  'methyl-orange': {
    name: 'Methyl Orange',
    acidColor: '#FF4500', // Red-orange
    neutralColor: '#FFA500', // Orange
    baseColor: '#FFD700', // Yellow
    transitionStart: 3.1,
    transitionEnd: 4.4
  },
  'bromothymol-blue': {
    name: 'Bromothymol Blue',
    acidColor: '#FFD700', // Yellow
    neutralColor: '#228B22', // Green
    baseColor: '#0000CD', // Blue
    transitionStart: 6.0,
    transitionEnd: 7.6
  },
  starch: {
    name: 'Starch (for I₂)',
    acidColor: '#000080', // Dark blue with I2
    neutralColor: '#FAFAFA',
    baseColor: '#FAFAFA',
    transitionStart: 0,
    transitionEnd: 0
  }
};

// Titration types with reactions
const TITRATION_TYPES = {
  'acid-base': {
    name: 'Acid-Base Titration',
    buretteOptions: ['HCl', 'H2SO4', 'HNO3'],
    flaskOptions: ['NaOH', 'KOH'],
    indicatorOptions: ['phenolphthalein', 'methyl-orange', 'bromothymol-blue'],
    moleRatio: { burette: 1, flask: 1 }, // HCl:NaOH = 1:1
    getReaction: (burette: string, flask: string) =>
      `${burette} + ${flask} → NaCl + H₂O`
  },
  'redox-kmno4': {
    name: 'Redox: KMnO₄ vs Oxalic Acid',
    buretteOptions: ['KMnO4'],
    flaskOptions: ['H2C2O4'],
    indicatorOptions: [], // Self-indicating
    moleRatio: { burette: 2, flask: 5 }, // 2KMnO4 : 5H2C2O4
    getReaction: () =>
      '2KMnO₄ + 5H₂C₂O₄ + 3H₂SO₄ → 2MnSO₄ + K₂SO₄ + 10CO₂ + 8H₂O'
  },
  'redox-feso4': {
    name: 'Redox: KMnO₄ vs FeSO₄',
    buretteOptions: ['KMnO4'],
    flaskOptions: ['FeSO4'],
    indicatorOptions: [],
    moleRatio: { burette: 1, flask: 5 }, // 1KMnO4 : 5FeSO4
    getReaction: () =>
      'KMnO₄ + 5FeSO₄ + 4H₂SO₄ → MnSO₄ + K₂SO₄ + 5Fe₂(SO₄)₃ + 4H₂O'
  }
};

// Past paper questions for titration
const TITRATION_QUESTIONS = [
  {
    id: 'q1',
    year: 2023,
    question:
      '25.0 mL of NaOH solution of unknown concentration was titrated against 0.1 M HCl. The average titre value was 22.50 mL. Calculate the concentration of NaOH.',
    buretteChemical: 'HCl',
    buretteConc: 0.1,
    flaskChemical: 'NaOH',
    flaskVolume: 25.0,
    expectedTitre: 22.5,
    answer: 0.09,
    unit: 'M',
    explanation: `Using n₁V₁ = n₂V₂ (for 1:1 ratio)
C(NaOH) × 25.0 = 0.1 × 22.5
C(NaOH) = (0.1 × 22.5) / 25.0 = 0.09 M`,
    difficulty: 'medium'
  },
  {
    id: 'q2',
    year: 2022,
    question:
      '20.0 mL of 0.05 M H₂C₂O₄ was titrated with KMnO₄ solution. If 16.0 mL of KMnO₄ was required, calculate the concentration of KMnO₄. (Mole ratio KMnO₄:H₂C₂O₄ = 2:5)',
    buretteChemical: 'KMnO4',
    flaskChemical: 'H2C2O4',
    flaskConc: 0.05,
    flaskVolume: 20.0,
    expectedTitre: 16.0,
    answer: 0.025,
    unit: 'M',
    explanation: `n(H₂C₂O₄) = 0.05 × 20.0/1000 = 0.001 mol
n(KMnO₄) = (2/5) × 0.001 = 0.0004 mol
C(KMnO₄) = 0.0004 / (16.0/1000) = 0.025 M`,
    difficulty: 'hard'
  },
  {
    id: 'q3',
    year: 2021,
    question:
      'A student performs an acid-base titration. The burette contains 0.15 M HCl. If 20.0 mL of NaOH required 24.0 mL of HCl for neutralization, find the concentration of NaOH.',
    buretteChemical: 'HCl',
    buretteConc: 0.15,
    flaskChemical: 'NaOH',
    flaskVolume: 20.0,
    expectedTitre: 24.0,
    answer: 0.18,
    unit: 'M',
    explanation: `For 1:1 ratio: n(HCl) = n(NaOH)
0.15 × 24.0/1000 = C(NaOH) × 20.0/1000
C(NaOH) = (0.15 × 24.0) / 20.0 = 0.18 M`,
    difficulty: 'medium'
  },
  {
    id: 'q4',
    year: 2020,
    question:
      'In a titration, 25.0 mL of H₂SO₄ was neutralized by 30.0 mL of 0.1 M NaOH. Calculate the concentration of H₂SO₄. (H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O)',
    buretteChemical: 'NaOH',
    buretteConc: 0.1,
    flaskChemical: 'H2SO4',
    flaskVolume: 25.0,
    expectedTitre: 30.0,
    answer: 0.06,
    unit: 'M',
    explanation: `n(NaOH) = 0.1 × 30.0/1000 = 0.003 mol
n(H₂SO₄) = n(NaOH)/2 = 0.0015 mol (1:2 ratio)
C(H₂SO₄) = 0.0015 / (25.0/1000) = 0.06 M`,
    difficulty: 'hard'
  }
];

interface TitrationReading {
  trial: number;
  initial: number;
  final: number;
  volume: number;
}

type TitrationType = 'acid-base' | 'redox-kmno4' | 'redox-feso4';
type IndicatorType = 'phenolphthalein' | 'methyl-orange' | 'bromothymol-blue' | 'starch';

export function Titration() {
  // Mode: preparation or titration or question
  const [mode, setMode] = useState<'preparation' | 'titration' | 'question'>('preparation');

  // Titration type
  const [titrationType, setTitrationType] = useState<TitrationType>('acid-base');

  // Solution preparation
  const [buretteChemical, setBuretteChemical] = useState('HCl');
  const [buretteConcentration, setBuretteConcentration] = useState(0.1);
  const [flaskChemical, setFlaskChemical] = useState('NaOH');
  const [flaskConcentration, setFlaskConcentration] = useState(0.1);
  const [flaskVolume, setFlaskVolume] = useState(25);
  const [indicator, setIndicator] = useState<IndicatorType>('phenolphthalein');

  // Titration state
  const [buretteLevel, setBuretteLevel] = useState(0);
  const [flaskColor, setFlaskColor] = useState('#FF1493');
  const [isDropping, setIsDropping] = useState(false);
  const [dropRate, setDropRate] = useState(1);
  const [readings, setReadings] = useState<TitrationReading[]>([]);
  const [initialReading, setInitialReading] = useState(0);
  const [endpointReached, setEndpointReached] = useState(false);
  const [showEndpointFlash, setShowEndpointFlash] = useState(false);

  // Question mode
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showExplanation, setShowExplanation] = useState(false);
  const [questionResult, setQuestionResult] = useState<'correct' | 'incorrect' | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const animationRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  // Calculate endpoint volume based on stoichiometry
  const calculateEndpointVolume = useCallback(() => {
    const titrationConfig = TITRATION_TYPES[titrationType];
    const moleRatio = titrationConfig.moleRatio;

    // Moles of flask solution
    const molesFlask = flaskConcentration * (flaskVolume / 1000);

    // Moles of burette solution needed
    const molesBurette = (molesFlask * moleRatio.burette) / moleRatio.flask;

    // Volume of burette solution needed (in mL)
    const volumeBurette = (molesBurette / buretteConcentration) * 1000;

    return Math.min(volumeBurette, 50); // Max 50 mL
  }, [titrationType, flaskConcentration, flaskVolume, buretteConcentration]);

  const endpointVolume = calculateEndpointVolume();

  // Calculate color based on titration progress
  const calculateColor = useCallback(
    (level: number) => {
      const progress = level / endpointVolume;

      // For redox titrations (self-indicating)
      if (titrationType === 'redox-kmno4') {
        if (progress < 0.95) {
          // Purple KMnO4 drops decolorize instantly in colorless oxalic acid
          return '#FAFAFA';
        } else if (progress < 1) {
          // Near endpoint - slight pink tinge
          const fade = (progress - 0.95) / 0.05;
          return `rgba(255, 182, 193, ${fade})`;
        }
        // At endpoint - permanent pale pink
        return '#FFB6C1';
      }

      if (titrationType === 'redox-feso4') {
        if (progress < 0.95) {
          // Pale green FeSO4 solution
          return '#90EE90';
        } else if (progress < 1) {
          // Transitioning to yellowish-brown
          const fade = (progress - 0.95) / 0.05;
          const r = Math.round(144 + fade * 111);
          const g = Math.round(238 - fade * 56);
          const b = Math.round(144 - fade * 64);
          return `rgb(${r},${g},${b})`;
        }
        // At endpoint - permanent pink
        return '#FFB6C1';
      }

      // Acid-base with indicator
      const ind = INDICATORS[indicator];

      if (indicator === 'phenolphthalein') {
        // Base to acid: Pink to colorless
        if (progress < 0.85) {
          return ind.baseColor; // Pink
        } else if (progress < 0.98) {
          // Fading pink
          const fade = (progress - 0.85) / 0.13;
          const r = 255;
          const g = Math.round(20 + fade * 230);
          const b = Math.round(147 + fade * 100);
          return `rgb(${r},${g},${b})`;
        }
        return ind.acidColor; // Colorless
      }

      if (indicator === 'methyl-orange') {
        // Base to acid: Yellow to red
        if (progress < 0.8) {
          return ind.baseColor; // Yellow
        } else if (progress < 1) {
          const fade = (progress - 0.8) / 0.2;
          const r = 255;
          const g = Math.round(215 - fade * 146);
          const b = 0;
          return `rgb(${r},${g},${b})`;
        }
        return ind.acidColor; // Red-orange
      }

      return '#FAFAFA';
    },
    [indicator, endpointVolume, titrationType]
  );

  // Set initial flask color based on solution
  useEffect(() => {
    if (mode === 'titration') {
      if (titrationType === 'acid-base') {
        // Base solution with indicator
        setFlaskColor(INDICATORS[indicator].baseColor);
      } else if (titrationType === 'redox-kmno4') {
        // Colorless oxalic acid
        setFlaskColor('#FAFAFA');
      } else if (titrationType === 'redox-feso4') {
        // Pale green FeSO4
        setFlaskColor('#90EE90');
      }
    }
  }, [mode, titrationType, indicator]);

  // Animation loop for continuous dropping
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

        if (newLevel >= endpointVolume && !endpointReached) {
          setEndpointReached(true);
          setShowEndpointFlash(true);
          setTimeout(() => setShowEndpointFlash(false), 1500);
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

    const newLevel = Math.min(50, buretteLevel + 0.05);
    setBuretteLevel(newLevel);
    setFlaskColor(calculateColor(newLevel));

    if (newLevel >= endpointVolume) {
      setEndpointReached(true);
      setShowEndpointFlash(true);
      setTimeout(() => setShowEndpointFlash(false), 1500);
    }
  };

  const handleReset = () => {
    setBuretteLevel(0);
    setEndpointReached(false);
    setIsDropping(false);
    setInitialReading(0);
    lastTimeRef.current = 0;
    if (titrationType === 'acid-base') {
      setFlaskColor(INDICATORS[indicator].baseColor);
    } else if (titrationType === 'redox-kmno4') {
      setFlaskColor('#FAFAFA');
    } else {
      setFlaskColor('#90EE90');
    }
  };

  const startTitration = () => {
    setMode('titration');
    handleReset();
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

  // Question mode handlers
  const loadQuestion = (questionIndex: number) => {
    const q = TITRATION_QUESTIONS[questionIndex];
    setBuretteChemical(q.buretteChemical);
    if (q.buretteConc) setBuretteConcentration(q.buretteConc);
    setFlaskChemical(q.flaskChemical);
    if (q.flaskConc) setFlaskConcentration(q.flaskConc);
    setFlaskVolume(q.flaskVolume);
    setCurrentQuestion(questionIndex);
    setUserAnswer('');
    setShowExplanation(false);
    setQuestionResult(null);
  };

  const checkAnswer = () => {
    const q = TITRATION_QUESTIONS[currentQuestion];
    const userNum = parseFloat(userAnswer);
    const isCorrect = Math.abs(userNum - q.answer) < 0.01;
    setQuestionResult(isCorrect ? 'correct' : 'incorrect');
    setShowExplanation(true);
    setScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1
    }));
  };

  // Concordant readings calculation
  const concordantReadings = readings.filter((r, i, arr) => {
    const others = arr.filter((_, j) => j !== i);
    return others.some((o) => Math.abs(o.volume - r.volume) <= 0.1);
  });

  const averageVolume =
    concordantReadings.length >= 2
      ? concordantReadings.reduce((sum, r) => sum + r.volume, 0) / concordantReadings.length
      : null;

  const SVG_WIDTH = 420;
  const SVG_HEIGHT = 520;

  // Get burette solution color
  const getBuretteColor = () => {
    const chem = CHEMICALS[buretteChemical as keyof typeof CHEMICALS];
    return chem?.color || '#FAFAFA';
  };

  return (
    <div className="w-full space-y-4">
      {/* Mode Tabs */}
      <div className="flex gap-2 border-b pb-2">
        <Button
          variant={mode === 'preparation' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setMode('preparation')}
        >
          <Beaker className="mr-2 h-4 w-4" />
          Prepare Solutions
        </Button>
        <Button
          variant={mode === 'titration' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setMode('titration')}
        >
          <FlaskConical className="mr-2 h-4 w-4" />
          Titration
        </Button>
        <Button
          variant={mode === 'question' ? 'default' : 'outline'}
          size="sm"
          onClick={() => {
            setMode('question');
            loadQuestion(0);
          }}
        >
          <HelpCircle className="mr-2 h-4 w-4" />
          Exam Questions
        </Button>
      </div>

      {/* Preparation Mode */}
      {mode === 'preparation' && (
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Select Titration Type</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                {Object.entries(TITRATION_TYPES).map(([key, config]) => (
                  <Button
                    key={key}
                    variant={titrationType === key ? 'default' : 'outline'}
                    className="justify-start"
                    onClick={() => {
                      setTitrationType(key as TitrationType);
                      setBuretteChemical(config.buretteOptions[0]);
                      setFlaskChemical(config.flaskOptions[0]);
                      if (config.indicatorOptions.length > 0) {
                        setIndicator(config.indicatorOptions[0] as IndicatorType);
                      }
                    }}
                  >
                    {config.name}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Burette Solution */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <div
                    className="h-4 w-4 rounded-full border"
                    style={{ backgroundColor: getBuretteColor() }}
                  />
                  Burette Solution
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Chemical</Label>
                  <select
                    value={buretteChemical}
                    onChange={(e) => setBuretteChemical(e.target.value)}
                    className="w-full rounded-md border bg-background px-3 py-2"
                  >
                    {TITRATION_TYPES[titrationType].buretteOptions.map((chem) => (
                      <option key={chem} value={chem}>
                        {CHEMICALS[chem as keyof typeof CHEMICALS]?.name} (
                        {CHEMICALS[chem as keyof typeof CHEMICALS]?.formula})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Concentration (M)</Label>
                  <Input
                    type="number"
                    step="0.01"
                    min="0.01"
                    max="2"
                    value={buretteConcentration}
                    onChange={(e) => setBuretteConcentration(parseFloat(e.target.value) || 0.1)}
                  />
                </div>
                <div
                  className="h-20 rounded-lg border-2 flex items-center justify-center text-sm"
                  style={{
                    backgroundColor: getBuretteColor(),
                    borderColor: getBuretteColor() === '#FAFAFA' ? '#e5e7eb' : getBuretteColor()
                  }}
                >
                  {buretteConcentration} M{' '}
                  {CHEMICALS[buretteChemical as keyof typeof CHEMICALS]?.formula}
                </div>
              </CardContent>
            </Card>

            {/* Flask Solution */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <div
                    className="h-4 w-4 rounded-full border"
                    style={{
                      backgroundColor: CHEMICALS[flaskChemical as keyof typeof CHEMICALS]?.color
                    }}
                  />
                  Flask Solution
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Chemical</Label>
                  <select
                    value={flaskChemical}
                    onChange={(e) => setFlaskChemical(e.target.value)}
                    className="w-full rounded-md border bg-background px-3 py-2"
                  >
                    {TITRATION_TYPES[titrationType].flaskOptions.map((chem) => (
                      <option key={chem} value={chem}>
                        {CHEMICALS[chem as keyof typeof CHEMICALS]?.name} (
                        {CHEMICALS[chem as keyof typeof CHEMICALS]?.formula})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-2">
                    <Label>Conc (M)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      min="0.01"
                      max="2"
                      value={flaskConcentration}
                      onChange={(e) => setFlaskConcentration(parseFloat(e.target.value) || 0.1)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Volume (mL)</Label>
                    <Input
                      type="number"
                      step="5"
                      min="10"
                      max="50"
                      value={flaskVolume}
                      onChange={(e) => setFlaskVolume(parseInt(e.target.value) || 25)}
                    />
                  </div>
                </div>
                <div
                  className="h-20 rounded-lg border-2 flex items-center justify-center text-sm"
                  style={{
                    backgroundColor:
                      CHEMICALS[flaskChemical as keyof typeof CHEMICALS]?.color || '#FAFAFA',
                    borderColor:
                      CHEMICALS[flaskChemical as keyof typeof CHEMICALS]?.color === '#FAFAFA'
                        ? '#e5e7eb'
                        : CHEMICALS[flaskChemical as keyof typeof CHEMICALS]?.color
                  }}
                >
                  {flaskVolume} mL of {flaskConcentration} M{' '}
                  {CHEMICALS[flaskChemical as keyof typeof CHEMICALS]?.formula}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Indicator Selection (for acid-base) */}
          {titrationType === 'acid-base' && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Select Indicator</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {TITRATION_TYPES[titrationType].indicatorOptions.map((ind) => {
                    const indData = INDICATORS[ind as keyof typeof INDICATORS];
                    return (
                      <Button
                        key={ind}
                        variant={indicator === ind ? 'default' : 'outline'}
                        className="flex items-center gap-2"
                        onClick={() => setIndicator(ind as IndicatorType)}
                      >
                        <div className="flex gap-1">
                          <div
                            className="h-4 w-4 rounded-full border"
                            style={{ backgroundColor: indData.acidColor }}
                          />
                          <ChevronRight className="h-4 w-4" />
                          <div
                            className="h-4 w-4 rounded-full border"
                            style={{ backgroundColor: indData.baseColor }}
                          />
                        </div>
                        {indData.name}
                      </Button>
                    );
                  })}
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  Color in acid:{' '}
                  <span
                    className="inline-block h-3 w-3 rounded-full border"
                    style={{ backgroundColor: INDICATORS[indicator].acidColor }}
                  />{' '}
                  → Color in base:{' '}
                  <span
                    className="inline-block h-3 w-3 rounded-full border"
                    style={{ backgroundColor: INDICATORS[indicator].baseColor }}
                  />
                </p>
              </CardContent>
            </Card>
          )}

          {/* Calculated Endpoint */}
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Expected Endpoint Volume</p>
                  <p className="text-2xl font-bold text-primary">{endpointVolume.toFixed(2)} mL</p>
                </div>
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700" onClick={startTitration}>
                  <FlaskConical className="mr-2 h-5 w-5" />
                  Start Titration
                </Button>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Reaction: {TITRATION_TYPES[titrationType].getReaction(buretteChemical, flaskChemical)}
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Titration Mode */}
      {mode === 'titration' && (
        <>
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
            <Button
              variant="secondary"
              size="sm"
              onClick={handleDrop}
              disabled={endpointReached || isDropping}
            >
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
            <Button variant="ghost" size="sm" onClick={() => setMode('preparation')}>
              Modify Solutions
            </Button>
          </div>

          {/* Solution Info */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="py-1">
              Burette: {buretteConcentration}M {CHEMICALS[buretteChemical as keyof typeof CHEMICALS]?.formula}
            </Badge>
            <Badge variant="outline" className="py-1">
              Flask: {flaskVolume}mL of {flaskConcentration}M{' '}
              {CHEMICALS[flaskChemical as keyof typeof CHEMICALS]?.formula}
            </Badge>
            {titrationType === 'acid-base' && (
              <Badge variant="outline" className="py-1">
                Indicator: {INDICATORS[indicator].name}
              </Badge>
            )}
          </div>

          {/* Endpoint notification */}
          {showEndpointFlash && (
            <div className="animate-pulse rounded-lg bg-green-100 p-4 text-center text-green-700 dark:bg-green-900/30 dark:text-green-400">
              <CheckCircle2 className="mx-auto mb-2 h-8 w-8" />
              <strong>Endpoint Reached!</strong>
              <p className="text-sm">Titre value: {buretteLevel.toFixed(2)} mL</p>
            </div>
          )}

          {/* Titration Apparatus */}
          <div className="flex flex-col gap-6 md:flex-row items-center justify-center">
            <div className="overflow-hidden rounded-xl border-2 bg-gradient-to-b from-slate-100 to-slate-50 p-4 shadow-inner dark:from-slate-800 dark:to-slate-900">
              <svg
                width={SVG_WIDTH}
                height={SVG_HEIGHT}
                viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
                className="mx-auto"
              >
                <defs>
                  <linearGradient id="glassGradientT" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#e0e7ff" stopOpacity="0.3" />
                    <stop offset="50%" stopColor="#c7d2fe" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0.3" />
                  </linearGradient>
                  <linearGradient id="buretteSolutionGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={getBuretteColor()} />
                    <stop offset="100%" stopColor={getBuretteColor()} />
                  </linearGradient>
                </defs>

                {/* Background */}
                <rect x="0" y="0" width={SVG_WIDTH} height={SVG_HEIGHT} fill="#f8fafc" />

                {/* Burette Stand */}
                <rect x="190" y="10" width="40" height="15" fill="#64748b" rx="2" />
                <rect x="205" y="25" width="10" height="180" fill="#475569" />
                <rect x="175" y="50" width="70" height="8" fill="#64748b" rx="2" />

                {/* Burette */}
                <rect
                  x="240"
                  y="58"
                  width="30"
                  height={300}
                  fill="url(#glassGradientT)"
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
                        x1={isTen ? 270 : 265}
                        y1={y}
                        x2={270}
                        y2={y}
                        stroke="#1e293b"
                        strokeWidth={isTen ? 1 : 0.5}
                      />
                      {isTen && (
                        <text x={278} y={y + 3} fontSize="8" fill="#1e293b">
                          {i}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Solution in burette */}
                <rect
                  x="242"
                  y={60 + buretteLevel * 5.8}
                  width="26"
                  height={Math.max(0, 300 - buretteLevel * 5.8 - 2)}
                  fill={getBuretteColor()}
                  rx="1"
                />

                {/* Current reading indicator */}
                <line
                  x1="235"
                  y1={60 + buretteLevel * 5.8}
                  x2="300"
                  y2={60 + buretteLevel * 5.8}
                  stroke="#dc2626"
                  strokeWidth="1.5"
                  strokeDasharray="3,2"
                />
                <text
                  x="305"
                  y={60 + buretteLevel * 5.8 + 4}
                  fontSize="11"
                  fill="#dc2626"
                  fontWeight="bold"
                >
                  {buretteLevel.toFixed(2)} mL
                </text>

                {/* Burette tap */}
                <rect x="250" y="358" width="10" height="20" fill="#64748b" rx="2" />
                <circle cx="255" cy="368" r="6" fill={isDropping ? '#22c55e' : '#ef4444'} />

                {/* Burette tip */}
                <rect x="252" y="378" width="6" height="25" fill="#64748b" rx="1" />

                {/* Dropping animation */}
                {isDropping && (
                  <circle cx="255" cy={400} r="3" fill={getBuretteColor()}>
                    <animate attributeName="cy" values="403;435" dur="0.3s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="1;0" dur="0.3s" repeatCount="indefinite" />
                  </circle>
                )}

                {/* Conical Flask */}
                <path
                  d={`
                    M 180 490
                    L 180 460
                    Q 180 440, 210 430
                    L 210 410
                    L 300 410
                    L 300 430
                    Q 330 440, 330 460
                    L 330 490
                    Q 330 500, 255 500
                    Q 180 500, 180 490
                    Z
                  `}
                  fill="url(#glassGradientT)"
                  stroke="#94a3b8"
                  strokeWidth="1"
                />

                {/* Solution in flask */}
                <path
                  d={`
                    M 185 485
                    L 185 465
                    Q 185 450, 210 442
                    L 210 430
                    L 300 430
                    L 300 442
                    Q 325 450, 325 465
                    L 325 485
                    Q 325 492, 255 492
                    Q 185 492, 185 485
                    Z
                  `}
                  fill={flaskColor}
                  opacity="0.9"
                />

                {/* Flask neck */}
                <rect
                  x="205"
                  y="395"
                  width="100"
                  height="15"
                  fill="url(#glassGradientT)"
                  stroke="#94a3b8"
                  strokeWidth="0.5"
                />

                {/* White tile */}
                <rect x="150" y="500" width="210" height="8" fill="#f1f5f9" stroke="#e2e8f0" rx="1" />

                {/* Labels */}
                <text x="255" y="35" textAnchor="middle" fontSize="10" fill="#64748b">
                  {CHEMICALS[buretteChemical as keyof typeof CHEMICALS]?.formula} ({buretteConcentration}M)
                </text>
                <text x="255" y={SVG_HEIGHT - 5} textAnchor="middle" fontSize="10" fill="#64748b">
                  {CHEMICALS[flaskChemical as keyof typeof CHEMICALS]?.formula} + {INDICATORS[indicator]?.name || 'Self-indicating'}
                </text>
              </svg>
            </div>

            {/* Controls Panel */}
            <div className="w-full md:w-56 space-y-4">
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

              <div className="space-y-2">
                <Badge variant="outline" className="w-full justify-center py-2">
                  Current: {buretteLevel.toFixed(2)} mL
                </Badge>
                <Badge
                  variant={endpointReached ? 'default' : 'secondary'}
                  className={`w-full justify-center py-2 ${endpointReached ? 'bg-green-600' : ''}`}
                >
                  {endpointReached ? 'Endpoint Reached' : 'Titrating...'}
                </Badge>
              </div>

              {/* Color Legend */}
              <div className="rounded-lg border p-3 space-y-2">
                <p className="text-xs font-medium">Color Change:</p>
                <div className="flex items-center gap-2">
                  <div
                    className="h-6 w-6 rounded-full border-2"
                    style={{ backgroundColor: titrationType === 'acid-base' ? INDICATORS[indicator].baseColor : '#90EE90' }}
                  />
                  <ChevronRight className="h-4 w-4" />
                  <div
                    className="h-6 w-6 rounded-full border-2"
                    style={{ backgroundColor: titrationType === 'acid-base' ? INDICATORS[indicator].acidColor : '#FFB6C1' }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {titrationType === 'acid-base'
                    ? `${INDICATORS[indicator].name}: Base → Acid`
                    : 'Self-indicating: Color change at endpoint'}
                </p>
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
                  Add titrant until endpoint, then click &quot;Record&quot; to save the reading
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
                                <Badge variant="secondary" className="text-xs">
                                  -
                                </Badge>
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
        </>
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
              {TITRATION_QUESTIONS.map((_, idx) => (
                <Button
                  key={idx}
                  size="sm"
                  variant={currentQuestion === idx ? 'default' : 'outline'}
                  onClick={() => loadQuestion(idx)}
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
                  Question {currentQuestion + 1} ({TITRATION_QUESTIONS[currentQuestion].year})
                </CardTitle>
                <Badge
                  variant={
                    TITRATION_QUESTIONS[currentQuestion].difficulty === 'hard'
                      ? 'destructive'
                      : TITRATION_QUESTIONS[currentQuestion].difficulty === 'medium'
                        ? 'default'
                        : 'secondary'
                  }
                >
                  {TITRATION_QUESTIONS[currentQuestion].difficulty}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-relaxed">{TITRATION_QUESTIONS[currentQuestion].question}</p>

              {/* Answer Input */}
              <div className="flex items-end gap-3">
                <div className="flex-1 space-y-2">
                  <Label>Your Answer</Label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      step="0.001"
                      placeholder="Enter your answer"
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      disabled={showExplanation}
                      className="font-mono"
                    />
                    <span className="flex items-center text-sm text-muted-foreground">
                      {TITRATION_QUESTIONS[currentQuestion].unit}
                    </span>
                  </div>
                </div>
                <Button onClick={checkAnswer} disabled={!userAnswer || showExplanation}>
                  <Calculator className="mr-2 h-4 w-4" />
                  Check
                </Button>
              </div>

              {/* Result */}
              {questionResult && (
                <div
                  className={`rounded-lg p-4 ${
                    questionResult === 'correct'
                      ? 'bg-green-50 dark:bg-green-950/30'
                      : 'bg-red-50 dark:bg-red-950/30'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {questionResult === 'correct' ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                        <span className="font-semibold text-green-700 dark:text-green-400">Correct!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-5 w-5 text-red-600" />
                        <span className="font-semibold text-red-700 dark:text-red-400">
                          Incorrect. The answer is {TITRATION_QUESTIONS[currentQuestion].answer}{' '}
                          {TITRATION_QUESTIONS[currentQuestion].unit}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Explanation */}
              {showExplanation && (
                <div className="rounded-lg border bg-muted/50 p-4">
                  <p className="font-semibold mb-2">Solution:</p>
                  <pre className="whitespace-pre-wrap text-sm font-mono">
                    {TITRATION_QUESTIONS[currentQuestion].explanation}
                  </pre>
                </div>
              )}

              {/* Try in Simulator */}
              {showExplanation && (
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    const q = TITRATION_QUESTIONS[currentQuestion];
                    setBuretteChemical(q.buretteChemical);
                    if (q.buretteConc) setBuretteConcentration(q.buretteConc);
                    setFlaskChemical(q.flaskChemical);
                    if (q.flaskConc) setFlaskConcentration(q.flaskConc);
                    setFlaskVolume(q.flaskVolume);
                    startTitration();
                  }}
                >
                  <FlaskConical className="mr-2 h-4 w-4" />
                  Try This in Simulator
                </Button>
              )}

              {/* Next Question */}
              {showExplanation && currentQuestion < TITRATION_QUESTIONS.length - 1 && (
                <Button className="w-full" onClick={() => loadQuestion(currentQuestion + 1)}>
                  Next Question
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Instructions */}
      <details className="rounded-lg border p-3">
        <summary className="cursor-pointer font-medium">How to Perform Titration</summary>
        <ol className="mt-3 list-inside list-decimal space-y-1 text-sm text-muted-foreground">
          <li>Prepare solutions with desired concentrations</li>
          <li>Select the appropriate indicator (for acid-base titrations)</li>
          <li>Note the initial burette reading</li>
          <li>Click &quot;Flow&quot; or &quot;Drop&quot; to add titrant slowly</li>
          <li>Watch the color change in the flask</li>
          <li>Stop when color change is permanent (endpoint)</li>
          <li>Record the final reading</li>
          <li>Reset and repeat for concordant results (within 0.1 mL)</li>
        </ol>
      </details>
    </div>
  );
}
