// Past paper questions from Sri Lanka A/L Physics and Chemistry practicals (2014-2024)

export interface PastPaperQuestion {
  id: string;
  year: number;
  subject: 'physics' | 'chemistry';
  practicalId: string; // Links to practical
  paperType: 'main' | 'repeat';
  questionNumber: string;
  marks: number;
  question: string;
  questionSinhala?: string;
  subQuestions?: {
    part: string;
    question: string;
    marks: number;
    answer: string;
    explanation?: string;
  }[];
  answer: string;
  explanation?: string;
  diagramRequired?: boolean;
  calculationType?: 'reading' | 'formula' | 'graph' | 'error';
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[];
}

export const pastPaperQuestions: PastPaperQuestion[] = [
  // ===== VERNIER CALIPER QUESTIONS =====
  {
    id: 'pp-phy-001-2023',
    year: 2023,
    subject: 'physics',
    practicalId: 'phy-001',
    paperType: 'main',
    questionNumber: '1(a)',
    marks: 5,
    question: 'A vernier caliper has 50 divisions on the vernier scale. The main scale is graduated in mm. When measuring the diameter of a metal cylinder, the main scale reading is 23 mm and the 18th division of the vernier scale coincides with a main scale division. If the zero error is +0.04 mm, calculate the correct diameter.',
    answer: '23.32 mm',
    explanation: `Step 1: Calculate Least Count
LC = 1 MSD - 1 VSD = 1 - (49/50) = 0.02 mm

Step 2: Calculate Total Reading
Total Reading = MSR + (VC × LC)
= 23 + (18 × 0.02)
= 23 + 0.36
= 23.36 mm

Step 3: Apply Zero Error Correction
Corrected Reading = Total Reading - Zero Error
= 23.36 - 0.04
= 23.32 mm`,
    difficulty: 'medium',
    calculationType: 'reading',
    tags: ['vernier caliper', 'zero error', 'least count', 'diameter']
  },
  {
    id: 'pp-phy-001-2022',
    year: 2022,
    subject: 'physics',
    practicalId: 'phy-001',
    paperType: 'main',
    questionNumber: '1(b)',
    marks: 4,
    question: 'Define least count of a vernier caliper. If 50 vernier divisions coincide with 49 main scale divisions and 1 MSD = 1 mm, find the least count.',
    answer: '0.02 mm',
    explanation: `Least count is the smallest measurement that can be accurately measured by an instrument.

For a vernier caliper:
LC = 1 MSD - 1 VSD

Given: 50 VSD = 49 mm
Therefore: 1 VSD = 49/50 = 0.98 mm

LC = 1 - 0.98 = 0.02 mm`,
    difficulty: 'easy',
    calculationType: 'formula',
    tags: ['vernier caliper', 'least count', 'definition']
  },
  {
    id: 'pp-phy-001-2021',
    year: 2021,
    subject: 'physics',
    practicalId: 'phy-001',
    paperType: 'main',
    questionNumber: '1(a)',
    marks: 6,
    question: 'When the jaws of a vernier caliper are closed, the vernier zero is to the right of the main scale zero, and the 4th vernier division coincides with a main scale division. What is the zero error? If a reading shows MSR = 15 mm and VC = 32, what is the corrected reading? (LC = 0.02 mm)',
    answer: 'Zero error = +0.08 mm, Corrected reading = 15.56 mm',
    explanation: `Zero Error Calculation:
When jaws are closed and vernier zero is to the RIGHT of main scale zero, it's a POSITIVE zero error.
Zero error = VC × LC = 4 × 0.02 = +0.08 mm

Observed Reading:
= MSR + (VC × LC)
= 15 + (32 × 0.02)
= 15 + 0.64
= 15.64 mm

Corrected Reading:
= Observed Reading - Zero Error
= 15.64 - 0.08
= 15.56 mm`,
    difficulty: 'medium',
    calculationType: 'reading',
    tags: ['vernier caliper', 'zero error', 'positive error', 'correction']
  },
  {
    id: 'pp-phy-001-2020',
    year: 2020,
    subject: 'physics',
    practicalId: 'phy-001',
    paperType: 'main',
    questionNumber: '1(c)',
    marks: 3,
    question: 'State three precautions to be taken when using a vernier caliper.',
    answer: '1. Check for zero error before measurements\n2. Clean the jaws before placing the object\n3. Apply gentle and uniform pressure while measuring\n4. Take multiple readings at different positions\n5. Avoid parallax error when reading the scale',
    explanation: 'These precautions ensure accurate and consistent measurements while preventing damage to the instrument.',
    difficulty: 'easy',
    tags: ['vernier caliper', 'precautions', 'measurement technique']
  },
  {
    id: 'pp-phy-001-2019',
    year: 2019,
    subject: 'physics',
    practicalId: 'phy-001',
    paperType: 'main',
    questionNumber: '1(a)',
    marks: 5,
    question: 'A vernier caliper with least count 0.02 mm shows a negative zero error where the 3rd vernier division coincides when jaws are closed. When measuring a wooden block, MSR = 42 mm and VC = 27. Calculate: (i) the zero error (ii) the corrected length.',
    answer: '(i) -0.06 mm (ii) 42.60 mm',
    explanation: `(i) Zero Error:
When vernier zero is to the LEFT of main scale zero, it's NEGATIVE.
For negative error, we count from 50 backwards: VC = 50 - 3 = 47
But actually, when 3rd division coincides, zero error = -(50-47) × LC
Zero error = -3 × 0.02 = -0.06 mm

(ii) Observed Reading:
= MSR + (VC × LC)
= 42 + (27 × 0.02)
= 42 + 0.54
= 42.54 mm

Corrected Reading:
= Observed - Zero Error
= 42.54 - (-0.06)
= 42.54 + 0.06
= 42.60 mm`,
    difficulty: 'medium',
    calculationType: 'reading',
    tags: ['vernier caliper', 'negative zero error', 'correction']
  },

  // ===== MICROMETER QUESTIONS =====
  {
    id: 'pp-phy-002-2023',
    year: 2023,
    subject: 'physics',
    practicalId: 'phy-002',
    paperType: 'main',
    questionNumber: '2(a)',
    marks: 5,
    question: 'A micrometer screw gauge has a pitch of 0.5 mm and 50 divisions on the thimble. When measuring a wire, the sleeve reading is 3.5 mm and the thimble division at the reference line is 23. If the zero error is -0.02 mm, find the correct diameter.',
    answer: '3.75 mm',
    explanation: `Step 1: Calculate Least Count
LC = Pitch / Number of divisions = 0.5 / 50 = 0.01 mm

Step 2: Calculate Total Reading
Total = PSR + (HSR × LC)
= 3.5 + (23 × 0.01)
= 3.5 + 0.23
= 3.73 mm

Step 3: Apply Zero Error Correction
Corrected = Total - Zero Error
= 3.73 - (-0.02)
= 3.73 + 0.02
= 3.75 mm`,
    difficulty: 'medium',
    calculationType: 'reading',
    tags: ['micrometer', 'zero error', 'wire diameter']
  },
  {
    id: 'pp-phy-002-2022',
    year: 2022,
    subject: 'physics',
    practicalId: 'phy-002',
    paperType: 'main',
    questionNumber: '2(b)',
    marks: 4,
    question: 'Explain how to identify positive and negative zero error in a micrometer screw gauge.',
    answer: 'Positive zero error: When jaws are closed, the reference line on the sleeve is ABOVE the zero mark on the thimble.\nNegative zero error: When jaws are closed, the reference line is BELOW the zero mark on the thimble.',
    explanation: `To check for zero error:
1. Close the jaws completely using the ratchet
2. Observe where the reference line meets the thimble scale

Positive error: If the reference line is above zero on the thimble
- The instrument reads MORE than the actual value
- Correction: Subtract the error from reading

Negative error: If the reference line is below zero on the thimble
- The instrument reads LESS than the actual value
- Correction: Add the error to reading (subtract negative)`,
    difficulty: 'easy',
    tags: ['micrometer', 'zero error', 'identification']
  },
  {
    id: 'pp-phy-002-2021',
    year: 2021,
    subject: 'physics',
    practicalId: 'phy-002',
    paperType: 'main',
    questionNumber: '2(a)',
    marks: 6,
    question: 'Why should the ratchet be used instead of the thimble for final tightening when using a micrometer? A student measures a wire at 5 different positions and obtains readings: 0.52, 0.54, 0.51, 0.53, 0.52 mm. Calculate the mean diameter and percentage error if the true value is 0.525 mm.',
    answer: 'Mean = 0.524 mm, Percentage error = 0.19%',
    explanation: `Why use ratchet:
The ratchet ensures uniform pressure on the object being measured. It slips when the proper pressure is applied, preventing:
- Over-tightening that can damage the object or instrument
- Under-tightening that gives inaccurate readings
- Inconsistent pressure between measurements

Calculations:
Mean = (0.52 + 0.54 + 0.51 + 0.53 + 0.52) / 5
     = 2.62 / 5 = 0.524 mm

Percentage error = |Measured - True| / True × 100%
                 = |0.524 - 0.525| / 0.525 × 100%
                 = 0.001 / 0.525 × 100%
                 = 0.19%`,
    difficulty: 'medium',
    calculationType: 'error',
    tags: ['micrometer', 'ratchet', 'mean', 'percentage error']
  },

  // ===== SIMPLE PENDULUM QUESTIONS =====
  {
    id: 'pp-phy-003-2023',
    year: 2023,
    subject: 'physics',
    practicalId: 'phy-003',
    paperType: 'main',
    questionNumber: '3(a)',
    marks: 8,
    question: 'In a simple pendulum experiment, the following data was obtained:\n\nLength (cm): 60, 70, 80, 90, 100\nTime for 20 oscillations (s): 31.2, 33.6, 35.9, 38.0, 40.2\n\n(i) Calculate T and T² for each length\n(ii) Plot T² vs L graph\n(iii) Calculate g from the slope',
    answer: 'g ≈ 9.8 m/s²',
    explanation: `Data Analysis:
L(m)    T(s)     T²(s²)
0.60    1.56     2.43
0.70    1.68     2.82
0.80    1.80     3.24
0.90    1.90     3.61
1.00    2.01     4.04

The graph T² vs L should be a straight line through the origin.

From the equation T² = (4π²/g)L:
Slope = 4π²/g

Taking two points from the best-fit line:
Slope = ΔT²/ΔL = (4.04 - 2.43)/(1.00 - 0.60)
      = 1.61/0.40 = 4.025 s²/m

Therefore:
g = 4π²/slope = 4 × 9.87 / 4.025
g = 39.48 / 4.025 = 9.81 m/s²`,
    difficulty: 'hard',
    calculationType: 'graph',
    diagramRequired: true,
    tags: ['simple pendulum', 'graph', 'acceleration due to gravity', 'T² vs L']
  },
  {
    id: 'pp-phy-003-2022',
    year: 2022,
    subject: 'physics',
    practicalId: 'phy-003',
    paperType: 'main',
    questionNumber: '3(b)',
    marks: 4,
    question: 'State the conditions for a pendulum to execute simple harmonic motion.',
    answer: '1. The amplitude should be small (less than 10°)\n2. The string should be light and inextensible\n3. The bob should be a point mass\n4. Air resistance should be negligible\n5. The support should be rigid',
    explanation: 'These conditions ensure that the restoring force is proportional to displacement, which is necessary for SHM. Large amplitudes introduce non-linear effects that deviate from SHM.',
    difficulty: 'easy',
    tags: ['simple pendulum', 'SHM conditions', 'theory']
  },
  {
    id: 'pp-phy-003-2020',
    year: 2020,
    subject: 'physics',
    practicalId: 'phy-003',
    paperType: 'main',
    questionNumber: '3(c)',
    marks: 3,
    question: 'Why is it recommended to time 20 oscillations instead of a single oscillation in the pendulum experiment?',
    answer: 'Timing 20 oscillations reduces the percentage error in timing. Human reaction time (about 0.2s) becomes a smaller fraction of the total time measured, making the experiment more accurate.',
    explanation: `If reaction time error is ±0.2s:

For 1 oscillation (T ≈ 2s):
Percentage error = (0.2/2) × 100 = 10%

For 20 oscillations (total ≈ 40s):
Percentage error = (0.2/40) × 100 = 0.5%

This significantly improves accuracy.`,
    difficulty: 'easy',
    tags: ['simple pendulum', 'error reduction', 'technique']
  },

  // ===== OHM'S LAW QUESTIONS =====
  {
    id: 'pp-phy-004-2023',
    year: 2023,
    subject: 'physics',
    practicalId: 'phy-004',
    paperType: 'main',
    questionNumber: '4(a)',
    marks: 6,
    question: 'In an Ohm\'s law verification experiment, the following readings were obtained:\n\nV (V): 0.5, 1.0, 1.5, 2.0, 2.5, 3.0\nI (A): 0.10, 0.21, 0.30, 0.41, 0.49, 0.60\n\n(i) Plot V vs I graph\n(ii) Determine the resistance from the graph\n(iii) State whether Ohm\'s law is verified',
    answer: 'Resistance ≈ 5.0 Ω, Ohm\'s law is verified as V-I graph is linear through origin',
    explanation: `Graph Analysis:
The V-I graph should be a straight line passing through the origin.

Resistance = Slope of V-I graph
           = ΔV/ΔI
           = (3.0 - 0.5)/(0.60 - 0.10)
           = 2.5/0.50
           = 5.0 Ω

Verification:
1. The graph is a straight line ✓
2. The line passes through (or near) the origin ✓
3. The ratio V/I is constant for all readings ✓

Therefore, Ohm's law is verified for this conductor.`,
    difficulty: 'medium',
    calculationType: 'graph',
    diagramRequired: true,
    tags: ['Ohm\'s law', 'V-I graph', 'resistance']
  },
  {
    id: 'pp-phy-004-2021',
    year: 2021,
    subject: 'physics',
    practicalId: 'phy-004',
    paperType: 'main',
    questionNumber: '4(b)',
    marks: 4,
    question: 'Draw the circuit diagram for verifying Ohm\'s law and explain the function of the rheostat in the circuit.',
    answer: 'The rheostat controls the current flowing through the circuit, allowing different V-I pairs to be measured while keeping the resistance under test constant.',
    diagramRequired: true,
    explanation: `Circuit Components:
- Power supply (battery/DC source)
- Ammeter (in series with resistor)
- Voltmeter (in parallel with resistor)
- Rheostat (in series)
- Switch and connecting wires

Function of Rheostat:
1. Acts as a variable resistor
2. Controls the total current in the circuit
3. Allows obtaining multiple V-I readings
4. By varying rheostat, we can change current without changing the test resistance`,
    difficulty: 'easy',
    tags: ['Ohm\'s law', 'circuit diagram', 'rheostat']
  },

  // ===== CHEMISTRY - TITRATION QUESTIONS =====
  {
    id: 'pp-chem-001-2023',
    year: 2023,
    subject: 'chemistry',
    practicalId: 'chem-001',
    paperType: 'main',
    questionNumber: '1(a)',
    marks: 6,
    question: '25.0 mL of NaOH solution of unknown concentration was titrated against 0.1 M HCl using phenolphthalein indicator. The titration readings were:\n\nInitial: 0.00, 0.10, 0.05 mL\nFinal: 22.50, 22.60, 22.55 mL\n\nCalculate: (i) the volume of HCl used (ii) the concentration of NaOH',
    answer: '(i) 22.50 mL (ii) 0.09 M',
    explanation: `(i) Volume of HCl:
Titre values: 22.50, 22.50, 22.50 mL
Concordant readings (within 0.1 mL): All three
Mean volume = 22.50 mL

(ii) Concentration of NaOH:
Reaction: NaOH + HCl → NaCl + H₂O
Mole ratio = 1:1

n(HCl) = C × V = 0.1 × 22.50/1000 = 0.00225 mol
n(NaOH) = n(HCl) = 0.00225 mol

C(NaOH) = n/V = 0.00225/(25.0/1000)
        = 0.00225/0.025 = 0.09 M`,
    difficulty: 'medium',
    calculationType: 'formula',
    tags: ['acid-base titration', 'concentration', 'mole ratio']
  },
  {
    id: 'pp-chem-001-2022',
    year: 2022,
    subject: 'chemistry',
    practicalId: 'chem-001',
    paperType: 'main',
    questionNumber: '1(b)',
    marks: 3,
    question: 'What is the color change observed at the end point when HCl is titrated against NaOH using phenolphthalein indicator? Explain why this color change occurs.',
    answer: 'Pink to colorless. Phenolphthalein is pink in basic solution and colorless in acidic/neutral solution. At the end point, all NaOH is neutralized, making the solution neutral.',
    explanation: `Phenolphthalein indicator:
- Colorless in acidic solution (pH < 8.2)
- Pink/magenta in basic solution (pH > 10)
- Transition range: pH 8.2 - 10.0

In this titration:
- Initial solution (NaOH) is basic → pink
- As HCl is added, NaOH is neutralized
- At end point, solution becomes neutral → colorless

The color change is due to structural changes in the phenolphthalein molecule at different pH values.`,
    difficulty: 'easy',
    tags: ['phenolphthalein', 'indicator', 'color change', 'end point']
  },
  {
    id: 'pp-chem-002-2023',
    year: 2023,
    subject: 'chemistry',
    practicalId: 'chem-002',
    paperType: 'main',
    questionNumber: '2(a)',
    marks: 7,
    question: 'In a KMnO₄ vs oxalic acid titration, 25.0 mL of 0.05 M oxalic acid required 20.0 mL of KMnO₄ solution for complete reaction. Calculate the concentration of KMnO₄. Why must the solution be heated before titration?',
    answer: 'Concentration of KMnO₄ = 0.02 M. Heating is required because the reaction is slow at room temperature.',
    explanation: `Reaction: 2KMnO₄ + 5H₂C₂O₄ + 3H₂SO₄ → 2MnSO₄ + K₂SO₄ + 10CO₂ + 8H₂O

Mole ratio: KMnO₄ : H₂C₂O₄ = 2:5

n(H₂C₂O₄) = C × V = 0.05 × 25.0/1000 = 0.00125 mol

n(KMnO₄) = (2/5) × n(H₂C₂O₄) = (2/5) × 0.00125 = 0.0005 mol

C(KMnO₄) = n/V = 0.0005/(20.0/1000) = 0.025 M

Why heating (60-70°C):
1. Reaction is slow at room temperature
2. Heat provides activation energy
3. Once reaction starts, it's autocatalytic (Mn²⁺ ions catalyze)
4. First drops may take time to decolorize, later additions are faster`,
    difficulty: 'hard',
    calculationType: 'formula',
    tags: ['redox titration', 'KMnO4', 'oxalic acid', 'mole ratio']
  },

  // ===== QUALITATIVE ANALYSIS =====
  {
    id: 'pp-chem-004-2023',
    year: 2023,
    subject: 'chemistry',
    practicalId: 'chem-004',
    paperType: 'main',
    questionNumber: '4(a)',
    marks: 5,
    question: 'A solution gives a blood red color with KSCN and a Prussian blue precipitate with K₄[Fe(CN)₆]. Identify the cation present and write the relevant equations.',
    answer: 'Fe³⁺ (ferric ion)',
    explanation: `Identification: Fe³⁺ (Iron(III) / Ferric ion)

Test 1 - KSCN test:
Fe³⁺ + SCN⁻ → [Fe(SCN)]²⁺ (blood red complex)
or Fe³⁺ + 6SCN⁻ → [Fe(SCN)₆]³⁻

This is a highly sensitive test for Fe³⁺

Test 2 - K₄[Fe(CN)₆] (Potassium ferrocyanide):
4Fe³⁺ + 3[Fe(CN)₆]⁴⁻ → Fe₄[Fe(CN)₆]₃ (Prussian blue)

Note: Fe²⁺ would NOT give blood red with KSCN
Fe²⁺ gives Turnbull's blue with K₃[Fe(CN)₆] instead`,
    difficulty: 'medium',
    tags: ['qualitative analysis', 'Fe3+', 'KSCN', 'Prussian blue']
  },
  {
    id: 'pp-chem-005-2022',
    year: 2022,
    subject: 'chemistry',
    practicalId: 'chem-005',
    paperType: 'main',
    questionNumber: '5(a)',
    marks: 4,
    question: 'How would you confirm the presence of Cu²⁺ ions in a solution? Describe the tests and expected observations.',
    answer: 'Add excess NH₃ to get deep blue solution [Cu(NH₃)₄]²⁺, or add K₄[Fe(CN)₆] for chocolate brown precipitate.',
    explanation: `Test 1 - Ammonia test:
Step 1: Add dilute NH₃ → Light blue ppt of Cu(OH)₂
Step 2: Add excess NH₃ → Ppt dissolves to give deep blue-violet solution

Cu²⁺ + 2NH₃ + 2H₂O → Cu(OH)₂ + 2NH₄⁺ (light blue ppt)
Cu(OH)₂ + 4NH₃ → [Cu(NH₃)₄]²⁺ + 2OH⁻ (deep blue)

Test 2 - K₄[Fe(CN)₆] test:
2Cu²⁺ + [Fe(CN)₆]⁴⁻ → Cu₂[Fe(CN)₆] (chocolate brown ppt)

Test 3 - NaOH test:
Cu²⁺ + 2OH⁻ → Cu(OH)₂ (light blue ppt)
On heating: Cu(OH)₂ → CuO + H₂O (black ppt)`,
    difficulty: 'medium',
    tags: ['qualitative analysis', 'Cu2+', 'ammonia test', 'confirmatory test']
  },

  // ===== FLAME TEST =====
  {
    id: 'pp-chem-010-2023',
    year: 2023,
    subject: 'chemistry',
    practicalId: 'chem-010',
    paperType: 'main',
    questionNumber: '6(a)',
    marks: 4,
    question: 'Complete the following table for flame test colors:\n\n| Metal Ion | Flame Color |\n|-----------|-------------|\n| Na⁺       | ?           |\n| K⁺        | ?           |\n| Ca²⁺      | ?           |\n| Ba²⁺      | ?           |',
    answer: 'Na⁺ - Golden yellow, K⁺ - Lilac/Violet, Ca²⁺ - Brick red/Orange-red, Ba²⁺ - Apple green',
    explanation: `Flame colors are due to electronic transitions:
When metal ions are heated, electrons absorb energy and jump to higher energy levels. When they return to ground state, they emit light of specific wavelengths.

Each metal has characteristic energy gaps, producing specific colors:
- Na⁺: Golden yellow (589 nm - sodium D line)
- K⁺: Lilac/Violet (766 nm, 770 nm)
- Ca²⁺: Brick red/Orange-red (622 nm)
- Ba²⁺: Apple green (524 nm)
- Li⁺: Crimson red (671 nm)
- Cu²⁺: Blue-green (510 nm)

Note: Sodium's yellow flame is very intense and can mask other colors. Use blue cobalt glass to filter it when testing for potassium.`,
    difficulty: 'easy',
    tags: ['flame test', 'alkali metals', 'alkaline earth metals', 'colors']
  },
  {
    id: 'pp-chem-010-2021',
    year: 2021,
    subject: 'chemistry',
    practicalId: 'chem-010',
    paperType: 'main',
    questionNumber: '6(b)',
    marks: 3,
    question: 'Why is a blue cobalt glass used when testing for potassium by flame test?',
    answer: 'Blue cobalt glass absorbs the intense yellow light from sodium, allowing the lilac color of potassium to be seen clearly.',
    explanation: `Sodium contamination is very common (from sweat, glass, etc.) and produces an intense yellow flame that masks other colors.

Blue cobalt glass:
1. Absorbs yellow light (sodium, ~589 nm)
2. Transmits violet/blue light (potassium, ~766 nm)
3. Allows the observer to see the lilac color of potassium
4. Essential when sodium and potassium are both present

Without the cobalt glass, the potassium flame would appear yellow due to sodium contamination.`,
    difficulty: 'easy',
    tags: ['flame test', 'cobalt glass', 'potassium', 'sodium interference']
  }
];

// Helper function to get questions for a specific practical
export function getQuestionsForPractical(practicalId: string): PastPaperQuestion[] {
  return pastPaperQuestions.filter(q => q.practicalId === practicalId);
}

// Helper function to get questions by year
export function getQuestionsByYear(year: number): PastPaperQuestion[] {
  return pastPaperQuestions.filter(q => q.year === year);
}

// Helper function to get questions by difficulty
export function getQuestionsByDifficulty(difficulty: 'easy' | 'medium' | 'hard'): PastPaperQuestion[] {
  return pastPaperQuestions.filter(q => q.difficulty === difficulty);
}

// Get available years
export function getAvailableYears(): number[] {
  const years = [...new Set(pastPaperQuestions.map(q => q.year))];
  return years.sort((a, b) => b - a);
}
