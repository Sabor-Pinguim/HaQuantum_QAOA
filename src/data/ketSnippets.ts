export interface CircuitStageSnippet {
  id: 'init' | 'phase' | 'mixer' | 'measure';
  gateLabel: string;
  mathLabel: string;
  colorToken: 'cyan' | 'emerald' | 'violet' | 'amber';
  titlePt: string;
  titleEn: string;
  descPt: string;
  descEn: string;
  ketCode: string;
  lineRange: string;
}

export const CIRCUIT_STAGES: CircuitStageSnippet[] = [
  {
    id: 'init',
    gateLabel: 'H⊗¹⁶',
    mathLabel: '|+⟩⊗¹⁶',
    colorToken: 'cyan',
    titlePt: '1. Superposição Uniforme',
    titleEn: '1. Uniform Superposition',
    descPt:
      'Alocamos N² = 16 qubits (matriz x_{i,t}) e aplicamos portas Hadamard em todos eles, colocando o registrador em superposição igual de todas as 65.536 configurações possíveis.',
    descEn:
      'We allocate N² = 16 qubits (x_{i,t} matrix) and apply Hadamard gates to all of them, placing the register in an equal superposition of all 65,536 possible bitstrings.',
    ketCode: `proc = Process()
q = proc.alloc(n * n)  # 16 qubits para 4 localidades

# Estado inicial |+⟩^⊗16 (superposição uniforme)
H(q)`,
    lineRange: 'L400–L404',
  },
  {
    id: 'phase',
    gateLabel: 'U_C(γ)',
    mathLabel: 'e^{-iγH_P}',
    colorToken: 'emerald',
    titlePt: '2. Separação de Fase (Custo)',
    titleEn: '2. Phase Separation (Cost)',
    descPt:
      'Evoluímos o estado sob o Hamiltoniano do problema H_P = α·H_carbono + β·H_tempo + A·H_TSP. Rotas com custos e penalidades diferentes acumulam fases quânticas proporcionais à sua energia.',
    descEn:
      'We evolve the state under the problem Hamiltonian H_P = α·H_carbon + β·H_time + A·H_TSP. Routes with different costs and penalties accumulate quantum phases proportional to their energy.',
    ketCode: `# Separação de fase: e^{-i γ_l H_P}
hp = construir_hamiltoniano(q, alpha, beta_w, A)
evolve(gammas[camada] * hp)`,
    lineRange: 'L409–L412',
  },
  {
    id: 'mixer',
    gateLabel: 'U_M(β)',
    mathLabel: 'e^{-iβH_M}',
    colorToken: 'violet',
    titlePt: '3. Operador de Mistura (Interferência)',
    titleEn: '3. Mixer Operator (Interference)',
    descPt:
      'O Hamiltoniano de mistura faz as amplitudes interferirem construtivamente nas rotas de menor energia e destrutivamente nas rotas inválidas ou de custo elevado.',
    descEn:
      'The mixer Hamiltonian causes amplitudes to interfere constructively on low-energy routes and destructively on invalid or high-cost routes.',
    ketCode: `# Mistura: e^{-i β_l H_M}
with obs():
    hm = sum(B(q[k]) for k in range(n * n))
evolve(betas[camada] * hm)`,
    lineRange: 'L414–L417',
  },
  {
    id: 'measure',
    gateLabel: 'M',
    mathLabel: '⟨H_P⟩ / Shots',
    colorToken: 'amber',
    titlePt: '4. Medição & Loop Clássico (COBYLA)',
    titleEn: '4. Measurement & Classical Loop (COBYLA)',
    descPt:
      'Medimos o valor esperado ⟨H_P⟩ para o otimizador COBYLA atualizar (γ, β). Após convergir para (γ*, β*), amostramos 2.048 shots e decodificamos os bitstrings válidos em rotas.',
    descEn:
      'We evaluate ⟨H_P⟩ so the COBYLA optimizer updates (γ, β). After converging to (γ*, β*), we sample 2,048 shots and decode valid bitstrings back into delivery routes.',
    ketCode: `# Avaliação no loop COBYLA
hp_final = construir_hamiltoniano(q, alpha, beta_w, A)
ev = exp_value(hp_final).get()

# Amostragem final com parâmetros ótimos
amostras = sample(q, shots=2048).get()`,
    lineRange: 'L420–L547',
  },
];
