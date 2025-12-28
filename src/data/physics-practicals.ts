import { Practical } from '@/types';

export const physicsPracticals: Practical[] = [
  // Unit 1: Measurements
  {
    id: 'phy-001',
    title: 'Vernier Caliper - Finding Least Count and Measuring Dimensions',
    titleSinhala: 'වර්නියර් කැලිපරය - අවම පරිමාණය සොයා ගැනීම සහ මිනුම් ගැනීම',
    description: 'Learn to find the least count of a vernier caliper and measure the length, breadth, and height of a wooden block.',
    subject: 'physics',
    unit: 1,
    unitName: 'Measurements',
    category: 'Measurement Instruments',
    difficulty: 'basic',
    duration: '30 mins',
    apparatus: [
      'Vernier caliper',
      'Wooden block (rectangular)',
      'Metal sphere',
      'Cleaning cloth'
    ],
    theory: `A Vernier caliper is a precision measuring instrument used to measure internal and external dimensions with high accuracy.

**Least Count Formula:**
Least Count (LC) = 1 Main Scale Division (MSD) - 1 Vernier Scale Division (VSD)

For a standard vernier caliper:
- 1 MSD = 1 mm
- 10 VSD = 9 mm, so 1 VSD = 0.9 mm
- LC = 1 - 0.9 = 0.1 mm

**Reading Formula:**
Total Reading = Main Scale Reading + (Vernier Coincidence × Least Count)

**Zero Error:**
- Positive zero error: When jaws are closed, vernier zero is to the RIGHT of main scale zero
- Negative zero error: When jaws are closed, vernier zero is to the LEFT of main scale zero
- Corrected Reading = Observed Reading - Zero Error`,
    procedure: [
      {
        step: 1,
        instruction: 'Clean the jaws of the vernier caliper with a soft cloth.',
        tip: 'Ensure no dust or debris between the jaws for accurate measurements.'
      },
      {
        step: 2,
        instruction: 'Close the jaws completely and check for zero error.',
        tip: 'If the zero of vernier scale aligns with zero of main scale, there is no zero error.',
        warning: 'Record the zero error before taking any measurements.'
      },
      {
        step: 3,
        instruction: 'To measure the length, place the wooden block between the external jaws.',
        tip: 'Ensure the block is perpendicular to the jaws.'
      },
      {
        step: 4,
        instruction: 'Gently tighten until the jaws touch the object without excessive pressure.',
        warning: 'Do not over-tighten as it may damage the caliper or deform the object.'
      },
      {
        step: 5,
        instruction: 'Read the main scale reading (MSR) at the position of the vernier zero.',
        tip: 'Take the reading just before the vernier zero mark.'
      },
      {
        step: 6,
        instruction: 'Find which vernier division coincides exactly with any main scale division.',
        tip: 'This is the Vernier Coincidence (VC).'
      },
      {
        step: 7,
        instruction: 'Calculate: Total Reading = MSR + (VC × LC)',
        tip: 'Apply zero error correction to get the final reading.'
      },
      {
        step: 8,
        instruction: 'Repeat for breadth and height of the block.',
        tip: 'Take at least 3 readings for each dimension and calculate the mean.'
      }
    ],
    precautions: [
      'Handle the vernier caliper carefully to avoid damage.',
      'Always check for zero error before measurements.',
      'Do not drop the instrument.',
      'Clean the object to be measured before placing between jaws.',
      'Apply gentle and uniform pressure while measuring.',
      'Take multiple readings and calculate the mean for accuracy.'
    ],
    graphType: 'none',
    simulationType: 'measurement',
    expectedResults: [
      {
        parameter: 'Least Count',
        expectedValue: '0.1',
        unit: 'mm'
      }
    ]
  },
  {
    id: 'phy-002',
    title: 'Micrometer Screw Gauge - Measuring Wire Diameter',
    titleSinhala: 'මයික්‍රෝමීටර් ඉස්කුරුප්පු මාපකය - කම්බි විෂ්කම්භය මැනීම',
    description: 'Learn to use a micrometer screw gauge to measure the diameter of a thin wire with high precision.',
    subject: 'physics',
    unit: 1,
    unitName: 'Measurements',
    category: 'Measurement Instruments',
    difficulty: 'basic',
    duration: '30 mins',
    apparatus: [
      'Micrometer screw gauge',
      'Thin copper wire (SWG 26 or similar)',
      'Cleaning cloth'
    ],
    theory: `A micrometer screw gauge is a precision measuring instrument capable of measuring dimensions to 0.01 mm accuracy.

**Components:**
- Sleeve (Main Scale): Divided into mm and 0.5 mm divisions
- Thimble (Circular Scale): Divided into 50 equal parts
- Spindle: Moves with thimble rotation
- Ratchet: Ensures uniform pressure

**Least Count:**
Pitch = 0.5 mm (distance moved per revolution)
Number of divisions on thimble = 50
LC = Pitch / Number of divisions = 0.5/50 = 0.01 mm

**Reading:**
Total Reading = PSR + (HSR × LC)
where PSR = Pitch Scale Reading, HSR = Head Scale Reading

**Zero Error:**
- Positive: Reference line above zero on thimble
- Negative: Reference line below zero on thimble`,
    procedure: [
      {
        step: 1,
        instruction: 'Clean the faces of the anvil and spindle.',
        tip: 'Use a soft, lint-free cloth.'
      },
      {
        step: 2,
        instruction: 'Close the spindle using the ratchet until it clicks.',
        tip: 'The ratchet ensures uniform pressure.'
      },
      {
        step: 3,
        instruction: 'Check for zero error by reading when fully closed.',
        warning: 'Always record zero error before measurements.'
      },
      {
        step: 4,
        instruction: 'Open the spindle and place the wire between anvil and spindle.',
        tip: 'Ensure the wire is perpendicular to the spindle.'
      },
      {
        step: 5,
        instruction: 'Use the ratchet to close until it clicks (2-3 clicks).',
        warning: 'Never use the thimble directly for final tightening.'
      },
      {
        step: 6,
        instruction: 'Read the main scale (sleeve) reading.',
        tip: 'Note both mm and 0.5 mm divisions.'
      },
      {
        step: 7,
        instruction: 'Read the thimble scale division aligned with the reference line.',
        tip: 'Multiply by 0.01 mm to get the fractional part.'
      },
      {
        step: 8,
        instruction: 'Take readings at different points along the wire.',
        tip: 'At least 5 readings at different positions for accuracy.'
      }
    ],
    precautions: [
      'Always use the ratchet for final tightening.',
      'Do not force the spindle.',
      'Measure at different points along the wire.',
      'Avoid parallax error when reading the scale.',
      'Handle the instrument with care.',
      'Store in a proper case when not in use.'
    ],
    graphType: 'none',
    simulationType: 'measurement',
    expectedResults: [
      {
        parameter: 'Least Count',
        expectedValue: '0.01',
        unit: 'mm'
      }
    ]
  },
  {
    id: 'phy-003',
    title: 'Simple Pendulum - Determination of Acceleration due to Gravity',
    titleSinhala: 'සරල පැන්ඩියුලම - ගුරුත්වාකර්ෂණ ත්වරණය තීරණය කිරීම',
    description: 'Determine the acceleration due to gravity (g) using a simple pendulum by plotting T² vs L graph.',
    subject: 'physics',
    unit: 2,
    unitName: 'Mechanics',
    category: 'Oscillations',
    difficulty: 'intermediate',
    duration: '60 mins',
    apparatus: [
      'Pendulum bob (metal sphere)',
      'Inextensible string (about 1.5 m)',
      'Retort stand with clamp',
      'Meter rule',
      'Stopwatch',
      'Split cork'
    ],
    theory: `A simple pendulum consists of a small heavy bob suspended by a light, inextensible string from a rigid support.

**Time Period Formula:**
T = 2π√(L/g)

Squaring both sides:
T² = 4π²L/g

This is a linear equation of form y = mx where:
- y = T²
- x = L
- m (slope) = 4π²/g

Therefore:
**g = 4π²/slope**

**Conditions for Simple Harmonic Motion:**
1. The amplitude should be small (< 10°)
2. The string should be light and inextensible
3. Air resistance should be negligible`,
    procedure: [
      {
        step: 1,
        instruction: 'Set up the pendulum by clamping the string between split cork.',
        tip: 'Ensure the support is rigid and the string hangs vertically.'
      },
      {
        step: 2,
        instruction: 'Measure the length L from the point of suspension to the center of the bob.',
        tip: 'L = length of string + radius of bob'
      },
      {
        step: 3,
        instruction: 'Set L = 60 cm for the first reading.',
        tip: 'Use a meter rule for accurate length measurement.'
      },
      {
        step: 4,
        instruction: 'Displace the bob slightly (less than 10°) and release.',
        warning: 'Large amplitudes will give inaccurate results.'
      },
      {
        step: 5,
        instruction: 'Allow a few oscillations to stabilize, then start timing.',
        tip: 'Count oscillations from an extreme position.'
      },
      {
        step: 6,
        instruction: 'Time 20 complete oscillations and record.',
        tip: 'Calculate T = total time / 20 for one period.'
      },
      {
        step: 7,
        instruction: 'Repeat for L = 70, 80, 90, 100 cm.',
        tip: 'Take at least 5 different lengths.'
      },
      {
        step: 8,
        instruction: 'Calculate T² for each length and plot T² vs L graph.',
        tip: 'The graph should be a straight line through the origin.'
      }
    ],
    precautions: [
      'Keep the amplitude small (less than 10°).',
      'Ensure the string is inextensible.',
      'Count oscillations from the same extreme position.',
      'Avoid air currents during the experiment.',
      'Measure length to the center of the bob.',
      'Time at least 20 oscillations for accuracy.'
    ],
    graphType: 'linear',
    graphConfig: {
      xAxis: { label: 'Length (L)', unit: 'm' },
      yAxis: { label: 'Period² (T²)', unit: 's²' },
      expectedSlope: '4π²/g ≈ 4.03 s²/m',
      derivedQuantity: 'Acceleration due to gravity (g)',
      formula: 'g = 4π²/slope'
    },
    simulationType: 'mechanics',
    expectedResults: [
      {
        parameter: 'Acceleration due to gravity',
        expectedValue: '9.8',
        unit: 'm/s²',
        tolerance: '± 0.2'
      }
    ]
  },
  {
    id: 'phy-004',
    title: "Verification of Ohm's Law",
    titleSinhala: "ඕම් නියමය සත්‍යාපනය",
    description: "Verify Ohm's Law by studying the relationship between voltage and current, and determine resistance from V-I graph.",
    subject: 'physics',
    unit: 8,
    unitName: 'Current Electricity',
    category: 'Electric Circuits',
    difficulty: 'intermediate',
    duration: '45 mins',
    apparatus: [
      'Resistance wire (constantan/nichrome)',
      'DC power supply (0-6V)',
      'Ammeter (0-1A)',
      'Voltmeter (0-5V)',
      'Rheostat',
      'Switch',
      'Connecting wires'
    ],
    theory: `Ohm's Law states that the current flowing through a conductor is directly proportional to the potential difference across it, provided the physical conditions (temperature) remain constant.

**Mathematical Form:**
V = IR

Where:
- V = Potential difference (Volts)
- I = Current (Amperes)
- R = Resistance (Ohms)

**Graphical Representation:**
A plot of V vs I gives a straight line through the origin.
Slope of V-I graph = Resistance (R)

**Limitations:**
Ohm's Law is not valid for:
- Semiconductors
- Electrolytes
- Discharge tubes
- Non-ohmic conductors`,
    procedure: [
      {
        step: 1,
        instruction: 'Connect the circuit with power supply, ammeter (in series), resistance wire, voltmeter (in parallel), and rheostat.',
        tip: 'Ammeter is always connected in series, voltmeter in parallel.',
        warning: 'Ensure correct polarity connections.'
      },
      {
        step: 2,
        instruction: 'Set the rheostat to maximum resistance position.',
        tip: 'This minimizes initial current flow.'
      },
      {
        step: 3,
        instruction: 'Close the switch and note the ammeter and voltmeter readings.',
        tip: 'Start with the lowest current value.'
      },
      {
        step: 4,
        instruction: 'Gradually reduce the rheostat resistance to increase current.',
        warning: 'Do not exceed the maximum current rating of components.'
      },
      {
        step: 5,
        instruction: 'Record at least 6 pairs of V and I readings.',
        tip: 'Ensure readings are spread across the range.'
      },
      {
        step: 6,
        instruction: 'Plot V (y-axis) against I (x-axis).',
        tip: 'The graph should be a straight line through the origin.'
      },
      {
        step: 7,
        instruction: 'Calculate the slope of the line.',
        tip: 'Slope = ΔV/ΔI = Resistance (R)'
      },
      {
        step: 8,
        instruction: 'Compare with the theoretical resistance value.',
        tip: 'Use R = ρL/A to calculate theoretical value if wire dimensions are known.'
      }
    ],
    precautions: [
      'Do not keep the circuit on for too long to avoid heating.',
      'Check zero errors in ammeter and voltmeter.',
      'Ensure tight connections to avoid sparking.',
      'Keep the current within safe limits.',
      'Use appropriate range for meters.',
      'Allow the wire to cool between readings if heating occurs.'
    ],
    graphType: 'linear',
    graphConfig: {
      xAxis: { label: 'Current (I)', unit: 'A' },
      yAxis: { label: 'Voltage (V)', unit: 'V' },
      expectedSlope: 'Resistance R (Ω)',
      derivedQuantity: 'Resistance',
      formula: 'R = V/I = slope of V-I graph'
    },
    simulationType: 'circuit',
    expectedResults: [
      {
        parameter: 'Linear relationship',
        expectedValue: 'Straight line through origin',
        unit: ''
      }
    ]
  },
  {
    id: 'phy-005',
    title: 'Focal Length of Convex Lens - u-v Method',
    titleSinhala: 'උත්තල කාචයේ නාභීය දුර - u-v ක්‍රමය',
    description: 'Determine the focal length of a convex lens using the u-v method and verify using 1/u + 1/v = 1/f.',
    subject: 'physics',
    unit: 4,
    unitName: 'Light',
    category: 'Optics',
    difficulty: 'intermediate',
    duration: '45 mins',
    apparatus: [
      'Convex lens (f ≈ 15-20 cm)',
      'Optical bench with uprights',
      'Illuminated object (cross-wire or arrow)',
      'Screen',
      'Lens holder',
      'Meter rule'
    ],
    theory: `For a thin convex lens, the relationship between object distance (u), image distance (v), and focal length (f) is given by the lens equation:

**Lens Formula:**
1/f = 1/v - 1/u

Or: 1/v = 1/f + 1/u

**Sign Convention (Real is Positive):**
- u is negative (object on left)
- v is positive (real image on right)
- f is positive for convex lens

**Graphical Method:**
Plot 1/v vs 1/u:
- The graph is a straight line
- X-intercept = -1/f
- Y-intercept = 1/f

Alternatively, plot v vs u:
- A rectangular hyperbola is obtained
- At u = v = 2f, the object and image distances are equal`,
    procedure: [
      {
        step: 1,
        instruction: 'Set up the optical bench with the illuminated object, lens, and screen.',
        tip: 'Ensure all components are aligned at the same height.'
      },
      {
        step: 2,
        instruction: 'Obtain a rough focal length by focusing a distant object.',
        tip: 'This helps in planning the range of u values.'
      },
      {
        step: 3,
        instruction: 'Place the object beyond 2f from the lens.',
        tip: 'Start with u ≈ 40 cm for f ≈ 15 cm lens.'
      },
      {
        step: 4,
        instruction: 'Move the screen to obtain a sharp, clear image.',
        tip: 'The image should be well-focused with clear edges.'
      },
      {
        step: 5,
        instruction: 'Record the positions of object, lens, and screen. Calculate u and v.',
        tip: 'u = lens position - object position; v = screen position - lens position'
      },
      {
        step: 6,
        instruction: 'Repeat for at least 6 different object distances.',
        tip: 'Cover the range from u ≈ 1.5f to u ≈ 4f.'
      },
      {
        step: 7,
        instruction: 'Calculate 1/u and 1/v for each reading.',
        tip: 'Tabulate values systematically.'
      },
      {
        step: 8,
        instruction: 'Plot 1/v vs 1/u and determine f from intercepts.',
        tip: 'The x-intercept gives -1/f and y-intercept gives 1/f.'
      }
    ],
    precautions: [
      'Ensure optical bench is horizontal.',
      'Remove parallax error when noting positions.',
      'Use a thin lens to minimize aberrations.',
      'Keep the object well-illuminated.',
      'Avoid very small or very large object distances.',
      'Clean the lens surface before the experiment.'
    ],
    graphType: 'linear',
    graphConfig: {
      xAxis: { label: '1/u', unit: 'm⁻¹' },
      yAxis: { label: '1/v', unit: 'm⁻¹' },
      expectedSlope: '-1',
      derivedQuantity: 'Focal length (f)',
      formula: 'f = 1/(y-intercept) = -1/(x-intercept)'
    },
    simulationType: 'optics',
    expectedResults: [
      {
        parameter: 'Focal length',
        expectedValue: '15-20',
        unit: 'cm',
        tolerance: '± 1'
      }
    ]
  },
  {
    id: 'phy-006',
    title: 'Metre Bridge - Finding Unknown Resistance',
    titleSinhala: 'මීටර් බ්‍රිජය - නොදන්නා ප්‍රතිරෝධය සොයා ගැනීම',
    description: 'Use the metre bridge (slide wire bridge) to find an unknown resistance by the Wheatstone bridge principle.',
    subject: 'physics',
    unit: 8,
    unitName: 'Current Electricity',
    category: 'Electric Circuits',
    difficulty: 'intermediate',
    duration: '45 mins',
    apparatus: [
      'Metre bridge',
      'Galvanometer',
      'Resistance box',
      'Unknown resistance coil',
      'Jockey',
      'Cell/Battery',
      'Key',
      'Connecting wires'
    ],
    theory: `The metre bridge works on the principle of Wheatstone bridge. It consists of a uniform wire AB of length 1 meter.

**At Balance Point:**
R/S = l/(100-l)

Where:
- R = Known resistance (from resistance box)
- S = Unknown resistance
- l = Balance length from end A (cm)

**Unknown Resistance:**
S = R × (100-l)/l

**Why Uniform Wire:**
The resistance of wire is proportional to length.
If r is resistance per unit length:
Resistance of length l = rl
Resistance of length (100-l) = r(100-l)

**Accuracy:**
Best accuracy when balance point is near the middle of the wire (l ≈ 50 cm).`,
    procedure: [
      {
        step: 1,
        instruction: 'Connect R in the left gap and unknown S in the right gap.',
        tip: 'Ensure tight, clean connections.'
      },
      {
        step: 2,
        instruction: 'Connect the galvanometer between the jockey and point D.',
        tip: 'Check that galvanometer is working (shows deflection when circuit is closed).'
      },
      {
        step: 3,
        instruction: 'Set R to a suitable value (e.g., 2Ω).',
        tip: 'Choose R to get balance point near the middle.'
      },
      {
        step: 4,
        instruction: 'Touch the jockey at various points to find the null point.',
        tip: 'The galvanometer shows zero deflection at balance point.',
        warning: 'Do not slide the jockey - only touch gently.'
      },
      {
        step: 5,
        instruction: 'Record the balance length l accurately.',
        tip: 'Use a magnifying glass if available.'
      },
      {
        step: 6,
        instruction: 'Repeat with different values of R.',
        tip: 'Take at least 5 readings with R varying from 1Ω to 5Ω.'
      },
      {
        step: 7,
        instruction: 'Calculate S for each reading using S = R(100-l)/l.',
        tip: 'All values of S should be consistent.'
      },
      {
        step: 8,
        instruction: 'Find the mean value of S.',
        tip: 'Report the standard error if possible.'
      }
    ],
    precautions: [
      'Clean the wire with sandpaper before use.',
      'Do not slide the jockey on the wire.',
      'Ensure tight connections.',
      'Choose R to get balance point near the center.',
      'Check for zero error in the meter scale.',
      'Keep the current small to avoid heating the wire.'
    ],
    graphType: 'none',
    simulationType: 'circuit',
    expectedResults: [
      {
        parameter: 'Unknown resistance S',
        expectedValue: 'Depends on given resistance',
        unit: 'Ω'
      }
    ]
  },
  {
    id: 'phy-007',
    title: 'Spring Constant - Mass-Spring Oscillations',
    titleSinhala: 'ස්ප්‍රිං නියතය - ස්කන්ධ-ස්ප්‍රිං දෝලන',
    description: 'Determine the spring constant by studying oscillations of a loaded spring and plotting T² vs m graph.',
    subject: 'physics',
    unit: 3,
    unitName: 'Oscillations and Waves',
    category: 'Simple Harmonic Motion',
    difficulty: 'intermediate',
    duration: '45 mins',
    apparatus: [
      'Helical spring',
      'Slotted masses (50g each)',
      'Mass hanger',
      'Retort stand with clamp',
      'Stopwatch',
      'Meter rule',
      'Pointer/marker'
    ],
    theory: `When a mass m is attached to a spring of spring constant k, the system oscillates with simple harmonic motion.

**Time Period:**
T = 2π√(m/k)

Squaring:
T² = 4π²m/k

This is linear: T² = (4π²/k)m

**From Graph:**
Slope of T² vs m graph = 4π²/k
Therefore: **k = 4π²/slope**

**Effective Mass:**
For a real spring with mass m₀, the effective mass is:
m_eff = m + m₀/3

So: T² = (4π²/k)(m + m₀/3)

Y-intercept gives information about the spring's effective mass.`,
    procedure: [
      {
        step: 1,
        instruction: 'Suspend the spring from the clamp on the retort stand.',
        tip: 'Ensure the spring hangs vertically.'
      },
      {
        step: 2,
        instruction: 'Attach the mass hanger at the bottom of the spring.',
        tip: 'Note the initial mass of the hanger.'
      },
      {
        step: 3,
        instruction: 'Add 100g and attach a pointer to mark equilibrium position.',
        tip: 'Allow oscillations to die down completely.'
      },
      {
        step: 4,
        instruction: 'Pull the mass down slightly (2-3 cm) and release.',
        warning: 'Do not stretch beyond elastic limit.',
        tip: 'Ensure vertical oscillations only.'
      },
      {
        step: 5,
        instruction: 'Time 20 complete oscillations.',
        tip: 'Count from an extreme position for consistency.'
      },
      {
        step: 6,
        instruction: 'Calculate T = total time/20.',
        tip: 'Record T in seconds.'
      },
      {
        step: 7,
        instruction: 'Repeat for masses: 150g, 200g, 250g, 300g, 350g.',
        tip: 'Take at least 6 readings.'
      },
      {
        step: 8,
        instruction: 'Plot T² (y-axis) vs m (x-axis) and find the slope.',
        tip: 'Graph should be a straight line.'
      }
    ],
    precautions: [
      'Do not exceed the elastic limit of the spring.',
      'Ensure oscillations are purely vertical.',
      'Keep amplitude small for SHM.',
      'Avoid air currents.',
      'Use the same procedure for timing each trial.',
      'Check for any kinks in the spring.'
    ],
    graphType: 'linear',
    graphConfig: {
      xAxis: { label: 'Mass (m)', unit: 'kg' },
      yAxis: { label: 'Period² (T²)', unit: 's²' },
      expectedSlope: '4π²/k',
      derivedQuantity: 'Spring constant (k)',
      formula: 'k = 4π²/slope'
    },
    simulationType: 'mechanics',
    expectedResults: [
      {
        parameter: 'Spring constant',
        expectedValue: '10-50',
        unit: 'N/m',
        tolerance: '± 2'
      }
    ]
  },
  {
    id: 'phy-008',
    title: "Newton's Law of Cooling",
    titleSinhala: "නිව්ටන්ගේ සිසිලනය පිළිබඳ නියමය",
    description: "Verify Newton's law of cooling and determine the cooling constant by plotting ln(θ-θ₀) vs time graph.",
    subject: 'physics',
    unit: 5,
    unitName: 'Heat',
    category: 'Thermal Physics',
    difficulty: 'intermediate',
    duration: '60 mins',
    apparatus: [
      'Calorimeter with lid',
      'Thermometer (0-100°C)',
      'Stopwatch',
      'Hot water',
      'Stirrer',
      'Stand for thermometer'
    ],
    theory: `Newton's Law of Cooling states that the rate of loss of heat is directly proportional to the excess temperature over the surroundings.

**Mathematical Form:**
dθ/dt = -k(θ - θ₀)

Where:
- θ = Temperature of body at time t
- θ₀ = Temperature of surroundings (room temperature)
- k = Cooling constant

**Solution:**
ln(θ - θ₀) = -kt + C

Or: θ - θ₀ = (θᵢ - θ₀)e^(-kt)

**Graphical Analysis:**
Plot ln(θ - θ₀) vs t:
- Straight line with negative slope
- Slope = -k (cooling constant)

**Limitations:**
Valid only when:
- Temperature difference is small (≈ 30-40°C)
- No evaporation
- Convection is the main mode of heat loss`,
    procedure: [
      {
        step: 1,
        instruction: 'Note the room temperature θ₀ using the thermometer.',
        tip: 'Ensure the room temperature is stable.'
      },
      {
        step: 2,
        instruction: 'Fill the calorimeter with hot water (about 70-80°C).',
        warning: 'Handle hot water carefully to avoid burns.'
      },
      {
        step: 3,
        instruction: 'Insert the thermometer through the lid.',
        tip: 'The bulb should be in the middle of the water.'
      },
      {
        step: 4,
        instruction: 'When temperature reaches 70°C, start the stopwatch.',
        tip: 'This is time t = 0.'
      },
      {
        step: 5,
        instruction: 'Record temperature every minute.',
        tip: 'Stir gently before each reading.'
      },
      {
        step: 6,
        instruction: 'Continue until temperature drops to about 40°C.',
        tip: 'Take at least 20-30 readings.'
      },
      {
        step: 7,
        instruction: 'Calculate (θ - θ₀) and ln(θ - θ₀) for each reading.',
        tip: 'Use natural logarithm (ln).'
      },
      {
        step: 8,
        instruction: 'Plot ln(θ - θ₀) vs t and find the slope.',
        tip: 'Slope magnitude = cooling constant k.'
      }
    ],
    precautions: [
      'Use a lid to prevent evaporation.',
      'Stir the water gently before each reading.',
      'Avoid drafts or air currents.',
      'Read thermometer at eye level to avoid parallax.',
      'Keep the thermometer bulb fully immersed.',
      'Ensure steady room temperature during experiment.'
    ],
    graphType: 'linear',
    graphConfig: {
      xAxis: { label: 'Time (t)', unit: 's' },
      yAxis: { label: 'ln(θ - θ₀)', unit: '' },
      expectedSlope: '-k (cooling constant)',
      derivedQuantity: 'Cooling constant',
      formula: 'k = -slope'
    },
    simulationType: 'mechanics',
    expectedResults: [
      {
        parameter: 'Linear relationship',
        expectedValue: 'Straight line with negative slope',
        unit: ''
      }
    ]
  },
  {
    id: 'phy-009',
    title: 'Resistivity of a Wire',
    titleSinhala: 'කම්බියක ප්‍රතිරෝධතාව',
    description: 'Determine the resistivity of the material of a wire by measuring its resistance using Ohm\'s law and dimensions using micrometer.',
    subject: 'physics',
    unit: 8,
    unitName: 'Current Electricity',
    category: 'Electric Circuits',
    difficulty: 'intermediate',
    duration: '45 mins',
    apparatus: [
      'Constantan/Eureka wire (about 1m)',
      'Micrometer screw gauge',
      'Meter rule',
      'DC power supply',
      'Ammeter',
      'Voltmeter',
      'Rheostat',
      'Connecting wires'
    ],
    theory: `The resistance of a conductor depends on its physical dimensions and the material:

**Resistance Formula:**
R = ρL/A

Where:
- R = Resistance (Ω)
- ρ = Resistivity (Ω⋅m)
- L = Length (m)
- A = Cross-sectional area (m²)

For a wire of circular cross-section:
A = πd²/4

Therefore:
**ρ = RA/L = R(πd²/4)/L = πRd²/4L**

**Resistivity Values:**
- Constantan: 49 × 10⁻⁸ Ω⋅m
- Nichrome: 100 × 10⁻⁸ Ω⋅m
- Copper: 1.7 × 10⁻⁸ Ω⋅m`,
    procedure: [
      {
        step: 1,
        instruction: 'Measure the diameter of the wire using micrometer.',
        tip: 'Take at least 5 readings at different points.'
      },
      {
        step: 2,
        instruction: 'Calculate the mean diameter.',
        tip: 'Convert to meters for calculations.'
      },
      {
        step: 3,
        instruction: 'Measure and mark a specific length L (e.g., 50 cm) of wire.',
        tip: 'Use a meter rule for accurate measurement.'
      },
      {
        step: 4,
        instruction: 'Connect the circuit: power supply - ammeter - wire - rheostat - back to supply.',
        tip: 'Connect voltmeter in parallel across the marked length.'
      },
      {
        step: 5,
        instruction: 'Adjust rheostat and take 5 sets of V-I readings.',
        warning: 'Do not pass too much current to avoid heating.'
      },
      {
        step: 6,
        instruction: 'Plot V vs I graph and find resistance R from slope.',
        tip: 'R = slope of V-I graph.'
      },
      {
        step: 7,
        instruction: 'Calculate resistivity using ρ = πRd²/4L.',
        tip: 'Check units carefully.'
      },
      {
        step: 8,
        instruction: 'Compare with standard value of the material.',
        tip: 'Calculate percentage error.'
      }
    ],
    precautions: [
      'Measure diameter at multiple points along the wire.',
      'Keep current low to prevent heating.',
      'Ensure the wire is straight when measuring length.',
      'Correct for zero error in micrometer.',
      'Take readings quickly to minimize temperature change.',
      'Use connecting wires of negligible resistance.'
    ],
    graphType: 'linear',
    graphConfig: {
      xAxis: { label: 'Current (I)', unit: 'A' },
      yAxis: { label: 'Voltage (V)', unit: 'V' },
      expectedSlope: 'Resistance R (Ω)',
      derivedQuantity: 'Resistivity (ρ)',
      formula: 'ρ = πRd²/4L'
    },
    simulationType: 'circuit',
    expectedResults: [
      {
        parameter: 'Resistivity of Constantan',
        expectedValue: '49 × 10⁻⁸',
        unit: 'Ω⋅m',
        tolerance: '± 5%'
      }
    ]
  },
  {
    id: 'phy-010',
    title: 'Potentiometer - Comparison of EMFs',
    titleSinhala: 'පොටෙන්ෂියෝමීටරය - EMF සංසන්දනය',
    description: 'Compare the EMFs of two cells using a potentiometer.',
    subject: 'physics',
    unit: 8,
    unitName: 'Current Electricity',
    category: 'Electric Circuits',
    difficulty: 'advanced',
    duration: '60 mins',
    apparatus: [
      'Potentiometer wire (4-10 m)',
      'Two cells of different EMF',
      'Galvanometer',
      'Jockey',
      'Driver cell (accumulator)',
      'Rheostat',
      'Two-way key',
      'Connecting wires'
    ],
    theory: `A potentiometer is a device used to measure potential difference accurately without drawing any current from the source.

**Principle:**
When a steady current flows through a uniform wire, the potential drop across any length is proportional to that length.

V ∝ L
V = kL (where k = potential gradient)

**Comparison of EMFs:**
If E₁ and E₂ are balanced at lengths L₁ and L₂ respectively:
E₁/E₂ = L₁/L₂

**Advantages over Voltmeter:**
- No current drawn from the cell being measured
- Measures true EMF, not terminal voltage
- High accuracy possible`,
    procedure: [
      {
        step: 1,
        instruction: 'Connect the driver cell, rheostat, and potentiometer wire in series.',
        tip: 'Ensure the driver cell has higher EMF than cells being compared.'
      },
      {
        step: 2,
        instruction: 'Connect cell E₁ through the two-way key to the positive end and galvanometer.',
        tip: 'Positive of the cell to positive end of wire.'
      },
      {
        step: 3,
        instruction: 'Connect the jockey through the galvanometer.',
        tip: 'Check galvanometer sensitivity.'
      },
      {
        step: 4,
        instruction: 'Close the key for E₁ and find the balance point L₁.',
        tip: 'Galvanometer shows zero deflection at balance.'
      },
      {
        step: 5,
        instruction: 'Record L₁ accurately.',
        tip: 'Use a meter rule along the wire.'
      },
      {
        step: 6,
        instruction: 'Switch to cell E₂ and find balance point L₂.',
        tip: 'Do not change the rheostat setting.'
      },
      {
        step: 7,
        instruction: 'Calculate E₁/E₂ = L₁/L₂.',
        tip: 'Repeat 3 times and take mean.'
      },
      {
        step: 8,
        instruction: 'Interchange the cells and verify the ratio.',
        tip: 'This cross-checks the result.'
      }
    ],
    precautions: [
      'Use a driver cell of higher EMF.',
      'Do not change rheostat setting between measurements.',
      'Do not slide the jockey.',
      'Ensure tight connections.',
      'Keep the potentiometer wire clean.',
      'Check for dead spots on the wire.'
    ],
    graphType: 'none',
    simulationType: 'circuit',
    expectedResults: [
      {
        parameter: 'EMF ratio',
        expectedValue: 'Depends on cells used',
        unit: ''
      }
    ]
  }
];

export const physicsUnits = [
  { id: 1, name: 'Measurements', practicalCount: 8 },
  { id: 2, name: 'Mechanics', practicalCount: 12 },
  { id: 3, name: 'Oscillations and Waves', practicalCount: 6 },
  { id: 4, name: 'Light', practicalCount: 10 },
  { id: 5, name: 'Heat', practicalCount: 8 },
  { id: 6, name: 'Gravitational Field', practicalCount: 2 },
  { id: 7, name: 'Electrostatics', practicalCount: 4 },
  { id: 8, name: 'Current Electricity', practicalCount: 16 },
  { id: 9, name: 'Electromagnetism', practicalCount: 8 },
  { id: 10, name: 'Electronics', practicalCount: 6 },
  { id: 11, name: 'Matter and Radiation', practicalCount: 4 }
];
