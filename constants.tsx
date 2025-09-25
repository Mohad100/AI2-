import React from 'react';
import type { Topic } from './types';

const DCIcon = () => (
    <svg className="h-12 w-12 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 2V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 5V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 5V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 21V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 21V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="8" y="10" width="2" height="4" rx="1" fill="currentColor"/>
        <rect x="14" y="10" width="2" height="4" rx="1" fill="currentColor"/>
    </svg>
);

const TransformerIcon = () => (
    <svg className="h-12 w-12 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="5" width="16" height="14" rx="1" stroke="currentColor" strokeWidth="2"/>
        <path d="M4 9H20" stroke="currentColor" strokeWidth="2"/>
        <path d="M4 12H20" stroke="currentColor" strokeWidth="2"/>
        <path d="M4 15H20" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 5V2.5C8 2.22386 8.22386 2 8.5 2H9.5C9.77614 2 10 2.22386 10 2.5V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M14 19V21.5C14 21.7761 14.2239 22 14.5 22H15.5C15.7761 22 16 21.7761 16 21.5V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="5" cy="17" r="2" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="19" cy="7" r="2" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
);

const InductionMotorIcon = () => (
    <svg className="h-12 w-12 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 2V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 22V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M22 12L17 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M2 12L7 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M19.0711 4.92896L15.5355 8.46449" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M4.92896 19.0711L8.46449 15.5355" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M19.071 19.0711L15.5355 15.5355" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M4.92891 4.92896L8.46444 8.46449" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

const SynchronousMotorIcon = () => (
    <svg className="h-12 w-12 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 8V2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 22V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 12L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M8 12L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M10 5.5V3.5H14V5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 18.5V20.5H14V18.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const MagneticCircuitIcon = () => (
    <svg className="h-12 w-12 text-cyan-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 21C15.866 21 19 17.866 19 14V10C19 6.13401 15.866 3 12 3C8.13401 3 5 6.13401 5 10V14C5 17.866 8.13401 21 12 21Z" stroke="currentColor" strokeWidth="2"/>
        <path d="M5 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M21 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M5 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M7 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M9 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M11 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M13 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M15 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M17 9V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

const ProblemSolverIcon = () => (
    <svg className="h-12 w-12 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
        <line x1="8" y1="6" x2="16" y2="6"></line>
        <line x1="12" y1="10" x2="12" y2="18"></line>
        <line x1="8" y1="14" x2="16" y2="14"></line>
    </svg>
);

export const ProblemSolverCard = {
    name: 'AI Problem Solver',
    description: 'Input any problem from your textbook or assignment and get a detailed, step-by-step solution.',
    icon: <ProblemSolverIcon />
};


export const TOPICS: Topic[] = [
    {
        name: 'DC Machines',
        description: 'Explore the principles of Direct Current motors and generators, their construction, and applications.',
        icon: <DCIcon />,
        explanationContent: `
# DC Machines

## Introduction
A DC machine is an electromechanical energy conversion device that converts mechanical energy into DC electrical energy (a DC generator) or DC electrical energy into mechanical energy (a DC motor). The principle of operation is based on Faraday's laws of electromagnetic induction and Lorentz force.

## Construction
A DC machine consists of two main parts:
- **Stator:** The stationary part which provides the main magnetic field. It consists of a yoke, pole cores, pole shoes, and field windings.
- **Rotor (Armature):** The rotating part which houses the armature conductors. It consists of an armature core, armature winding, commutator, and brushes.

## Principle of Operation
### As a Generator
When the armature is rotated by a prime mover in the magnetic field, an EMF is induced in the armature conductors according to Faraday's law of electromagnetic induction.
### As a Motor
When a DC supply is given to the armature conductors through the brushes, the conductors carry current and experience a force or torque, causing the rotor to rotate. The induced EMF here is called back EMF ($E_b$) and it opposes the supply voltage.

## Key Equations
- **EMF Equation (Generator):** $E_g = \\frac{\\phi Z N P}{60 A}$
- **Torque Equation (Motor):** $T_a = \\frac{1}{2\\pi} \\phi Z I_a \\left(\\frac{P}{A}\\right)$
- **Voltage Equation (Motor):** $V = E_b + I_a R_a$
Where $\\phi$ is flux, $Z$ is conductors, $N$ is speed (RPM), $P$ is poles, $A$ is parallel paths, $I_a$ is armature current, $R_a$ is armature resistance.

## Practical Calculation Exercise
A 4-pole, DC shunt motor has a lap-wound armature with 600 conductors. The flux per pole is 0.05 Wb. The armature resistance is 0.2 $\\Omega$. If the motor is connected to a 250 V DC supply and draws an armature current of 50 A, calculate the back EMF and the speed of the motor.

### Solution
1.  **Calculate Back EMF ($E_b$):**
    Using the voltage equation for a motor: $V = E_b + I_a R_a$
    We can rearrange it to find $E_b$: $E_b = V - I_a R_a$
    Given values: $V = 250\\ V$, $I_a = 50\\ A$, $R_a = 0.2\\ \\Omega$
    $E_b = 250 - (50 \\times 0.2) = 250 - 10 = 240\\ V$

2.  **Calculate Speed (N):**
    Using the EMF equation: $E_b = \\frac{\\phi Z N P}{60 A}$
    We can rearrange it to find $N$: $N = \\frac{E_b \\times 60 A}{\\phi Z P}$
    Given values: $E_b = 240\\ V$, $\\phi = 0.05\\ Wb$, $Z = 600$, $P = 4$.
    For a lap-wound armature, the number of parallel paths ($A$) is equal to the number of poles ($P$), so $A=4$.
    $N = \\frac{240 \\times 60 \\times 4}{0.05 \\times 600 \\times 4} = \\frac{57600}{120} = 480\\ RPM$

The back EMF is 240 V and the motor runs at a speed of 480 RPM.
`,
        quizContent: [
            {
                question: 'What is the primary function of the commutator in a DC machine?',
                options: {
                    A: 'To provide a magnetic field',
                    B: 'To convert AC armature current to DC in the external circuit (generator) or vice-versa (motor)',
                    C: 'To reduce armature resistance',
                    D: 'To increase the speed of the motor'
                },
                correctAnswer: 'B',
                explanation: 'The commutator, along with the brushes, acts as a mechanical rectifier or inverter, converting the alternating current induced in the armature conductors into direct current for the external circuit.'
            },
            {
                question: 'In a DC motor, what is the significance of the back EMF ($E_b$)?',
                options: {
                    A: 'It is the main source of torque',
                    B: 'It helps the motor start quickly',
                    C: 'It opposes the supply voltage and regulates the armature current',
                    D: 'It is always equal to the supply voltage'
                },
                correctAnswer: 'C',
                explanation: 'Back EMF is an induced voltage that opposes the main supply voltage. According to the voltage equation ($V = E_b + I_a R_a$), the armature current drawn is $I_a = (V - E_b) / R_a$. This self-regulating mechanism is crucial for the stable operation of the motor.'
            },
            {
                question: 'For a 4-pole, lap-wound DC machine, how many parallel paths ($A$) are there in the armature winding?',
                options: {
                    A: '2',
                    B: '4',
                    C: '6',
                    D: '8'
                },
                correctAnswer: 'B',
                explanation: 'In a lap-wound DC machine, the number of parallel paths ($A$) is always equal to the number of poles ($P$). Therefore, for a 4-pole machine, A = 4.'
            }
        ]
    },
    {
        name: 'Transformers',
        description: 'Understand how transformers work, their types, and their vital role in power systems.',
        icon: <TransformerIcon />,
        explanationContent: `
# Transformers

## Introduction
A transformer is a static electrical device that transfers electrical energy between two or more circuits through electromagnetic induction. It is used to "step-up" or "step-down" voltage levels.

## Principle of Operation
A transformer works on the principle of mutual induction. When an alternating voltage is applied to the primary winding, it creates a varying magnetic flux in the core. This flux links with the secondary winding and induces an EMF in it, according to Faraday's law of electromagnetic induction.

## Key Equations
- **Turns Ratio:** $a = \\frac{N_p}{N_s} = \\frac{V_p}{V_s} = \\frac{I_s}{I_p}$
- **EMF Equation:** $E = 4.44 f N \\phi_m$
Where $N_p, N_s$ are primary/secondary turns, $V_p, V_s$ are voltages, $I_p, I_s$ are currents, $f$ is frequency, and $\\phi_m$ is max flux.

## Practical Calculation Exercise
A 200 kVA, 11000/440 V, 50 Hz single-phase transformer has 80 turns on the secondary winding. Calculate:
1. The approximate number of turns on the primary winding.
2. The approximate primary and secondary full-load currents.

### Solution
1. **Primary Turns ($N_p$):**
   Using the voltage ratio: $\\frac{V_p}{V_s} = \\frac{N_p}{N_s}$
   $N_p = N_s \\times \\frac{V_p}{V_s} = 80 \\times \\frac{11000}{440} = 80 \\times 25 = 2000$ turns.

2. **Full-Load Currents:**
   Primary Current ($I_p$): $I_p = \\frac{kVA \\times 1000}{V_p} = \\frac{200 \\times 1000}{11000} \\approx 18.18$ A.
   Secondary Current ($I_s$): $I_s = \\frac{kVA \\times 1000}{V_s} = \\frac{200 \\times 1000}{440} \\approx 454.55$ A.
`,
        quizContent: [
            {
                question: 'A transformer core is laminated to:',
                options: {
                    A: 'Reduce copper loss',
                    B: 'Reduce eddy current loss',
                    C: 'Reduce hysteresis loss',
                    D: 'Simplify its construction'
                },
                correctAnswer: 'B',
                // Fix: Corrected a typo in the string escape sequence from `\\'` to `\'`.
                explanation: 'Laminating the core increases its resistance to eddy currents, thereby reducing the I²R losses caused by them. This significantly improves the transformer\'s efficiency.'
            },
            {
                question: 'In an ideal transformer, what is the relationship between input power and output power?',
                options: {
                    A: 'Input power is greater than output power',
                    B: 'Output power is greater than input power',
                    C: 'Input power is equal to output power',
                    D: 'It depends on the load'
                },
                correctAnswer: 'C',
                explanation: 'An ideal transformer is assumed to have no losses (no copper loss, no iron loss). Therefore, the power transferred from the primary to the secondary is 100% efficient, meaning input power equals output power.'
            }
        ]
    },
    {
        name: 'Induction Motors',
        description: 'Learn about the workhorse of the industry, the asynchronous induction motor.',
        icon: <InductionMotorIcon />,
        explanationContent: '# Induction Motors\\n\\nContent coming soon.',
        quizContent: []
    },
    {
        name: 'Synchronous Machines',
        description: 'Discover synchronous generators and motors used in power generation and constant speed applications.',
        icon: <SynchronousMotorIcon />,
        explanationContent: '# Synchronous Machines\\n\\nContent coming soon.',
        quizContent: []
    },
    {
        name: 'Magnetic Circuits',
        description: 'Understand the fundamentals of magnetic fields and circuits, the basis for all electrical machines.',
        icon: <MagneticCircuitIcon />,
        explanationContent: '# Magnetic Circuits\\n\\nContent coming soon.',
        quizContent: []
    }
];