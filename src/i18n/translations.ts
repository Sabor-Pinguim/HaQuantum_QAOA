export type Lang = 'pt' | 'en';

export interface Translations {
  nav: {
    event: string;
    dilemma: string;
    simulator: string;
    underHood: string;
    scaling: string;
    colab: string;
    github: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    ctaSimulator: string;
    ctaColab: string;
    ctaEvent: string;
    stats: {
      qubitsLabel: string;
      qubitsVal: string;
      algoLabel: string;
      algoVal: string;
      platformLabel: string;
      platformVal: string;
      statusLabel: string;
      statusVal: string;
    };
    telemetryTitle: string;
    telemetryTag: string;
  };
  event: {
    eyebrow: string;
    title: string;
    subtitle: string;
    placeholderBanner: string;
    whatWasTitle: string;
    whatWasBody: string;
    challengeTitle: string;
    challengeBody: string;
    metaCards: {
      organizerLabel: string;
      organizerVal: string;
      formatLabel: string;
      formatVal: string;
      durationLabel: string;
      durationVal: string;
      resultLabel: string;
      resultVal: string;
    };
    timelineTitle: string;
    timeline: {
      step: string;
      title: string;
      desc: string;
    }[];
    teamTitle: string;
    teamName: string;
    teamStory: string;
    teamMembers: {
      name: string;
      role: string;
    }[];
  };
  dilemma: {
    eyebrow: string;
    title: string;
    subtitle: string;
    graphTitle: string;
    graphHint: string;
    asymmetryBadge: string;
    asymmetryNote: string;
    selectedEdgeTitle: string;
    timeLabel: string;
    co2Label: string;
    matricesTitle: string;
    timeMatrixTitle: string;
    co2MatrixTitle: string;
    paretoTitle: string;
    paretoSubtitle: string;
    legendGreen: string;
    legendFast: string;
    legendDominated: string;
  };
  simulator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    previewBanner: string;
    controlsTitle: string;
    sliderLeft: string;
    sliderRight: string;
    alphaLabel: string;
    betaLabel: string;
    presetsLabel: string;
    mapTitle: string;
    kpiRoute: string;
    kpiTime: string;
    kpiCo2: string;
    kpiSavings: string;
    kpiSavingsSub: string;
    kpiQubo: string;
    histogramTitle: string;
    histogramSub: string;
    convergenceTitle: string;
    convergenceSub: string;
    optimalTag: string;
    iterLabel: string;
    energyLabel: string;
  };
  underHood: {
    eyebrow: string;
    title: string;
    subtitle: string;
    quboTitle: string;
    quboTabs: {
      id: 'total' | 'carbon' | 'time' | 'tsp';
      label: string;
      formula: string;
      desc: string;
      detail: string;
    }[];
    circuitTitle: string;
    circuitHint: string;
    codeHeader: string;
  };
  scaling: {
    eyebrow: string;
    title: string;
    subtitle: string;
    chartTitle: string;
    chartSub: string;
    tableHeaders: {
      cities: string;
      qubits: string;
      routes: string;
      approach: string;
    };
    nisqTitle: string;
    nisqItems: { title: string; desc: string }[];
    futureTitle: string;
    futureItems: { title: string; desc: string }[];
  };
  footer: {
    tagline: string;
    builtFor: string;
    linksTitle: string;
  };
}

export const TRANSLATIONS: Record<Lang, Translations> = {
  pt: {
    nav: {
      event: 'O Evento',
      dilemma: 'O Dilema',
      simulator: 'Simulador',
      underHood: 'QUBO & QAOA',
      scaling: 'Clássico × Quântico',
      colab: 'Colab',
      github: 'GitHub',
    },
    hero: {
      badge: 'Finalista · HaQuantum 2026 — A Cidade Quântica (Instituto Foton)',
      titleStart: 'Rotas Urbanas Sustentáveis com ',
      titleAccent: 'Computação Quântica',
      subtitle:
        'Como modelamos o Problema do Caixeiro Viajante (TSP) multi-objetivo — equilibrando tempo de entrega e emissão de CO₂ — em um Hamiltoniano QUBO de 16 qubits resolvido via QAOA em Ket Quantum Programming.',
      ctaSimulator: 'Explorar Simulador',
      ctaColab: 'Abrir no Google Colab',
      ctaEvent: 'Sobre o HaQuantum 2026',
      stats: {
        qubitsLabel: 'Registrador',
        qubitsVal: '16 Qubits (N²)',
        algoLabel: 'Algoritmo',
        algoVal: 'QAOA + COBYLA',
        platformLabel: 'Framework',
        platformVal: 'Ket Quantum',
        statusLabel: 'Resultado',
        statusVal: 'Finalista 2026',
      },
      telemetryTitle: 'Estado do Sistema · 4 Localidades',
      telemetryTag: 'QUBO MULTI-OBJETIVO',
    },
    event: {
      eyebrow: '01 · O Hackathon',
      title: 'O que foi o HaQuantum 2026',
      subtitle:
        'Mais do que código: uma imersão em computação quântica aplicada a desafios reais de cidades inteligentes, promovida pelo Instituto Foton.',
      placeholderBanner:
        'Seção em modo rascunho — textos marcados com [PLACEHOLDER] serão preenchidos com os detalhes oficiais da equipe e bastidores do evento.',
      whatWasTitle: 'Sobre o Evento',
      whatWasBody:
        'O HaQuantum 2026 reuniu estudantes, pesquisadores e desenvolvedores em torno do tema "A Cidade Quântica", propondo soluções baseadas em algoritmos quânticos usando a linguagem brasileira Ket Quantum Programming. [PLACEHOLDER: adicionar descrição de como foi a atmosfera do evento, número de participantes/equipes e destaques das palestras e mentorias.]',
      challengeTitle: 'O Desafio: A Cidade Quântica',
      challengeBody:
        'Nossa equipe escolheu atacar o gargalo logístico das entregas urbanas: reduzir a pegada de carbono sem comprometer o SLA de velocidade. O objetivo não era apenas "vencer" um computador clássico em 4 pontos, mas construir uma formulação QUBO parametrizada por (α, β) que escala para frotas complexas.',
      metaCards: {
        organizerLabel: 'Organização',
        organizerVal: 'Instituto Foton · Ket',
        formatLabel: 'Formato',
        formatVal: '[PLACEHOLDER: Online / Híbrido]',
        durationLabel: 'Data & Duração',
        durationVal: '[PLACEHOLDER: Mês/2026 · XXh]',
        resultLabel: 'Conquista',
        resultVal: 'Equipe Finalista',
      },
      timelineTitle: 'Jornada no Evento',
      timeline: [
        {
          step: 'Etapa 01',
          title: 'Aquecimento & Oficinas de Ket',
          desc: '[PLACEHOLDER: Introdução à plataforma Ket Quantum Programming, revisão de QUBO/QAOA e formação das equipes.]',
        },
        {
          step: 'Etapa 02',
          title: 'Modelagem do Hamiltoniano',
          desc: 'Tradução das restrições one-hot do TSP e dos objetivos concorrentes (CO₂ e Tempo) para operadores de Pauli em 16 qubits.',
        },
        {
          step: 'Etapa 03',
          title: 'Otimização QAOA & Validação',
          desc: 'Integração com COBYLA (SciPy), validação clássica exata das 6 rotas e análise de sensibilidade dos pesos α e β.',
        },
        {
          step: 'Etapa 04',
          title: 'Pitch & Classificação para a Final',
          desc: '[PLACEHOLDER: Apresentação para a banca avaliadora, feedback recebido e destaque da nossa abordagem crítica sobre a era NISQ.]',
        },
      ],
      teamTitle: 'Equipe & Bastidores',
      teamName: '[PLACEHOLDER: Nome da Equipe]',
      teamStory:
        '[PLACEHOLDER: Espaço reservado para contar um pouco da experiência da equipe durante a maratona — principais aprendizados, desafios superados com o simulador Ket e o que mais marcou vocês até a final.]',
      teamMembers: [
        { name: '[Integrante 1]', role: '[PLACEHOLDER: Papel / GitHub]' },
        { name: '[Integrante 2]', role: '[PLACEHOLDER: Papel / GitHub]' },
        { name: '[Integrante 3]', role: '[PLACEHOLDER: Papel / GitHub]' },
      ],
    },
    dilemma: {
      eyebrow: '02 · O Problema',
      title: 'O Dilema: Tempo × Emissão de CO₂',
      subtitle:
        'Em uma rede de 4 localidades (Hub logístico + 3 pontos de entrega), a rota mais rápida nem sempre é a mais limpa. Passe o mouse ou clique nas arestas para inspecionar cada trecho.',
      graphTitle: 'Mapa Interativo de Custos',
      graphHint: 'Clique ou passe o mouse sobre qualquer trecho',
      asymmetryBadge: 'Assimetria Estratégica',
      asymmetryNote:
        'O trecho Hub ↔ Ponto 2 é o mais rápido da cidade (10 min), mas emite 30 kg de CO₂ — o triplo dos trechos mais limpos. É esse conflito que cria a fronteira de Pareto.',
      selectedEdgeTitle: 'Trecho Selecionado',
      timeLabel: 'Tempo',
      co2Label: 'Emissão CO₂',
      matricesTitle: 'Matrizes de Entrada do Notebook',
      timeMatrixTitle: 'Tempo de Viagem (min)',
      co2MatrixTitle: 'Emissão de CO₂ (kg)',
      paretoTitle: 'Fronteira de Pareto (Todas as 6 Rotas Válidas)',
      paretoSubtitle:
        'As rotas mais rápidas (50 min) emitem 75 kg de CO₂; as mais verdes (45 kg) levam 70 min.',
      legendGreen: 'Mais Verde (45 kg · 70 min)',
      legendFast: 'Mais Rápida (75 kg · 50 min)',
      legendDominated: 'Dominada (80 kg · 60 min)',
    },
    simulator: {
      eyebrow: '03 · Simulador Interativo',
      title: 'Trade-off Dinâmico: α (CO₂) × β (Tempo)',
      subtitle:
        'Ajuste os pesos do Hamiltoniano para simular diferentes prioridades de negócio sem reformular o modelo matemático.',
      previewBanner:
        'Modo Visual Preview — A interface já calcula a rota ótima e o custo QUBO em tempo real; o motor quântico real de 16 qubits (vetor de estado QAOA) será conectado na próxima etapa.',
      controlsTitle: 'Prioridade de Negócio',
      sliderLeft: 'Foco em Sustentabilidade (α)',
      sliderRight: 'Foco em Agilidade (β)',
      alphaLabel: 'α (Peso CO₂)',
      betaLabel: 'β (Peso Tempo)',
      presetsLabel: 'Cenários do Notebook',
      mapTitle: 'Rota Ótima Destacada',
      kpiRoute: 'Rota Escolhida',
      kpiTime: 'Tempo Total',
      kpiCo2: 'Emissão Total',
      kpiSavings: 'Economia de CO₂',
      kpiSavingsSub: 'vs. pior rota (80 kg)',
      kpiQubo: 'Energia QUBO H_P*',
      histogramTitle: 'Distribuição de Bitstrings (QAOA)',
      histogramSub: 'Preview visual · distribuição condicional nas 6 rotas válidas',
      convergenceTitle: 'Convergência do Otimizador COBYLA',
      convergenceSub: 'Preview visual · minimização de ⟨H_P⟩ ao longo das iterações',
      optimalTag: 'Ótima',
      iterLabel: 'Iteração',
      energyLabel: 'Energia ⟨H_P⟩',
    },
    underHood: {
      eyebrow: '04 · Por Baixo dos Panos',
      title: 'Hamiltoniano QUBO & Circuito QAOA em Ket',
      subtitle:
        'Veja como o problema de roteamento é traduzido para a física de spins (operadores de Pauli) e executado em portas quânticas.',
      quboTitle: 'Anatomia do Hamiltoniano QUBO',
      quboTabs: [
        {
          id: 'total',
          label: 'H_total',
          formula: 'H_total = α · H_carbono + β · H_tempo + A · H_TSP',
          desc: 'A função de energia total soma os custos de negócio ponderados por (α, β) às penalidades de viabilidade da rota.',
          detail:
            'A constante A = 500 é ~7× maior que o custo máximo de qualquer rota válida, garantindo que o estado fundamental seja sempre uma permutação válida.',
        },
        {
          id: 'carbon',
          label: 'α · H_carbono',
          formula: 'H_carbono = Σ_t Σ_{i≠j} e_{ij} · x_{i,t} · x_{j,(t+1) mod n}',
          desc: 'Acumula a emissão de CO₂ (e_{ij}) sempre que a cidade i é visitada no passo t e a cidade j no passo seguinte t+1.',
          detail:
            'A condição de contorno periódica (t+1) mod n fecha o ciclo automaticamente de volta ao Hub.',
        },
        {
          id: 'time',
          label: 'β · H_tempo',
          formula: 'H_tempo = Σ_t Σ_{i≠j} t_{ij} · x_{i,t} · x_{j,(t+1) mod n}',
          desc: 'Soma os tempos de deslocamento t_{ij} ao longo do ciclo completo. Aumentar β empurra o estado ótimo para rotas expressas.',
          detail:
            'O operador B(q) = (I − Z_q)/2 do Ket converte diretamente cada variável binária x_{i,t} em um observável quântico.',
        },
        {
          id: 'tsp',
          label: 'A · H_TSP',
          formula: 'H_TSP = Σ_i (Σ_t x_{i,t} − 1)² + Σ_t (Σ_i x_{i,t} − 1)²',
          desc: 'Restrições one-hot: cada localidade é visitada exatamente uma vez e cada passo de tempo contém exatamente uma localidade.',
          detail:
            'Para qualquer rota válida, H_TSP = 0. Qualquer violação (visitar uma cidade duas vezes ou pular um passo) adiciona +500 de energia.',
        },
      ],
      circuitTitle: 'Circuito QAOA Interativo',
      circuitHint: 'Clique em cada bloco do circuito para destacar o código correspondente em Ket',
      codeHeader: 'notebook/haquantum_qaoa_rotas_sustentaveis_1.py',
    },
    scaling: {
      eyebrow: '05 · Análise Crítica',
      title: 'Clássico × Quântico & Realidade NISQ',
      subtitle:
        'O valor científico desta solução não é bater um laptop em 4 cidades — é construir a formulação que escala quando a combinatória explode.',
      chartTitle: 'Explosão Fatorial: Rotas (n−1)! vs. Qubits (n²)',
      chartSub: 'Escala logarítmica (log₁₀) do espaço de busca clássico',
      tableHeaders: {
        cities: 'Localidades (n)',
        qubits: 'Qubits (n²)',
        routes: 'Rotas (n−1)!',
        approach: 'Regime Computacional',
      },
      nisqTitle: 'Limitações Reais da Era NISQ',
      nisqItems: [
        {
          title: 'Erros de Porta (0,1% – 1%)',
          desc: 'Acumulam a cada camada QAOA, alargando o histograma de probabilidades em hardware físico.',
        },
        {
          title: 'Descoerência',
          desc: 'Limita a profundidade máxima p do circuito antes que o estado quântico perca coerência.',
        },
        {
          title: 'Conectividade Limitada',
          desc: 'Nem todo par de qubits é conectado fisicamente no chip, exigindo portas SWAP extras.',
        },
        {
          title: 'Ruído de Leitura (Readout)',
          desc: 'Erros na medição podem inverter um bit e transformar uma rota válida em inválida.',
        },
      ],
      futureTitle: 'Extensões para Produção Real',
      futureItems: [
        {
          title: 'Trânsito em Tempo Real',
          desc: 'Matrizes t_{ij} dinâmicas por faixa horária com re-otimização periódica do QAOA.',
        },
        {
          title: 'Janelas de Entrega',
          desc: 'Penalidades temporais quadráticas adicionais incorporadas diretamente em H_TSP.',
        },
        {
          title: 'Múltiplos Veículos (VRP)',
          desc: 'Generalização do TSP com variáveis x_{v,i,t} indexadas por veículo e restrições de carga.',
        },
        {
          title: 'Emissões Dinâmicas',
          desc: 'Curvas de emissão dependentes de velocidade, relevo e tipo de propulsão da frota.',
        },
      ],
    },
    footer: {
      tagline: 'Finalista do HaQuantum 2026 — A Cidade Quântica (Instituto Foton).',
      builtFor: 'Projeto aberto · Modelagem QUBO + QAOA em Ket Quantum Programming.',
      linksTitle: 'Links do Projeto',
    },
  },
  en: {
    nav: {
      event: 'The Event',
      dilemma: 'The Dilemma',
      simulator: 'Simulator',
      underHood: 'QUBO & QAOA',
      scaling: 'Classical × Quantum',
      colab: 'Colab',
      github: 'GitHub',
    },
    hero: {
      badge: 'Finalist · HaQuantum 2026 — The Quantum City (Instituto Foton)',
      titleStart: 'Sustainable Urban Routing with ',
      titleAccent: 'Quantum Computing',
      subtitle:
        'How we formulated the multi-objective Traveling Salesperson Problem (TSP) — balancing delivery time and CO₂ emissions — as a 16-qubit QUBO Hamiltonian solved with QAOA in Ket Quantum Programming.',
      ctaSimulator: 'Explore Simulator',
      ctaColab: 'Open in Google Colab',
      ctaEvent: 'About HaQuantum 2026',
      stats: {
        qubitsLabel: 'Register',
        qubitsVal: '16 Qubits (N²)',
        algoLabel: 'Algorithm',
        algoVal: 'QAOA + COBYLA',
        platformLabel: 'Framework',
        platformVal: 'Ket Quantum',
        statusLabel: 'Outcome',
        statusVal: '2026 Finalist',
      },
      telemetryTitle: 'System State · 4 Locations',
      telemetryTag: 'MULTI-OBJECTIVE QUBO',
    },
    event: {
      eyebrow: '01 · The Hackathon',
      title: 'What Was HaQuantum 2026',
      subtitle:
        'More than code: an immersion into applied quantum computing for smart-city challenges, hosted by Instituto Foton.',
      placeholderBanner:
        'Draft section — items marked with [PLACEHOLDER] will be updated with official team details and behind-the-scenes stories from the event.',
      whatWasTitle: 'About the Event',
      whatWasBody:
        'HaQuantum 2026 brought together students, researchers, and developers around the theme "The Quantum City", challenging teams to build quantum solutions using Ket Quantum Programming. [PLACEHOLDER: add event atmosphere, number of participants/teams, and highlights from talks and mentoring.]',
      challengeTitle: 'The Challenge: The Quantum City',
      challengeBody:
        'Our team tackled urban last-mile delivery logistics: cutting carbon footprint without sacrificing delivery speed SLAs. Rather than trying to beat a laptop on 4 nodes, we built a business-parameterized (α, β) QUBO formulation designed to scale.',
      metaCards: {
        organizerLabel: 'Host',
        organizerVal: 'Instituto Foton · Ket',
        formatLabel: 'Format',
        formatVal: '[PLACEHOLDER: Online / Hybrid]',
        durationLabel: 'Date & Duration',
        durationVal: '[PLACEHOLDER: Month/2026 · XXh]',
        resultLabel: 'Achievement',
        resultVal: 'Finalist Team',
      },
      timelineTitle: 'Event Journey',
      timeline: [
        {
          step: 'Stage 01',
          title: 'Warm-up & Ket Workshops',
          desc: '[PLACEHOLDER: Onboarding with Ket Quantum Programming, QUBO/QAOA fundamentals, and team formation.]',
        },
        {
          step: 'Stage 02',
          title: 'Hamiltonian Modeling',
          desc: 'Translating TSP one-hot constraints and competing objectives (CO₂ & Time) into 16-qubit Pauli operators.',
        },
        {
          step: 'Stage 03',
          title: 'QAOA Optimization & Validation',
          desc: 'SciPy COBYLA integration, exact classical validation across all 6 routes, and (α, β) sensitivity analysis.',
        },
        {
          step: 'Stage 04',
          title: 'Final Pitch & Selection',
          desc: '[PLACEHOLDER: Final pitch to the judging panel, key feedback, and recognition of our honest NISQ critical analysis.]',
        },
      ],
      teamTitle: 'Team & Behind the Scenes',
      teamName: '[PLACEHOLDER: Team Name]',
      teamStory:
        '[PLACEHOLDER: Space reserved to share the team’s marathon experience — key lessons learned, hurdles overcome with Ket, and memorable moments on the road to the finals.]',
      teamMembers: [
        { name: '[Member 1]', role: '[PLACEHOLDER: Role / GitHub]' },
        { name: '[Member 2]', role: '[PLACEHOLDER: Role / GitHub]' },
        { name: '[Member 3]', role: '[PLACEHOLDER: Role / GitHub]' },
      ],
    },
    dilemma: {
      eyebrow: '02 · The Problem',
      title: 'The Dilemma: Time × CO₂ Emissions',
      subtitle:
        'Across 4 locations (Logistics Hub + 3 delivery points), the fastest path is rarely the cleanest. Hover or click any edge to inspect its trade-off.',
      graphTitle: 'Interactive Cost Network',
      graphHint: 'Click or hover any edge to inspect',
      asymmetryBadge: 'Strategic Asymmetry',
      asymmetryNote:
        'The Hub ↔ Point 2 leg is the fastest in the city (10 min), yet emits 30 kg of CO₂ — triple the cleanest legs. This tension creates the Pareto frontier.',
      selectedEdgeTitle: 'Selected Leg',
      timeLabel: 'Time',
      co2Label: 'CO₂ Emission',
      matricesTitle: 'Notebook Input Matrices',
      timeMatrixTitle: 'Travel Time (min)',
      co2MatrixTitle: 'CO₂ Emission (kg)',
      paretoTitle: 'Pareto Frontier (All 6 Valid Routes)',
      paretoSubtitle:
        'Fastest routes (50 min) emit 75 kg CO₂; greenest routes (45 kg) take 70 min.',
      legendGreen: 'Greenest (45 kg · 70 min)',
      legendFast: 'Fastest (75 kg · 50 min)',
      legendDominated: 'Dominated (80 kg · 60 min)',
    },
    simulator: {
      eyebrow: '03 · Interactive Simulator',
      title: 'Dynamic Trade-off: α (CO₂) × β (Time)',
      subtitle:
        'Slide the Hamiltonian weights to simulate different business priorities without reformulating the mathematical model.',
      previewBanner:
        'Visual Preview Mode — Optimal route and QUBO energy update live; the real 16-qubit QAOA statevector engine will be wired in the next step.',
      controlsTitle: 'Business Priority',
      sliderLeft: 'Sustainability Focus (α)',
      sliderRight: 'Speed Focus (β)',
      alphaLabel: 'α (CO₂ Weight)',
      betaLabel: 'β (Time Weight)',
      presetsLabel: 'Notebook Scenarios',
      mapTitle: 'Highlighted Optimal Route',
      kpiRoute: 'Selected Route',
      kpiTime: 'Total Time',
      kpiCo2: 'Total Emission',
      kpiSavings: 'CO₂ Saved',
      kpiSavingsSub: 'vs. worst route (80 kg)',
      kpiQubo: 'QUBO Energy H_P*',
      histogramTitle: 'Bitstring Distribution (QAOA)',
      histogramSub: 'Visual preview · conditional distribution over 6 valid routes',
      convergenceTitle: 'COBYLA Optimizer Convergence',
      convergenceSub: 'Visual preview · ⟨H_P⟩ minimization across iterations',
      optimalTag: 'Optimal',
      iterLabel: 'Iteration',
      energyLabel: 'Energy ⟨H_P⟩',
    },
    underHood: {
      eyebrow: '04 · Under the Hood',
      title: 'QUBO Hamiltonian & QAOA Circuit in Ket',
      subtitle:
        'See how urban routing translates into spin-physics Pauli operators and executes as parameterized quantum gates.',
      quboTitle: 'QUBO Hamiltonian Anatomy',
      quboTabs: [
        {
          id: 'total',
          label: 'H_total',
          formula: 'H_total = α · H_carbon + β · H_time + A · H_TSP',
          desc: 'Total energy combines business costs weighted by (α, β) with route validity penalties.',
          detail:
            'Penalty A = 500 is ~7× larger than the maximum valid route cost, ensuring the ground state is always a valid permutation.',
        },
        {
          id: 'carbon',
          label: 'α · H_carbon',
          formula: 'H_carbon = Σ_t Σ_{i≠j} e_{ij} · x_{i,t} · x_{j,(t+1) mod n}',
          desc: 'Accumulates CO₂ emission e_{ij} whenever city i is visited at step t and city j at the next step t+1.',
          detail:
            'Periodic boundary condition (t+1) mod n automatically closes the loop back to the Hub.',
        },
        {
          id: 'time',
          label: 'β · H_time',
          formula: 'H_time = Σ_t Σ_{i≠j} t_{ij} · x_{i,t} · x_{j,(t+1) mod n}',
          desc: 'Sums travel times t_{ij} around the full cycle. Increasing β shifts the ground state toward express routes.',
          detail:
            'Ket’s binary operator B(q) = (I − Z_q)/2 maps each binary variable x_{i,t} directly to a quantum observable.',
        },
        {
          id: 'tsp',
          label: 'A · H_TSP',
          formula: 'H_TSP = Σ_i (Σ_t x_{i,t} − 1)² + Σ_t (Σ_i x_{i,t} − 1)²',
          desc: 'One-hot constraints: every location is visited exactly once and each time step holds exactly one location.',
          detail:
            'For any valid tour, H_TSP = 0. Any constraint violation adds +500 energy penalty.',
        },
      ],
      circuitTitle: 'Interactive QAOA Circuit',
      circuitHint: 'Click any gate block to inspect the matching Ket code snippet',
      codeHeader: 'notebook/haquantum_qaoa_rotas_sustentaveis_1.py',
    },
    scaling: {
      eyebrow: '05 · Critical Analysis',
      title: 'Classical × Quantum & NISQ Reality',
      subtitle:
        'The scientific value is not beating a classical computer on 4 cities — it is building the modeling infrastructure that scales when combinatorics explode.',
      chartTitle: 'Factorial Explosion: Routes (n−1)! vs. Qubits (n²)',
      chartSub: 'Logarithmic scale (log₁₀) of the classical search space',
      tableHeaders: {
        cities: 'Locations (n)',
        qubits: 'Qubits (n²)',
        routes: 'Routes (n−1)!',
        approach: 'Computational Regime',
      },
      nisqTitle: 'Real NISQ-Era Limitations',
      nisqItems: [
        {
          title: 'Gate Errors (0.1% – 1%)',
          desc: 'Accumulate with each QAOA layer, broadening the probability histogram on physical hardware.',
        },
        {
          title: 'Decoherence',
          desc: 'Caps maximum circuit depth p before quantum phase information degrades.',
        },
        {
          title: 'Limited Connectivity',
          desc: 'Not all qubit pairs are physically coupled on-chip, requiring extra SWAP routing overhead.',
        },
        {
          title: 'Readout Noise',
          desc: 'Measurement bit-flips can turn valid permutations into invalid bitstrings.',
        },
      ],
      futureTitle: 'Real-World Production Extensions',
      futureItems: [
        {
          title: 'Live Traffic',
          desc: 'Time-varying t_{ij} matrices re-optimized periodically throughout the day.',
        },
        {
          title: 'Delivery Time Windows',
          desc: 'Additional quadratic temporal penalties embedded directly into H_TSP.',
        },
        {
          title: 'Multi-Vehicle (VRP)',
          desc: 'Generalizing TSP to variables x_{v,i,t} per vehicle with load capacity constraints.',
        },
        {
          title: 'Dynamic Emissions',
          desc: 'Speed-, elevation-, and fleet-propulsion-dependent carbon models.',
        },
      ],
    },
    footer: {
      tagline: 'HaQuantum 2026 Finalist — The Quantum City (Instituto Foton).',
      builtFor: 'Open project · QUBO + QAOA modeling in Ket Quantum Programming.',
      linksTitle: 'Project Links',
    },
  },
};
