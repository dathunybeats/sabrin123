export type Difficulty = "easy" | "medium" | "hard" | "very-hard";
export type TopicDifficulty = "accessible" | "moderate" | "challenging";

export interface Paper {
  year: number;
  difficulty: Difficulty;
  difficultyScore: 1 | 2 | 3 | 4;
  qpFile: string;
  msFile: string;
  topicsHeavy: number[];
  notes: string;
  totalMarks: number;
}

export interface Topic {
  id: number;
  name: string;
  shortName: string;
  colorClass: string;
  bgClass: string;
  borderClass: string;
  dotClass: string;
  topicDifficulty: TopicDifficulty;
  keyConcepts: string[];
  examTips: string[];
  commonMistakes: string[];
  requiredEquations: string[];
}

export const topics: Topic[] = [
  {
    id: 1,
    name: "Formulae, Equations & Amount of Substance",
    shortName: "Formulae & Moles",
    colorClass: "text-blue-700",
    bgClass: "bg-blue-50",
    borderClass: "border-blue-200",
    dotClass: "bg-blue-500",
    topicDifficulty: "accessible",
    keyConcepts: [
      "Moles: n = m/M (mass ÷ molar mass)",
      "Empirical and molecular formulae from % composition",
      "Balancing equations and writing ionic equations",
      "Percentage yield and atom economy",
      "Concentration: c = n/V (mol/dm³)",
      "Ideal gas equation: pV = nRT",
      "Molar volume at RTP = 24 dm³/mol",
      "Titration calculations and back titrations",
    ],
    examTips: [
      "Always show every step in mole calculations — method marks are given even if the final answer is wrong",
      "Convert cm³ to dm³ by dividing by 1000 before using c = n/V",
      "Atom economy = (Mr of desired product ÷ sum of Mr of all products) × 100",
      "Percentage yield = (actual moles ÷ theoretical moles) × 100",
      "For empirical formula: divide % by Mr, then divide by smallest, then round to whole numbers",
    ],
    commonMistakes: [
      "Using cm³ instead of dm³ in concentration calculations (must ÷1000 first)",
      "Forgetting to multiply by the stoichiometric ratio when calculating theoretical yield",
      "Confusing empirical formula (simplest whole number ratio) with molecular formula",
      "Not including state symbols in full ionic equations",
    ],
    requiredEquations: [
      "n = m / M",
      "c = n / V (V in dm³)",
      "pV = nRT",
      "% yield = (actual / theoretical) × 100",
      "Atom economy = (Mr desired product / ΣMr all products) × 100",
      "RAM = Σ(isotope mass × % abundance) / 100",
    ],
  },
  {
    id: 2,
    name: "Atomic Structure and Periodic Table",
    shortName: "Atomic Structure",
    colorClass: "text-violet-700",
    bgClass: "bg-violet-50",
    borderClass: "border-violet-200",
    dotClass: "bg-violet-500",
    topicDifficulty: "accessible",
    keyConcepts: [
      "Subatomic particles: protons, neutrons, electrons — their charges and masses",
      "Mass number (A), atomic number (Z), and isotopes",
      "Relative atomic mass (RAM) calculated from isotope abundances",
      "Electron configuration in shells and subshells (1s, 2s, 2p, 3s, 3p, 3d, 4s)",
      "First ionisation energy and trends across periods and down groups",
      "Successive ionisation energies and evidence for shell structure",
      "Periodic trends: atomic radius, electronegativity, melting point",
    ],
    examTips: [
      "Write full electron configurations: e.g. Al = 1s² 2s² 2p⁶ 3s² 3p¹",
      "Successive IE: a large jump between two values means you've crossed a shell boundary",
      "Explain periodic trends with BOTH increasing nuclear charge AND electron shielding",
      "Atomic radius decreases across a period (more protons, same shielding, electrons pulled in)",
      "Down a group: atomic radius increases, IE decreases (more shielding, electrons further from nucleus)",
    ],
    commonMistakes: [
      "Forgetting that 4s fills before 3d but empties before 3d in transition metals",
      "Explaining IE trend with only nuclear charge — must also mention shielding",
      "Saying electrons are 'removed' in ionisation without specifying from the outer shell",
    ],
    requiredEquations: [
      "RAM = Σ(isotope mass × % abundance) / 100",
      "IE: X(g) → X⁺(g) + e⁻  (1st ionisation energy)",
    ],
  },
  {
    id: 3,
    name: "Bonding and Structure",
    shortName: "Bonding & Structure",
    colorClass: "text-emerald-700",
    bgClass: "bg-emerald-50",
    borderClass: "border-emerald-200",
    dotClass: "bg-emerald-500",
    topicDifficulty: "moderate",
    keyConcepts: [
      "Ionic bonding: electron transfer, giant ionic lattice",
      "Covalent bonding: electron sharing, single/double/triple bonds",
      "Dative (coordinate) covalent bonds — both electrons from one atom",
      "Metallic bonding: sea of delocalised electrons",
      "VSEPR theory: shapes and bond angles (linear, bent, trigonal planar, tetrahedral, etc.)",
      "Polarity: electronegativity difference creates polar bonds and polar molecules",
      "Types of structure: giant ionic, giant covalent, simple molecular, metallic",
      "Intermolecular forces: London forces, permanent dipole-dipole, hydrogen bonding",
    ],
    examTips: [
      "Always state the shape AND the bond angle — e.g. 'tetrahedral, 109.5°'",
      "Count bonding pairs AND lone pairs for VSEPR — lone pairs repel more",
      "Hydrogen bonds only form with N–H, O–H, F–H and a lone pair on N, O, or F",
      "To explain high boiling point: identify the strongest type of intermolecular force",
      "Giant covalent structures (diamond, SiO₂) have very high melting points — strong covalent bonds throughout",
    ],
    commonMistakes: [
      "Forgetting that lone pairs reduce bond angles below the ideal value",
      "Calling intermolecular forces 'bonds' — they are forces, not bonds",
      "Saying a molecule is polar just because it has polar bonds — must check symmetry",
      "Drawing H₂O as linear (it is bent: 104.5° due to 2 lone pairs)",
    ],
    requiredEquations: [
      "Bond angle: tetrahedral 109.5°, trigonal planar 120°, linear 180°, octahedral 90°",
    ],
  },
  {
    id: 4,
    name: "Introductory Organic Chemistry: Alkanes & Alkenes",
    shortName: "Alkanes & Alkenes",
    colorClass: "text-rose-700",
    bgClass: "bg-rose-50",
    borderClass: "border-rose-200",
    dotClass: "bg-rose-500",
    topicDifficulty: "challenging",
    keyConcepts: [
      "Homologous series and functional groups",
      "IUPAC naming: alkanes (–ane), alkenes (–ene) with position numbers",
      "Structural isomerism: chain, positional, functional group",
      "E/Z (geometric) isomerism in alkenes — restricted rotation around C=C",
      "Alkanes: combustion (complete and incomplete) and free radical substitution mechanism",
      "Alkenes: electrophilic addition (HBr, Br₂, H₂O, H₂) and Markovnikov's rule",
      "Addition polymerisation of alkenes",
      "Test for alkenes: decolourise bromine water",
    ],
    examTips: [
      "Free radical substitution: always write initiation → propagation (×2 steps) → termination",
      "Curly arrows must go from bond/lone pair to atom — never backwards",
      "E/Z isomerism only applies when each carbon of C=C has two DIFFERENT groups",
      "Markovnikov's rule: H adds to the carbon that already has more H atoms",
      "Electrophilic addition of Br₂: draw the cyclic bromonium ion intermediate for full marks",
      "Name alkenes with the lowest possible locant for the double bond",
    ],
    commonMistakes: [
      "Writing half-headed (homolytic) arrows in ionic mechanisms — use full curly arrows",
      "Forgetting the propagation step has TWO equations in free radical substitution",
      "Confusing E (trans-like) with Z (cis-like) — use Cahn-Ingold-Prelog priority rules",
      "Omitting the + sign (carbocation) when drawing electrophilic addition intermediates",
    ],
    requiredEquations: [
      "Alkane general formula: CₙH₂ₙ₊₂",
      "Alkene general formula: CₙH₂ₙ",
      "Complete combustion: CₙH₂ₙ₊₂ + O₂ → CO₂ + H₂O",
      "Incomplete combustion: CₙH₂ₙ₊₂ + O₂ → CO + H₂O (or C + H₂O)",
    ],
  },
];

export const papers: Paper[] = [
  {
    year: 2016,
    difficulty: "easy",
    difficultyScore: 1,
    qpFile: "/papers/2016-qp.pdf",
    msFile: "/papers/2016-ms.pdf",
    topicsHeavy: [1, 2],
    notes: "First year of the new specification. Straightforward and predictable — great starting point.",
    totalMarks: 80,
  },
  {
    year: 2017,
    difficulty: "easy",
    difficultyScore: 2,
    qpFile: "/papers/2017-qp.pdf",
    msFile: "/papers/2017-ms.pdf",
    topicsHeavy: [1, 3],
    notes: "Clear question wording and familiar structures. Good for building confidence early on.",
    totalMarks: 80,
  },
  {
    year: 2018,
    difficulty: "medium",
    difficultyScore: 2,
    qpFile: "/papers/2018-qp.pdf",
    msFile: "/papers/2018-ms.pdf",
    topicsHeavy: [2, 3],
    notes: "Starts to stretch understanding. Some multi-step questions. Good all-round practice.",
    totalMarks: 80,
  },
  {
    year: 2019,
    difficulty: "hard",
    difficultyScore: 3,
    qpFile: "/papers/2019-qp.pdf",
    msFile: "/papers/2019-ms.pdf",
    topicsHeavy: [1, 4],
    notes: "Noticeably harder with more synoptic links between topics. Tackle after solid foundations.",
    totalMarks: 80,
  },
  {
    year: 2020,
    difficulty: "easy",
    difficultyScore: 1,
    qpFile: "/papers/2020-qp.pdf",
    msFile: "/papers/2020-ms.pdf",
    topicsHeavy: [1, 2],
    notes: "COVID-adapted paper with accessible questions. Useful for checking core understanding.",
    totalMarks: 80,
  },
  {
    year: 2021,
    difficulty: "medium",
    difficultyScore: 2,
    qpFile: "/papers/2021-qp.pdf",
    msFile: "/papers/2021-ms.pdf",
    topicsHeavy: [2, 3],
    notes: "Post-COVID return to standard format. Balanced difficulty across all four topics.",
    totalMarks: 80,
  },
  {
    year: 2022,
    difficulty: "medium",
    difficultyScore: 2,
    qpFile: "/papers/2022-qp.pdf",
    msFile: "/papers/2022-ms.pdf",
    topicsHeavy: [3, 4],
    notes: "Back to full standard. Good mix of calculation and descriptive questions.",
    totalMarks: 80,
  },
  {
    year: 2023,
    difficulty: "hard",
    difficultyScore: 3,
    qpFile: "/papers/2023-qp.pdf",
    msFile: "/papers/2023-ms.pdf",
    topicsHeavy: [1, 4],
    notes: "One of the harder recent papers. Demanding organic and moles questions.",
    totalMarks: 80,
  },
  {
    year: 2024,
    difficulty: "hard",
    difficultyScore: 4,
    qpFile: "/papers/2024-qp.pdf",
    msFile: "/papers/2024-ms.pdf",
    topicsHeavy: [2, 4],
    notes: "Most recent paper. Synoptic and challenging. Complete this last to test exam readiness.",
    totalMarks: 80,
  },
];

export const difficultyConfig = {
  easy: {
    label: "Accessible",
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    stars: 1,
  },
  medium: {
    label: "Moderate",
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
    stars: 2,
  },
  hard: {
    label: "Challenging",
    color: "text-orange-700",
    bg: "bg-orange-50",
    border: "border-orange-200",
    stars: 3,
  },
  "very-hard": {
    label: "Expert",
    color: "text-red-700",
    bg: "bg-red-50",
    border: "border-red-200",
    stars: 4,
  },
};

export function getTopicById(id: number): Topic | undefined {
  return topics.find((t) => t.id === id);
}

export function getPapersForTopic(topicId: number): Paper[] {
  return papers.filter((p) => p.topicsHeavy.includes(topicId));
}
