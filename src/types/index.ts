// Types for the AL Practicals Application

export type Subject = 'physics' | 'chemistry';

export interface Practical {
  id: string;
  title: string;
  titleSinhala?: string;
  titleTamil?: string;
  description: string;
  subject: Subject;
  unit: number;
  unitName: string;
  category: string;
  difficulty: 'basic' | 'intermediate' | 'advanced';
  duration: string; // e.g., "45 mins"
  apparatus: string[];
  theory: string;
  procedure: ProcedureStep[];
  precautions: string[];
  graphType?: 'linear' | 'curve' | 'logarithmic' | 'none';
  graphConfig?: GraphConfig;
  simulationType: 'measurement' | 'circuit' | 'optics' | 'mechanics' | 'titration' | 'qualitative' | 'organic' | 'gas';
  colorChanges?: ColorChange[];
  expectedResults?: ExpectedResult[];
}

export interface ProcedureStep {
  step: number;
  instruction: string;
  tip?: string;
  warning?: string;
}

export interface GraphConfig {
  xAxis: {
    label: string;
    unit: string;
  };
  yAxis: {
    label: string;
    unit: string;
  };
  expectedSlope?: string;
  expectedIntercept?: string;
  derivedQuantity?: string;
  formula?: string;
}

export interface ColorChange {
  stage: string;
  fromColor: string; // hex color
  toColor: string; // hex color
  description: string;
  trigger: string;
}

export interface ExpectedResult {
  parameter: string;
  expectedValue: string;
  unit: string;
  tolerance?: string;
}

// Measurement types for instruments
export interface VernierReading {
  mainScale: number;
  vernierScale: number;
  totalReading: number;
  zeroError: number;
  correctedReading: number;
}

export interface MicrometerReading {
  mainScale: number;
  thimbleScale: number;
  totalReading: number;
  zeroError: number;
  correctedReading: number;
}

// Titration types
export interface TitrationData {
  buretteInitial: number;
  buretteFinal: number;
  volume: number;
  indicator: string;
  endpointColor: string;
}

export interface TitrationTrial {
  trialNumber: number;
  readings: TitrationData;
  concordant: boolean;
}

// Graph plotting types
export interface DataPoint {
  x: number;
  y: number;
  label?: string;
}

export interface GraphData {
  points: DataPoint[];
  xLabel: string;
  yLabel: string;
  xUnit: string;
  yUnit: string;
  title: string;
  bestFitLine?: {
    slope: number;
    intercept: number;
    rSquared: number;
  };
}

// Progress tracking
export interface UserProgress {
  odvisalId: string;
  completedPracticals: string[];
  inProgressPracticals: string[];
  scores: Record<string, PracticalScore>;
}

export interface PracticalScore {
  practicalId: string;
  simulationScore: number;
  quizScore: number;
  graphScore?: number;
  completedAt: Date;
}

// Chemistry specific types
export interface Ion {
  symbol: string;
  name: string;
  charge: number;
  color?: string;
  tests: IonTest[];
}

export interface IonTest {
  reagent: string;
  observation: string;
  colorChange?: {
    from: string;
    to: string;
  };
  precipitateColor?: string;
  gasEvolved?: string;
}

export interface ChemicalReaction {
  reactants: string[];
  products: string[];
  conditions?: string;
  colorChanges: ColorChange[];
  observations: string[];
}

// Indicator types for titrations
export interface Indicator {
  name: string;
  acidColor: string;
  neutralColor: string;
  baseColor: string;
  pHRange: {
    min: number;
    max: number;
  };
}

// Quiz types
export interface QuizQuestion {
  id: string;
  practicalId: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}
