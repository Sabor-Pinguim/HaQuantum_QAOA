export interface CityNode {
  id: number;
  labelPt: string;
  labelEn: string;
  shortLabel: string;
  x: number;
  y: number;
  isHub?: boolean;
}

export interface RouteEdge {
  from: number;
  to: number;
  time: number; // minutes
  co2: number;  // kg CO2
  isAsymmetricHighlight?: boolean;
}

export interface ClassicalRoute {
  id: string;
  order: number[]; // e.g. [0, 1, 2, 3]
  label: string;   // "0 → 1 → 2 → 3 → 0"
  time: number;
  co2: number;
  category: 'green' | 'fast' | 'dominated';
}

export interface ScenarioPreset {
  id: 'green' | 'balanced' | 'main' | 'fast';
  alpha: number; // CO2 weight (matches notebook)
  beta: number;  // Time weight (matches notebook)
  labelPt: string;
  labelEn: string;
  descPt: string;
  descEn: string;
}

export const COLAB_URL =
  'https://colab.research.google.com/drive/1DMibYxx9jVkhCnbBce-P60FkFCHWHeLE';
export const GITHUB_URL = 'https://github.com/Sabor-Pinguim/HaQuantum_QAOA';
export const KET_URL = 'https://quantumket.org';

export const N_CITIES = 4;
export const N_QUBITS = N_CITIES * N_CITIES; // 16 qubits
export const PENALTY_A = 500;

export const TIME_MATRIX: number[][] = [
  [0, 15, 10, 25],
  [15, 0, 15, 10],
  [10, 15, 0, 15],
  [25, 10, 15, 0],
];

export const CO2_MATRIX: number[][] = [
  [0, 10, 30, 15],
  [10, 0, 10, 25],
  [30, 10, 0, 10],
  [15, 25, 10, 0],
];

export const CITIES: CityNode[] = [
  { id: 0, labelPt: 'Hub (0)', labelEn: 'Hub (0)', shortLabel: 'HUB', x: 110, y: 155, isHub: true },
  { id: 1, labelPt: 'Ponto 1', labelEn: 'Point 1', shortLabel: 'P1', x: 265, y: 65 },
  { id: 2, labelPt: 'Ponto 2', labelEn: 'Point 2', shortLabel: 'P2', x: 420, y: 155 },
  { id: 3, labelPt: 'Ponto 3', labelEn: 'Point 3', shortLabel: 'P3', x: 265, y: 245 },
];

export const EDGES: RouteEdge[] = [
  { from: 0, to: 1, time: 15, co2: 10 },
  { from: 0, to: 2, time: 10, co2: 30, isAsymmetricHighlight: true },
  { from: 0, to: 3, time: 25, co2: 15 },
  { from: 1, to: 2, time: 15, co2: 10 },
  { from: 1, to: 3, time: 10, co2: 25 },
  { from: 2, to: 3, time: 15, co2: 10 },
];

export const CLASSICAL_ROUTES: ClassicalRoute[] = [
  {
    id: '0-1-2-3',
    order: [0, 1, 2, 3],
    label: '0 → 1 → 2 → 3 → 0',
    time: 70,
    co2: 45,
    category: 'green',
  },
  {
    id: '0-3-2-1',
    order: [0, 3, 2, 1],
    label: '0 → 3 → 2 → 1 → 0',
    time: 70,
    co2: 45,
    category: 'green',
  },
  {
    id: '0-1-3-2',
    order: [0, 1, 3, 2],
    label: '0 → 1 → 3 → 2 → 0',
    time: 50,
    co2: 75,
    category: 'fast',
  },
  {
    id: '0-2-3-1',
    order: [0, 2, 3, 1],
    label: '0 → 2 → 3 → 1 → 0',
    time: 50,
    co2: 75,
    category: 'fast',
  },
  {
    id: '0-2-1-3',
    order: [0, 2, 1, 3],
    label: '0 → 2 → 1 → 3 → 0',
    time: 60,
    co2: 80,
    category: 'dominated',
  },
  {
    id: '0-3-1-2',
    order: [0, 3, 1, 2],
    label: '0 → 3 → 1 → 2 → 0',
    time: 60,
    co2: 80,
    category: 'dominated',
  },
];

export const SCENARIO_PRESETS: ScenarioPreset[] = [
  {
    id: 'green',
    alpha: 3.0,
    beta: 1.0,
    labelPt: 'Sustentável (α=3, β=1)',
    labelEn: 'Green (α=3, β=1)',
    descPt: 'Prioridade máxima em redução de carbono',
    descEn: 'Maximum priority on carbon reduction',
  },
  {
    id: 'balanced',
    alpha: 1.0,
    beta: 1.0,
    labelPt: 'Equilibrado (α=1, β=1)',
    labelEn: 'Balanced (α=1, β=1)',
    descPt: 'Peso igual para CO₂ e tempo de viagem',
    descEn: 'Equal weight for CO₂ and travel time',
  },
  {
    id: 'main',
    alpha: 1.0,
    beta: 2.0,
    labelPt: 'Notebook (α=1, β=2)',
    labelEn: 'Notebook (α=1, β=2)',
    descPt: 'Cenário principal: agilidade com penalização de CO₂',
    descEn: 'Main scenario: agility while penalizing CO₂',
  },
  {
    id: 'fast',
    alpha: 1.0,
    beta: 3.0,
    labelPt: 'Expresso (α=1, β=3)',
    labelEn: 'Express (α=1, β=3)',
    descPt: 'Prioridade máxima em velocidade de entrega',
    descEn: 'Maximum priority on delivery speed',
  },
];

export function computeQuboCost(route: ClassicalRoute, alpha: number, beta: number): number {
  return alpha * route.co2 + beta * route.time;
}

export function getBestRoute(alpha: number, beta: number): ClassicalRoute {
  return CLASSICAL_ROUTES.reduce((best, curr) =>
    computeQuboCost(curr, alpha, beta) < computeQuboCost(best, alpha, beta) ? curr : best
  );
}

/**
 * Visual-only preview distribution for the simulator UI before the real
 * 16-qubit statevector QAOA engine is wired in.
 */
export function getPreviewHistogram(alpha: number, beta: number) {
  const costs = CLASSICAL_ROUTES.map((r) => ({
    route: r,
    cost: computeQuboCost(r, alpha, beta),
  }));
  const minCost = Math.min(...costs.map((c) => c.cost));
  const rawWeights = costs.map((c) => Math.exp(-(c.cost - minCost) / 28));
  const totalWeight = rawWeights.reduce((acc, w) => acc + w, 0);

  return costs
    .map((c, idx) => ({
      route: c.route,
      cost: c.cost,
      probability: (rawWeights[idx] / totalWeight) * 100,
      isOptimal: Math.abs(c.cost - minCost) < 1e-6,
    }))
    .sort((a, b) => b.probability - a.probability);
}

/**
 * Visual-only preview COBYLA convergence curve (stylized smooth descent)
 * for layout verification before the live engine is plugged in.
 */
export function getPreviewConvergence(alpha: number, beta: number) {
  const best = getBestRoute(alpha, beta);
  const target = computeQuboCost(best, alpha, beta);
  const start = target + 1350;
  const points: { iter: number; energy: number }[] = [];

  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const decay = Math.exp(-4.2 * t);
    const ripple = Math.sin(i * 0.9) * 45 * Math.exp(-2.8 * t);
    const energy = Math.max(target + 18, target + 22 + (start - target) * decay + ripple);
    points.push({ iter: i * 3, energy: Number(energy.toFixed(1)) });
  }
  return { points, target, finalEnergy: points[points.length - 1].energy };
}

export const SCALING_TABLE = [
  { cities: 4, qubits: 16, routes: '6', logRoutes: 0.78, approachPt: 'Clássico trivial / QAOA demonstrativo', approachEn: 'Trivial classical / QAOA demo' },
  { cities: 10, qubits: 100, routes: '362.880', logRoutes: 5.56, approachPt: 'QAOA começa a ser competitivo', approachEn: 'QAOA starts becoming competitive' },
  { cities: 20, qubits: 400, routes: '1,2 × 10¹⁷', logRoutes: 17.08, approachPt: 'Heurísticas / QAOA & VQE', approachEn: 'Heuristics / QAOA & VQE' },
  { cities: 50, qubits: 2500, routes: '6,0 × 10⁶²', logRoutes: 62.78, approachPt: 'Intratável classicamente', approachEn: 'Classically intractable' },
];
