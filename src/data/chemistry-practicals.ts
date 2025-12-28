import { Practical, Indicator, Ion } from '@/types';

export const chemistryPracticals: Practical[] = [
  // Volumetric Analysis - Titrations
  {
    id: 'chem-001',
    title: 'Acid-Base Titration: HCl vs NaOH',
    titleSinhala: 'අම්ල-භෂ්ම ටයිට්‍රේෂන්: HCl එදිරිව NaOH',
    description: 'Determine the concentration of an unknown NaOH solution by titrating with standardized HCl using phenolphthalein indicator.',
    subject: 'chemistry',
    unit: 3,
    unitName: 'Chemical Calculations',
    category: 'Volumetric Analysis',
    difficulty: 'basic',
    duration: '45 mins',
    apparatus: [
      'Burette (50 mL)',
      'Pipette (25 mL)',
      'Conical flask (250 mL)',
      'Burette stand',
      'White tile',
      'Pipette filler',
      'Wash bottle'
    ],
    theory: `Acid-base titrations involve the neutralization reaction between an acid and a base.

**Reaction:**
HCl + NaOH → NaCl + H₂O

**Mole Ratio:** 1:1

**Calculation:**
At equivalence point: n(HCl) = n(NaOH)
C₁V₁ = C₂V₂

Where:
- C₁ = Concentration of HCl (mol/L)
- V₁ = Volume of HCl used (L)
- C₂ = Concentration of NaOH (mol/L)
- V₂ = Volume of NaOH pipetted (L)

**Indicator: Phenolphthalein**
- Colorless in acidic solution
- Pink/Magenta in basic solution
- Color change range: pH 8.2-10.0

**End Point:** Colorless → Pale pink (persistent for 30 seconds)`,
    procedure: [
      {
        step: 1,
        instruction: 'Rinse the burette with distilled water, then with HCl solution.',
        tip: 'This ensures no dilution of the acid.'
      },
      {
        step: 2,
        instruction: 'Fill the burette with standardized HCl and record the initial reading.',
        tip: 'Read the bottom of the meniscus at eye level.',
        warning: 'Ensure no air bubbles in the burette tip.'
      },
      {
        step: 3,
        instruction: 'Rinse the pipette with NaOH solution, then pipette 25 mL into the conical flask.',
        tip: 'Touch the pipette tip to the flask wall to deliver the last drop.'
      },
      {
        step: 4,
        instruction: 'Add 2-3 drops of phenolphthalein indicator. The solution turns pink.',
        tip: 'Do not add too much indicator as it may affect the end point.'
      },
      {
        step: 5,
        instruction: 'Place the flask on a white tile and position under the burette.',
        tip: 'The white tile helps observe the color change clearly.'
      },
      {
        step: 6,
        instruction: 'Add HCl slowly while swirling. Near the endpoint, add drop by drop.',
        warning: 'Slow addition near endpoint prevents overshooting.'
      },
      {
        step: 7,
        instruction: 'Stop when the pink color just disappears and remains colorless for 30 seconds.',
        tip: 'The first permanent color change is the endpoint.'
      },
      {
        step: 8,
        instruction: 'Record the final burette reading. Repeat until concordant results (within 0.1 mL).',
        tip: 'At least 3 concordant readings are required.'
      }
    ],
    precautions: [
      'Rinse apparatus with the solution to be used.',
      'Remove air bubbles from burette tip.',
      'Read meniscus at eye level.',
      'Add indicator sparingly.',
      'Swirl flask continuously during titration.',
      'Use a white tile to observe color change.',
      'Record readings to 0.05 mL accuracy.'
    ],
    graphType: 'none',
    simulationType: 'titration',
    colorChanges: [
      {
        stage: 'Initial',
        fromColor: '#FF69B4',
        toColor: '#FF69B4',
        description: 'Pink NaOH solution with phenolphthalein',
        trigger: 'Adding indicator to NaOH'
      },
      {
        stage: 'Near Endpoint',
        fromColor: '#FF69B4',
        toColor: '#FFB6C1',
        description: 'Fading pink as neutralization nears completion',
        trigger: 'Adding HCl drops'
      },
      {
        stage: 'Endpoint',
        fromColor: '#FFB6C1',
        toColor: '#FFFFFF',
        description: 'Colorless - neutralization complete',
        trigger: 'Final drop of HCl'
      }
    ]
  },
  {
    id: 'chem-002',
    title: 'Redox Titration: KMnO₄ vs Oxalic Acid',
    titleSinhala: 'ඔක්සිකරණ-අවකරණ ටයිට්‍රේෂන්: KMnO₄ එදිරිව ඔක්සැලික් අම්ලය',
    description: 'Standardize potassium permanganate solution using oxalic acid as a primary standard. This is a self-indicating titration.',
    subject: 'chemistry',
    unit: 3,
    unitName: 'Chemical Calculations',
    category: 'Volumetric Analysis',
    difficulty: 'intermediate',
    duration: '60 mins',
    apparatus: [
      'Burette (50 mL)',
      'Pipette (25 mL)',
      'Conical flask (250 mL)',
      'Burette stand',
      'Hot water bath',
      'Thermometer',
      'White tile'
    ],
    theory: `Potassium permanganate is a strong oxidizing agent that reacts with oxalic acid in acidic medium.

**Reaction (in acidic medium):**
2KMnO₄ + 5H₂C₂O₄ + 3H₂SO₄ → 2MnSO₄ + K₂SO₄ + 10CO₂ + 8H₂O

**Half Reactions:**
Oxidation: H₂C₂O₄ → 2CO₂ + 2H⁺ + 2e⁻
Reduction: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O

**Mole Ratio:** KMnO₄ : H₂C₂O₄ = 2:5

**Self-Indicating:**
- KMnO₄ (purple, Mn⁷⁺) → Mn²⁺ (colorless)
- End point: First permanent pink color

**Why Heat is Required:**
The reaction is slow at room temperature. Heating to 60-70°C speeds up the reaction.

**Calculation:**
(2/5) × n(H₂C₂O₄) = n(KMnO₄)`,
    procedure: [
      {
        step: 1,
        instruction: 'Prepare the burette with KMnO₄ solution and record initial reading.',
        tip: 'Read top of meniscus for purple solution.',
        warning: 'KMnO₄ stains - handle carefully.'
      },
      {
        step: 2,
        instruction: 'Pipette 25 mL of oxalic acid solution into a conical flask.',
        tip: 'Rinse pipette with oxalic acid solution first.'
      },
      {
        step: 3,
        instruction: 'Add 20 mL of dilute H₂SO₄ (1:4) to acidify.',
        warning: 'Always add acid to water, never water to acid.'
      },
      {
        step: 4,
        instruction: 'Heat the flask in water bath to 60-70°C.',
        tip: 'Do not boil. Temperature is critical for reaction speed.',
        warning: 'Use tongs to handle hot flask.'
      },
      {
        step: 5,
        instruction: 'Add KMnO₄ from burette while swirling. Wait for decolorization.',
        tip: 'First drops may take time to decolorize. Later additions decolorize quickly.'
      },
      {
        step: 6,
        instruction: 'Continue adding drop by drop near the endpoint.',
        tip: 'The solution gets hot from the exothermic reaction.'
      },
      {
        step: 7,
        instruction: 'Stop when a pale pink color persists for 30 seconds.',
        tip: 'This is the endpoint - excess KMnO₄ gives pink color.'
      },
      {
        step: 8,
        instruction: 'Record final reading. Repeat for concordant results.',
        tip: 'Reheat solution if it cools below 60°C during titration.'
      }
    ],
    precautions: [
      'Maintain temperature at 60-70°C throughout.',
      'Do not use HCl (reacts with KMnO₄).',
      'Ensure complete decolorization before adding more KMnO₄.',
      'Read meniscus from top for dark solutions.',
      'Handle KMnO₄ carefully to avoid stains.',
      'Do not add excess acid.',
      'Keep the solution acidic with H₂SO₄.'
    ],
    graphType: 'none',
    simulationType: 'titration',
    colorChanges: [
      {
        stage: 'Initial',
        fromColor: '#FFFFFF',
        toColor: '#FFFFFF',
        description: 'Colorless acidified oxalic acid',
        trigger: 'Initial solution'
      },
      {
        stage: 'During Titration',
        fromColor: '#8B008B',
        toColor: '#FFFFFF',
        description: 'Purple KMnO₄ drops decolorize instantly',
        trigger: 'Adding KMnO₄'
      },
      {
        stage: 'Endpoint',
        fromColor: '#FFFFFF',
        toColor: '#FFB6C1',
        description: 'Permanent pale pink (excess KMnO₄)',
        trigger: 'Endpoint reached'
      }
    ]
  },
  {
    id: 'chem-003',
    title: 'Iodometric Titration: Determination of Copper',
    titleSinhala: 'අයඩෝමිතික ටයිට්‍රේෂන්: තඹ ප්‍රමාණය නිර්ණය කිරීම',
    description: 'Determine the concentration of Cu²⁺ ions using iodometric titration with sodium thiosulfate.',
    subject: 'chemistry',
    unit: 3,
    unitName: 'Chemical Calculations',
    category: 'Volumetric Analysis',
    difficulty: 'advanced',
    duration: '60 mins',
    apparatus: [
      'Burette (50 mL)',
      'Pipette (25 mL)',
      'Conical flask (250 mL)',
      'Burette stand',
      'Dropping bottle for starch',
      'White tile'
    ],
    theory: `Iodometry involves the indirect determination of oxidizing agents through iodine liberation.

**Reactions:**
Step 1: 2Cu²⁺ + 4I⁻ → 2CuI↓ + I₂
Step 2: I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻

**Mole Ratios:**
Cu²⁺ : I₂ = 2:1
I₂ : Na₂S₂O₃ = 1:2
Therefore: Cu²⁺ : Na₂S₂O₃ = 1:1

**Indicator: Starch**
- Blue-black color with I₂
- Add near endpoint when brown I₂ color fades to pale yellow
- Endpoint: Blue → Colorless

**Why Add Starch Late:**
Adding starch too early can cause incomplete decolorization due to starch-I₂ complex formation.`,
    procedure: [
      {
        step: 1,
        instruction: 'Fill burette with standardized Na₂S₂O₃ solution.',
        tip: 'Prepare fresh thiosulfate solution as it degrades.'
      },
      {
        step: 2,
        instruction: 'Pipette 25 mL of Cu²⁺ solution into a conical flask.',
        tip: 'Solution appears blue due to Cu²⁺ ions.'
      },
      {
        step: 3,
        instruction: 'Add excess KI solution (about 10 mL). Brown color appears.',
        tip: 'Iodine is liberated, giving brown color.'
      },
      {
        step: 4,
        instruction: 'Titrate with Na₂S₂O₃ while swirling continuously.',
        tip: 'The brown color fades to yellow as I₂ is reduced.'
      },
      {
        step: 5,
        instruction: 'When color becomes pale yellow, add 1-2 mL of starch indicator.',
        warning: 'Do not add starch too early - affects endpoint.',
        tip: 'Solution turns blue-black.'
      },
      {
        step: 6,
        instruction: 'Continue titrating drop by drop.',
        tip: 'The blue color gradually fades.'
      },
      {
        step: 7,
        instruction: 'Stop when blue color disappears, leaving a milky white solution.',
        tip: 'The white precipitate is CuI.'
      },
      {
        step: 8,
        instruction: 'Record final reading. Repeat for concordant results.',
        tip: 'Shake vigorously near endpoint to release adsorbed I₂.'
      }
    ],
    precautions: [
      'Add KI in excess to ensure complete reaction.',
      'Add starch indicator only near the endpoint.',
      'Shake vigorously to release adsorbed iodine.',
      'Use freshly prepared Na₂S₂O₃ solution.',
      'Keep the solution away from direct sunlight.',
      'Ensure proper mixing during titration.',
      'Watch for the white CuI precipitate at endpoint.'
    ],
    graphType: 'none',
    simulationType: 'titration',
    colorChanges: [
      {
        stage: 'Initial',
        fromColor: '#4169E1',
        toColor: '#4169E1',
        description: 'Blue Cu²⁺ solution',
        trigger: 'Initial solution'
      },
      {
        stage: 'After KI Addition',
        fromColor: '#4169E1',
        toColor: '#8B4513',
        description: 'Brown color (I₂ liberated)',
        trigger: 'Adding KI'
      },
      {
        stage: 'During Titration',
        fromColor: '#8B4513',
        toColor: '#DAA520',
        description: 'Brown fades to pale yellow',
        trigger: 'Adding Na₂S₂O₃'
      },
      {
        stage: 'After Starch',
        fromColor: '#DAA520',
        toColor: '#000080',
        description: 'Dark blue-black color',
        trigger: 'Adding starch indicator'
      },
      {
        stage: 'Endpoint',
        fromColor: '#000080',
        toColor: '#FFFAFA',
        description: 'Milky white (CuI precipitate)',
        trigger: 'Endpoint reached'
      }
    ]
  },
  // Qualitative Analysis - Cations
  {
    id: 'chem-004',
    title: 'Identification of Fe²⁺ and Fe³⁺ Ions',
    titleSinhala: 'Fe²⁺ සහ Fe³⁺ අයන හඳුනාගැනීම',
    description: 'Distinguish between ferrous (Fe²⁺) and ferric (Fe³⁺) ions using specific reagent tests.',
    subject: 'chemistry',
    unit: 6,
    unitName: 'Chemistry of s, p, and d Block Elements',
    category: 'Qualitative Analysis - Cations',
    difficulty: 'intermediate',
    duration: '45 mins',
    apparatus: [
      'Test tubes',
      'Test tube rack',
      'Dropper',
      'Bunsen burner',
      'Iron(II) sulfate solution',
      'Iron(III) chloride solution',
      'NaOH solution',
      'KSCN solution',
      'K₄[Fe(CN)₆] solution',
      'K₃[Fe(CN)₆] solution'
    ],
    theory: `Iron exists in two common oxidation states: Fe²⁺ (ferrous) and Fe³⁺ (ferric).

**Tests for Fe²⁺:**
1. NaOH: Dirty green precipitate → Fe(OH)₂
   On standing, turns brown due to oxidation
2. K₃[Fe(CN)₆]: Dark blue precipitate (Turnbull's blue)
3. KSCN: No color (or very pale)

**Tests for Fe³⁺:**
1. NaOH: Reddish-brown precipitate → Fe(OH)₃
2. K₄[Fe(CN)₆]: Prussian blue precipitate
3. KSCN: Blood red color → [Fe(SCN)]²⁺

**Colors:**
- Fe²⁺ solutions: Pale green
- Fe³⁺ solutions: Yellow to brown
- Fe(OH)₂: Dirty green
- Fe(OH)₃: Reddish-brown`,
    procedure: [
      {
        step: 1,
        instruction: 'Take 2 mL of the given solution in a test tube.',
        tip: 'Observe the initial color of the solution.'
      },
      {
        step: 2,
        instruction: 'Add a few drops of NaOH solution.',
        tip: 'Observe the color of the precipitate formed.'
      },
      {
        step: 3,
        instruction: 'If green precipitate forms, it indicates Fe²⁺. If brown, it indicates Fe³⁺.',
        warning: 'Fe(OH)₂ oxidizes quickly in air to Fe(OH)₃.'
      },
      {
        step: 4,
        instruction: 'Take fresh solution. Add KSCN (potassium thiocyanate).',
        tip: 'Blood red color confirms Fe³⁺.'
      },
      {
        step: 5,
        instruction: 'Take fresh solution. Add K₄[Fe(CN)₆] (potassium ferrocyanide).',
        tip: 'Prussian blue precipitate confirms Fe³⁺.'
      },
      {
        step: 6,
        instruction: 'Take fresh solution. Add K₃[Fe(CN)₆] (potassium ferricyanide).',
        tip: "Dark blue precipitate (Turnbull's blue) confirms Fe²⁺."
      },
      {
        step: 7,
        instruction: 'Record all observations in a table format.',
        tip: 'Compare with expected results.'
      },
      {
        step: 8,
        instruction: 'Conclude whether the solution contains Fe²⁺ or Fe³⁺ or both.',
        tip: 'Some solutions may contain a mixture of both ions.'
      }
    ],
    precautions: [
      'Use fresh solutions for accurate results.',
      'Fe²⁺ solutions oxidize easily - test quickly.',
      'Clean test tubes between tests.',
      'Add reagents dropwise for clear observations.',
      'Use dilute solutions for best color observation.',
      'Handle chemicals carefully.',
      'Dispose of chemical waste properly.'
    ],
    graphType: 'none',
    simulationType: 'qualitative',
    colorChanges: [
      {
        stage: 'Fe²⁺ + NaOH',
        fromColor: '#90EE90',
        toColor: '#556B2F',
        description: 'Pale green → Dirty green precipitate',
        trigger: 'Adding NaOH to Fe²⁺'
      },
      {
        stage: 'Fe³⁺ + NaOH',
        fromColor: '#DAA520',
        toColor: '#8B4513',
        description: 'Yellow → Reddish-brown precipitate',
        trigger: 'Adding NaOH to Fe³⁺'
      },
      {
        stage: 'Fe³⁺ + KSCN',
        fromColor: '#DAA520',
        toColor: '#8B0000',
        description: 'Yellow → Blood red solution',
        trigger: 'Adding KSCN to Fe³⁺'
      },
      {
        stage: 'Fe³⁺ + K₄[Fe(CN)₆]',
        fromColor: '#DAA520',
        toColor: '#000080',
        description: 'Yellow → Prussian blue precipitate',
        trigger: 'Adding ferrocyanide to Fe³⁺'
      }
    ]
  },
  {
    id: 'chem-005',
    title: 'Identification of Cu²⁺ Ions',
    titleSinhala: 'Cu²⁺ අයන හඳුනාගැනීම',
    description: 'Identify copper(II) ions using characteristic color reactions with various reagents.',
    subject: 'chemistry',
    unit: 6,
    unitName: 'Chemistry of s, p, and d Block Elements',
    category: 'Qualitative Analysis - Cations',
    difficulty: 'basic',
    duration: '30 mins',
    apparatus: [
      'Test tubes',
      'Test tube rack',
      'Dropper',
      'Copper sulfate solution',
      'NaOH solution',
      'Ammonia solution (dilute and concentrated)',
      'K₄[Fe(CN)₆] solution'
    ],
    theory: `Copper(II) ions produce characteristic colored compounds and complexes.

**Tests for Cu²⁺:**
1. **NaOH:** Light blue precipitate → Cu(OH)₂
   Cu²⁺ + 2OH⁻ → Cu(OH)₂↓

2. **Dilute NH₃:** Light blue precipitate → Cu(OH)₂
   Cu²⁺ + 2NH₃ + 2H₂O → Cu(OH)₂↓ + 2NH₄⁺

3. **Excess NH₃:** Deep blue solution → [Cu(NH₃)₄]²⁺
   Cu(OH)₂ + 4NH₃ → [Cu(NH₃)₄]²⁺ + 2OH⁻
   (Tetraamminecopper(II) complex)

4. **K₄[Fe(CN)₆]:** Chocolate brown precipitate
   2Cu²⁺ + [Fe(CN)₆]⁴⁻ → Cu₂[Fe(CN)₆]↓

**Characteristic Color:**
- Cu²⁺ solutions: Blue
- Cu(OH)₂: Light blue
- [Cu(NH₃)₄]²⁺: Deep blue-violet`,
    procedure: [
      {
        step: 1,
        instruction: 'Take 2 mL of Cu²⁺ solution. Note the blue color.',
        tip: 'The blue color is due to [Cu(H₂O)₆]²⁺ complex.'
      },
      {
        step: 2,
        instruction: 'Add a few drops of NaOH solution.',
        tip: 'Light blue precipitate of Cu(OH)₂ forms.'
      },
      {
        step: 3,
        instruction: 'Heat the precipitate gently.',
        tip: 'Cu(OH)₂ turns black (CuO) on heating.'
      },
      {
        step: 4,
        instruction: 'Take fresh solution. Add dilute NH₃ dropwise.',
        tip: 'Light blue precipitate forms initially.'
      },
      {
        step: 5,
        instruction: 'Add excess NH₃ solution.',
        tip: 'Precipitate dissolves to give deep blue-violet solution.'
      },
      {
        step: 6,
        instruction: 'Take fresh solution. Add K₄[Fe(CN)₆] solution.',
        tip: 'Chocolate brown precipitate confirms Cu²⁺.'
      },
      {
        step: 7,
        instruction: 'Record all observations systematically.',
        tip: 'Note colors before and after each reagent.'
      },
      {
        step: 8,
        instruction: 'Confirm the presence of Cu²⁺ based on results.',
        tip: 'Deep blue with excess NH₃ is confirmatory.'
      }
    ],
    precautions: [
      'Use dilute solutions for clear color observations.',
      'Add NH₃ in a well-ventilated area.',
      'Heat gently to avoid splattering.',
      'Clean apparatus between tests.',
      'Record colors accurately.',
      'Handle ammonia with care - irritating odor.'
    ],
    graphType: 'none',
    simulationType: 'qualitative',
    colorChanges: [
      {
        stage: 'Initial Cu²⁺',
        fromColor: '#4169E1',
        toColor: '#4169E1',
        description: 'Blue solution of Cu²⁺',
        trigger: 'Initial solution'
      },
      {
        stage: 'Cu²⁺ + NaOH',
        fromColor: '#4169E1',
        toColor: '#87CEEB',
        description: 'Light blue precipitate Cu(OH)₂',
        trigger: 'Adding NaOH'
      },
      {
        stage: 'Cu²⁺ + excess NH₃',
        fromColor: '#87CEEB',
        toColor: '#4B0082',
        description: 'Deep blue-violet [Cu(NH₃)₄]²⁺ complex',
        trigger: 'Adding excess ammonia'
      },
      {
        stage: 'Cu²⁺ + K₄[Fe(CN)₆]',
        fromColor: '#4169E1',
        toColor: '#8B4513',
        description: 'Chocolate brown precipitate',
        trigger: 'Adding ferrocyanide'
      }
    ]
  },
  // Qualitative Analysis - Anions
  {
    id: 'chem-006',
    title: 'Identification of Carbonate (CO₃²⁻) Ion',
    titleSinhala: 'කාබනේට් (CO₃²⁻) අයනය හඳුනාගැනීම',
    description: 'Identify the carbonate ion using the characteristic effervescence with dilute acids and limewater test.',
    subject: 'chemistry',
    unit: 6,
    unitName: 'Chemistry of s, p, and d Block Elements',
    category: 'Qualitative Analysis - Anions',
    difficulty: 'basic',
    duration: '30 mins',
    apparatus: [
      'Test tubes',
      'Test tube with delivery tube',
      'Dropper',
      'Sodium carbonate solution',
      'Dilute HCl',
      'Limewater (Ca(OH)₂ solution)',
      'Test tube rack'
    ],
    theory: `Carbonate ions react with dilute acids to produce carbon dioxide gas.

**Reaction with Acid:**
CO₃²⁻ + 2H⁺ → H₂O + CO₂↑

**Limewater Test:**
Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O
(Milky white precipitate)

With excess CO₂:
CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂
(Clear solution again)

**Observations:**
1. Effervescence (bubbles) with dilute acid
2. Gas turns limewater milky
3. Prolonged passage clears the milky solution

**Note:** Bicarbonate (HCO₃⁻) gives same test but slower effervescence.`,
    procedure: [
      {
        step: 1,
        instruction: 'Take a small amount of carbonate salt or solution in a test tube.',
        tip: 'If solid, add a little water.'
      },
      {
        step: 2,
        instruction: 'Add dilute HCl slowly.',
        tip: 'Observe for effervescence (gas bubbles).'
      },
      {
        step: 3,
        instruction: 'Set up a delivery tube leading to another test tube containing limewater.',
        tip: 'Ensure the delivery tube is above the limewater surface.'
      },
      {
        step: 4,
        instruction: 'Pass the evolved gas through limewater.',
        tip: 'Observe the change in limewater.'
      },
      {
        step: 5,
        instruction: 'Note that limewater turns milky white.',
        tip: 'This confirms CO₂ gas evolution.'
      },
      {
        step: 6,
        instruction: 'Continue passing gas - milky solution may become clear again.',
        tip: 'This is due to formation of soluble Ca(HCO₃)₂.'
      },
      {
        step: 7,
        instruction: 'Record all observations.',
        tip: 'Note timing and intensity of effervescence.'
      },
      {
        step: 8,
        instruction: 'Confirm presence of CO₃²⁻ ion.',
        tip: 'Milky limewater is confirmatory test.'
      }
    ],
    precautions: [
      'Use freshly prepared limewater.',
      'Add acid slowly to observe effervescence clearly.',
      'Ensure gas passes through limewater, not into it.',
      'Do not shake the limewater during the test.',
      'Use dilute acid only.',
      'Keep apparatus dry before use.'
    ],
    graphType: 'none',
    simulationType: 'qualitative',
    colorChanges: [
      {
        stage: 'Acid Addition',
        fromColor: '#FFFFFF',
        toColor: '#FFFFFF',
        description: 'Effervescence observed (CO₂ bubbles)',
        trigger: 'Adding dilute HCl'
      },
      {
        stage: 'Limewater Test',
        fromColor: '#FFFFFF',
        toColor: '#F5F5DC',
        description: 'Limewater turns milky white',
        trigger: 'CO₂ passing through limewater'
      },
      {
        stage: 'Excess CO₂',
        fromColor: '#F5F5DC',
        toColor: '#FFFFFF',
        description: 'Milky solution turns clear again',
        trigger: 'Excess CO₂ passed'
      }
    ]
  },
  {
    id: 'chem-007',
    title: 'Identification of Chloride (Cl⁻) Ion',
    titleSinhala: 'ක්ලෝරයිඩ් (Cl⁻) අයනය හඳුනාගැනීම',
    description: 'Identify the chloride ion using silver nitrate solution and observe the characteristic white precipitate.',
    subject: 'chemistry',
    unit: 6,
    unitName: 'Chemistry of s, p, and d Block Elements',
    category: 'Qualitative Analysis - Anions',
    difficulty: 'basic',
    duration: '30 mins',
    apparatus: [
      'Test tubes',
      'Dropper',
      'Sodium chloride solution',
      'Silver nitrate solution (AgNO₃)',
      'Dilute nitric acid',
      'Ammonia solution',
      'Test tube rack'
    ],
    theory: `Chloride ions form a characteristic white precipitate with silver nitrate.

**Reaction:**
Cl⁻ + Ag⁺ → AgCl↓ (white precipitate)

**Confirmatory Test (Solubility in NH₃):**
AgCl + 2NH₃ → [Ag(NH₃)₂]⁺ + Cl⁻
(Dissolves in dilute NH₃)

**Comparison with Other Halides:**
| Halide | AgX Color | Solubility in NH₃ |
|--------|-----------|-------------------|
| Cl⁻    | White     | Soluble in dilute |
| Br⁻    | Cream     | Soluble in conc.  |
| I⁻     | Yellow    | Insoluble         |

**Note:** Acidify with HNO₃ to prevent interference from carbonate/sulfite.`,
    procedure: [
      {
        step: 1,
        instruction: 'Take 2 mL of the chloride solution in a test tube.',
        tip: 'Ensure the solution is clear.'
      },
      {
        step: 2,
        instruction: 'Acidify with a few drops of dilute HNO₃.',
        tip: 'This prevents carbonate/sulfite interference.'
      },
      {
        step: 3,
        instruction: 'Add a few drops of AgNO₃ solution.',
        tip: 'Observe the color of precipitate formed.'
      },
      {
        step: 4,
        instruction: 'A white curdy precipitate confirms chloride.',
        tip: 'AgCl is white and curdy in appearance.'
      },
      {
        step: 5,
        instruction: 'Add dilute ammonia solution to the precipitate.',
        tip: 'AgCl dissolves in dilute NH₃.'
      },
      {
        step: 6,
        instruction: 'Add dilute HNO₃ to the clear solution.',
        tip: 'White precipitate reappears (AgCl reforms).'
      },
      {
        step: 7,
        instruction: 'Expose precipitate to sunlight (optional).',
        tip: 'AgCl turns grey/violet in light (photosensitive).'
      },
      {
        step: 8,
        instruction: 'Confirm presence of Cl⁻ ion based on observations.',
        tip: 'Solubility in dilute NH₃ distinguishes from Br⁻ and I⁻.'
      }
    ],
    precautions: [
      'Always acidify with HNO₃ before adding AgNO₃.',
      'Use dilute ammonia for the solubility test.',
      'Handle AgNO₃ carefully - causes black stains.',
      'Protect from light during the test.',
      'Do not use HCl for acidification.',
      'Keep AgNO₃ bottle tightly closed.'
    ],
    graphType: 'none',
    simulationType: 'qualitative',
    colorChanges: [
      {
        stage: 'AgNO₃ Addition',
        fromColor: '#FFFFFF',
        toColor: '#FFFAFA',
        description: 'White curdy precipitate (AgCl)',
        trigger: 'Adding AgNO₃'
      },
      {
        stage: 'NH₃ Addition',
        fromColor: '#FFFAFA',
        toColor: '#FFFFFF',
        description: 'Precipitate dissolves - clear solution',
        trigger: 'Adding dilute NH₃'
      },
      {
        stage: 'HNO₃ Acidification',
        fromColor: '#FFFFFF',
        toColor: '#FFFAFA',
        description: 'White precipitate reforms',
        trigger: 'Adding dilute HNO₃'
      }
    ]
  },
  // Organic Tests
  {
    id: 'chem-008',
    title: "Tollens' Test (Silver Mirror Test)",
    titleSinhala: 'ටොලන්ස් පරීක්ෂණය (රිදී දර්පණ පරීක්ෂණය)',
    description: "Identify aldehydes using Tollens' reagent. Aldehydes reduce Ag⁺ to metallic silver, forming a silver mirror.",
    subject: 'chemistry',
    unit: 9,
    unitName: 'Oxygen-Containing Organic Compounds',
    category: 'Organic Tests',
    difficulty: 'intermediate',
    duration: '45 mins',
    apparatus: [
      'Test tubes (clean)',
      'Water bath',
      'Dropper',
      'Silver nitrate solution',
      'Ammonia solution (dilute)',
      'Aldehyde sample (formaldehyde/acetaldehyde)',
      'Ketone sample (acetone) for comparison'
    ],
    theory: `Tollens' test distinguishes aldehydes from ketones.

**Tollens' Reagent:** [Ag(NH₃)₂]⁺ (Ammoniacal silver nitrate)

**Preparation:**
AgNO₃ + 2NH₃ → [Ag(NH₃)₂]⁺ + NO₃⁻

**Reaction with Aldehydes:**
R-CHO + 2[Ag(NH₃)₂]⁺ + 2OH⁻ → RCOO⁻ + 2Ag↓ + 4NH₃ + H₂O

**Positive Test:** Silver mirror on test tube walls

**Negative Test:** No silver mirror (ketones)

**Why Ketones Don't React:**
Ketones cannot be easily oxidized as they lack the aldehyde H.
They would need C-C bond cleavage.`,
    procedure: [
      {
        step: 1,
        instruction: 'Clean a test tube thoroughly with NaOH and rinse with distilled water.',
        tip: 'A grease-free tube is essential for mirror formation.'
      },
      {
        step: 2,
        instruction: 'Add 2 mL of AgNO₃ solution to the clean test tube.',
        tip: 'Use 0.1 M AgNO₃ solution.'
      },
      {
        step: 3,
        instruction: 'Add dilute NH₃ dropwise until the brown precipitate just dissolves.',
        warning: 'Do not add excess NH₃.',
        tip: 'This forms [Ag(NH₃)₂]⁺ - Tollens reagent.'
      },
      {
        step: 4,
        instruction: 'Add a few drops of the aldehyde sample.',
        tip: 'Gently swirl to mix.'
      },
      {
        step: 5,
        instruction: 'Place the tube in a warm water bath (about 60°C).',
        warning: 'Do not heat directly - explosive silver compounds may form.',
        tip: 'Leave for 5-10 minutes.'
      },
      {
        step: 6,
        instruction: 'Observe the formation of a silver mirror on the tube walls.',
        tip: 'Silver deposits as a shiny metallic coating.'
      },
      {
        step: 7,
        instruction: 'Repeat with a ketone sample (negative control).',
        tip: 'No silver mirror should form with ketones.'
      },
      {
        step: 8,
        instruction: 'Record observations and compare.',
        warning: 'Dispose of Tollens reagent immediately - can form explosive compounds.'
      }
    ],
    precautions: [
      'Use a scrupulously clean test tube.',
      'Prepare Tollens reagent fresh before use.',
      'Do not heat directly - use water bath only.',
      'Dispose of reagent immediately after use.',
      'Never store Tollens reagent.',
      'Handle AgNO₃ with care - causes stains.',
      'Do not add excess ammonia.'
    ],
    graphType: 'none',
    simulationType: 'organic',
    colorChanges: [
      {
        stage: 'Reagent Preparation',
        fromColor: '#8B4513',
        toColor: '#FFFFFF',
        description: 'Brown ppt → Clear [Ag(NH₃)₂]⁺ solution',
        trigger: 'Adding NH₃ to AgNO₃'
      },
      {
        stage: 'Positive Test',
        fromColor: '#FFFFFF',
        toColor: '#C0C0C0',
        description: 'Silver mirror forms on tube walls',
        trigger: 'Heating with aldehyde'
      }
    ]
  },
  {
    id: 'chem-009',
    title: "Fehling's Test for Aldehydes",
    titleSinhala: 'ෆේලිංස් පරීක්ෂණය ඇල්ඩිහයිඩ සඳහා',
    description: "Identify reducing sugars and aldehydes using Fehling's reagent. A brick-red precipitate indicates a positive test.",
    subject: 'chemistry',
    unit: 9,
    unitName: 'Oxygen-Containing Organic Compounds',
    category: 'Organic Tests',
    difficulty: 'intermediate',
    duration: '45 mins',
    apparatus: [
      'Test tubes',
      'Bunsen burner',
      'Test tube holder',
      "Fehling's A solution (CuSO₄)",
      "Fehling's B solution (NaOH + Tartrate)",
      'Glucose solution',
      'Acetone (negative control)'
    ],
    theory: `Fehling's test identifies aldehydes and reducing sugars.

**Fehling's Reagent:**
- Fehling's A: CuSO₄ solution (blue)
- Fehling's B: NaOH + Sodium potassium tartrate

**Reaction:**
R-CHO + 2Cu²⁺ + 5OH⁻ → RCOO⁻ + Cu₂O↓ + 3H₂O
                       (brick-red)

**Positive Test:** Blue → Brick-red precipitate (Cu₂O)

**Negative Test:** Solution remains blue

**Why Tartrate is Needed:**
Tartrate acts as a complexing agent to keep Cu²⁺ in solution at high pH.
Without it, Cu(OH)₂ would precipitate.

**Aldehydes that Give Positive Test:**
Aliphatic aldehydes (HCHO, CH₃CHO), reducing sugars (glucose, fructose)

**Ketones:** Generally negative (except α-hydroxy ketones)`,
    procedure: [
      {
        step: 1,
        instruction: "Take 1 mL each of Fehling's A and Fehling's B in a test tube.",
        tip: 'Equal volumes give a deep blue solution.'
      },
      {
        step: 2,
        instruction: 'Mix well by gently swirling.',
        tip: 'The mixture is the working reagent.'
      },
      {
        step: 3,
        instruction: 'Add 0.5 mL of the aldehyde/glucose solution.',
        tip: 'Ensure thorough mixing.'
      },
      {
        step: 4,
        instruction: 'Heat the mixture in a water bath or over a gentle flame.',
        warning: 'Point the tube away from yourself and others.'
      },
      {
        step: 5,
        instruction: 'Observe the color change from blue to green to yellow to brick-red.',
        tip: 'The color change is gradual.'
      },
      {
        step: 6,
        instruction: 'Note the formation of brick-red precipitate of Cu₂O.',
        tip: 'This confirms the presence of aldehyde/reducing sugar.'
      },
      {
        step: 7,
        instruction: 'Repeat with acetone (ketone) as a negative control.',
        tip: 'The solution should remain blue.'
      },
      {
        step: 8,
        instruction: 'Record and compare observations.',
        tip: 'Degree of reduction can indicate quantity.'
      }
    ],
    precautions: [
      'Mix equal volumes of A and B solutions.',
      'Use freshly mixed reagent.',
      'Heat gently to avoid bumping.',
      'Point tube away when heating.',
      'Use dilute solutions of test compounds.',
      'Compare with known positive and negative controls.',
      "Do not overheat - may decompose Fehling's solution."
    ],
    graphType: 'none',
    simulationType: 'organic',
    colorChanges: [
      {
        stage: 'Initial Reagent',
        fromColor: '#4169E1',
        toColor: '#4169E1',
        description: "Deep blue Fehling's solution",
        trigger: "Mixing Fehling's A and B"
      },
      {
        stage: 'During Heating',
        fromColor: '#4169E1',
        toColor: '#228B22',
        description: 'Blue → Green → Yellow',
        trigger: 'Heating begins'
      },
      {
        stage: 'Positive Result',
        fromColor: '#228B22',
        toColor: '#B22222',
        description: 'Brick-red precipitate (Cu₂O)',
        trigger: 'Continued heating'
      }
    ]
  },
  {
    id: 'chem-010',
    title: 'Flame Test for Alkali Metals',
    titleSinhala: 'ක්ෂාර ලෝහ සඳහා ගිනි පරීක්ෂණය',
    description: 'Identify alkali and alkaline earth metal ions by their characteristic flame colors.',
    subject: 'chemistry',
    unit: 6,
    unitName: 'Chemistry of s, p, and d Block Elements',
    category: 'Qualitative Analysis - Cations',
    difficulty: 'basic',
    duration: '30 mins',
    apparatus: [
      'Bunsen burner',
      'Platinum/Nichrome wire loop',
      'Watch glass',
      'Concentrated HCl',
      'Various metal salt solutions (NaCl, KCl, LiCl, CaCl₂, BaCl₂, CuCl₂)'
    ],
    theory: `When metal ions are heated in a flame, electrons are excited to higher energy levels and emit light as they return to ground state.

**Characteristic Flame Colors:**
| Metal Ion | Flame Color |
|-----------|-------------|
| Li⁺       | Crimson red |
| Na⁺       | Golden yellow |
| K⁺        | Lilac/Violet |
| Ca²⁺      | Brick red/Orange-red |
| Sr²⁺      | Crimson red |
| Ba²⁺      | Apple green |
| Cu²⁺      | Blue-green |

**Principle:**
Energy absorbed: E = hν = hc/λ
Each metal has characteristic energy gaps, producing specific wavelengths.

**Interference:**
Sodium gives intense yellow that can mask other colors.
Use blue cobalt glass to filter Na yellow and view K violet.`,
    procedure: [
      {
        step: 1,
        instruction: 'Clean the platinum/nichrome wire by dipping in conc. HCl and heating until no color is imparted to the flame.',
        tip: 'Repeat until flame is colorless.',
        warning: 'Handle conc. HCl with care.'
      },
      {
        step: 2,
        instruction: 'Dip the clean wire into the metal salt solution.',
        tip: 'Use dilute solutions for clearer colors.'
      },
      {
        step: 3,
        instruction: 'Introduce the wire into the non-luminous (blue) part of the Bunsen flame.',
        tip: 'The edge of the blue cone gives best results.'
      },
      {
        step: 4,
        instruction: 'Observe and record the flame color.',
        tip: 'The color may be brief - observe quickly.'
      },
      {
        step: 5,
        instruction: 'Clean the wire thoroughly before testing the next sample.',
        warning: 'Cross-contamination gives false results.'
      },
      {
        step: 6,
        instruction: 'Test potassium through blue cobalt glass.',
        tip: 'This filters out sodium yellow interference.'
      },
      {
        step: 7,
        instruction: 'Record all flame colors observed.',
        tip: 'Compare with reference colors.'
      },
      {
        step: 8,
        instruction: 'Identify the metal ions based on flame colors.',
        tip: 'Some colors are similar - use additional tests if needed.'
      }
    ],
    precautions: [
      'Clean wire thoroughly between tests.',
      'Use non-luminous flame for testing.',
      'Handle HCl with care in a well-ventilated area.',
      'Do not mix salt solutions.',
      'Observe colors quickly - they fade fast.',
      'Use cobalt glass for potassium identification.',
      'Keep flame away from flammable materials.'
    ],
    graphType: 'none',
    simulationType: 'qualitative',
    colorChanges: [
      {
        stage: 'Lithium',
        fromColor: '#0000FF',
        toColor: '#DC143C',
        description: 'Crimson red flame',
        trigger: 'LiCl in flame'
      },
      {
        stage: 'Sodium',
        fromColor: '#0000FF',
        toColor: '#FFD700',
        description: 'Intense golden yellow flame',
        trigger: 'NaCl in flame'
      },
      {
        stage: 'Potassium',
        fromColor: '#0000FF',
        toColor: '#EE82EE',
        description: 'Lilac/violet flame',
        trigger: 'KCl in flame'
      },
      {
        stage: 'Calcium',
        fromColor: '#0000FF',
        toColor: '#FF4500',
        description: 'Brick red/orange-red flame',
        trigger: 'CaCl₂ in flame'
      },
      {
        stage: 'Barium',
        fromColor: '#0000FF',
        toColor: '#7CFC00',
        description: 'Apple green flame',
        trigger: 'BaCl₂ in flame'
      },
      {
        stage: 'Copper',
        fromColor: '#0000FF',
        toColor: '#00CED1',
        description: 'Blue-green flame',
        trigger: 'CuCl₂ in flame'
      }
    ]
  }
];

export const chemistryUnits = [
  { id: 1, name: 'Atomic Structure', practicalCount: 0 },
  { id: 2, name: 'Structure and Bonding', practicalCount: 0 },
  { id: 3, name: 'Chemical Calculations', practicalCount: 12 },
  { id: 4, name: 'Gaseous State of Matter', practicalCount: 2 },
  { id: 5, name: 'Energetics', practicalCount: 3 },
  { id: 6, name: 'Chemistry of s, p, and d Block Elements', practicalCount: 18 },
  { id: 7, name: 'Basic Concepts of Organic Chemistry', practicalCount: 0 },
  { id: 8, name: 'Hydrocarbons and Halohydrocarbons', practicalCount: 2 },
  { id: 9, name: 'Oxygen-Containing Organic Compounds', practicalCount: 10 },
  { id: 10, name: 'Nitrogen-Containing Organic Compounds', practicalCount: 3 },
  { id: 11, name: 'Chemical Kinetics', practicalCount: 2 },
  { id: 12, name: 'Equilibrium', practicalCount: 3 },
  { id: 13, name: 'Electrochemistry', practicalCount: 4 },
  { id: 14, name: 'Industrial Chemistry', practicalCount: 0 }
];

// Common indicators used in titrations
export const indicators: Indicator[] = [
  {
    name: 'Phenolphthalein',
    acidColor: '#FFFFFF',
    neutralColor: '#FFFFFF',
    baseColor: '#FF69B4',
    pHRange: { min: 8.2, max: 10.0 }
  },
  {
    name: 'Methyl Orange',
    acidColor: '#FF0000',
    neutralColor: '#FFA500',
    baseColor: '#FFFF00',
    pHRange: { min: 3.1, max: 4.4 }
  },
  {
    name: 'Litmus',
    acidColor: '#FF0000',
    neutralColor: '#800080',
    baseColor: '#0000FF',
    pHRange: { min: 5.0, max: 8.0 }
  },
  {
    name: 'Universal Indicator',
    acidColor: '#FF0000',
    neutralColor: '#00FF00',
    baseColor: '#0000FF',
    pHRange: { min: 1.0, max: 14.0 }
  },
  {
    name: 'Starch-Iodine',
    acidColor: '#000080',
    neutralColor: '#000080',
    baseColor: '#000080',
    pHRange: { min: 0, max: 14 } // pH independent
  }
];

// Common cations for qualitative analysis
export const cations: Ion[] = [
  {
    symbol: 'Fe²⁺',
    name: 'Iron(II) / Ferrous',
    charge: 2,
    color: '#90EE90', // Pale green
    tests: [
      {
        reagent: 'NaOH',
        observation: 'Dirty green precipitate',
        precipitateColor: '#556B2F'
      },
      {
        reagent: 'K₃[Fe(CN)₆]',
        observation: "Dark blue precipitate (Turnbull's blue)",
        precipitateColor: '#000080'
      },
      {
        reagent: 'KSCN',
        observation: 'No color change (or very pale)',
      }
    ]
  },
  {
    symbol: 'Fe³⁺',
    name: 'Iron(III) / Ferric',
    charge: 3,
    color: '#DAA520', // Golden brown
    tests: [
      {
        reagent: 'NaOH',
        observation: 'Reddish-brown precipitate',
        precipitateColor: '#8B4513'
      },
      {
        reagent: 'K₄[Fe(CN)₆]',
        observation: 'Prussian blue precipitate',
        precipitateColor: '#000080'
      },
      {
        reagent: 'KSCN',
        observation: 'Blood red color',
        colorChange: { from: '#DAA520', to: '#8B0000' }
      }
    ]
  },
  {
    symbol: 'Cu²⁺',
    name: 'Copper(II) / Cupric',
    charge: 2,
    color: '#4169E1', // Blue
    tests: [
      {
        reagent: 'NaOH',
        observation: 'Light blue precipitate',
        precipitateColor: '#87CEEB'
      },
      {
        reagent: 'Excess NH₃',
        observation: 'Deep blue-violet solution',
        colorChange: { from: '#87CEEB', to: '#4B0082' }
      },
      {
        reagent: 'K₄[Fe(CN)₆]',
        observation: 'Chocolate brown precipitate',
        precipitateColor: '#8B4513'
      }
    ]
  }
];

// Common anions for qualitative analysis
export const anions: Ion[] = [
  {
    symbol: 'CO₃²⁻',
    name: 'Carbonate',
    charge: -2,
    tests: [
      {
        reagent: 'Dilute HCl',
        observation: 'Effervescence, CO₂ evolved',
        gasEvolved: 'CO₂'
      },
      {
        reagent: 'Limewater',
        observation: 'Turns milky white',
        colorChange: { from: '#FFFFFF', to: '#F5F5DC' }
      }
    ]
  },
  {
    symbol: 'Cl⁻',
    name: 'Chloride',
    charge: -1,
    tests: [
      {
        reagent: 'AgNO₃ (acidified)',
        observation: 'White curdy precipitate',
        precipitateColor: '#FFFAFA'
      },
      {
        reagent: 'Dilute NH₃',
        observation: 'Precipitate dissolves'
      }
    ]
  },
  {
    symbol: 'SO₄²⁻',
    name: 'Sulfate',
    charge: -2,
    tests: [
      {
        reagent: 'BaCl₂ (acidified with HCl)',
        observation: 'White precipitate insoluble in HCl',
        precipitateColor: '#FFFFFF'
      }
    ]
  }
];
