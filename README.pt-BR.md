![HaQuantum 2026: A Cidade Quântica](assets/banner.jpeg)

# HaQuantum 2026: Otimização de Rotas Urbanas com QAOA

<img src="assets/icons/earth.svg" width="16" height="16" align="absmiddle" alt="" /> [English](README.md) | <img src="assets/icons/br.svg" width="18" height="12" align="absmiddle" alt="" /> **Português**

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/Sabor-Pinguim/HaQuantum_QAOA/blob/main/notebook/haquantum_qaoa_rotas_sustentaveis_1.ipynb)
[![Demo Online](https://img.shields.io/badge/Demo%20Online-GitHub%20Pages-0ea5e9)](https://sabor-pinguim.github.io/HaQuantum_QAOA/)

Solução de otimização quântica de rotas desenvolvida para o **HaQuantum 2026** (Instituto Foton), com o tema *"A Cidade Quântica"*.

O projeto combina uma implementação de **QAOA (*Quantum Approximate Optimization Algorithm*)** em [Ket Quantum Programming](https://quantumket.org) com uma aplicação web interativa para explorar o trade-off entre **tempo de entrega** e **emissões de CO₂**.

- **Notebook:** [notebook/haquantum_qaoa_rotas_sustentaveis_1.ipynb](notebook/haquantum_qaoa_rotas_sustentaveis_1.ipynb) ([Script Python](notebook/haquantum_qaoa_rotas_sustentaveis_1.py))
- **Aplicação Interativa:** [sabor-pinguim.github.io/HaQuantum_QAOA](https://sabor-pinguim.github.io/HaQuantum_QAOA/)

## O Problema

Dado um **Hub Logístico (0)** e **3 pontos de entrega (1, 2, 3)**, resolvemos um Problema do Caixeiro Viajante (TSP) multi-objetivo que equilibra **tempo de viagem (min)** e **emissões de CO₂ (kg)**.

O trecho **Hub ↔ Ponto 2** cria o dilema central: é o mais rápido (**10 min**), porém o mais poluente (**30 kg CO₂**).

| Rota Circular | Tempo (min) | CO₂ (kg) | Perfil |
| :--- | :---: | :---: | :--- |
| `0 → 1 → 2 → 3 → 0` | 70 | **45** | Mais verde |
| `0 → 3 → 2 → 1 → 0` | 70 | **45** | Mais verde |
| `0 → 1 → 3 → 2 → 0` | **50** | 75 | Mais rápida |
| `0 → 2 → 3 → 1 → 0` | **50** | 75 | Mais rápida |
| `0 → 2 → 1 → 3 → 0` | 60 | 80 | Dominada |
| `0 → 3 → 1 → 2 → 0` | 60 | 80 | Dominada |

## Abordagem Quântica (QUBO & QAOA)

O problema é codificado com variáveis binárias *one-hot* $x_{i,t} \in \{0, 1\}$ (**16 qubits** para $N = 4$ localidades) e resolvido com um circuito QAOA ($p = 1$) em Ket, otimizado via **COBYLA** (SciPy) e amostrado com `2048` *shots*.

$$H_{\text{total}} = \alpha \, H_{\text{carbono}} + \beta \, H_{\text{tempo}} + H_{\text{TSP}}$$

Ajustar os pesos de negócio $\alpha$ (CO₂) e $\beta$ (tempo) altera dinamicamente a rota escolhida:

| Cenário | Pesos ($\alpha, \beta$) | Rota Ótima | Tempo | CO₂ | Custo QUBO |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Sustentável** | $\alpha = 3,\; \beta = 1$ | `0 → 1 → 2 → 3 → 0` | 70 min | 45 kg | 205.0 |
| **Equilibrado** | $\alpha = 1,\; \beta = 1$ | `0 → 1 → 2 → 3 → 0` | 70 min | 45 kg | 115.0 |
| **Principal (Notebook)** | $\alpha = 1,\; \beta = 2$ | `0 → 1 → 3 → 2 → 0` | 50 min | 75 kg | 175.0 |
| **Expresso** | $\alpha = 1,\; \beta = 3$ | `0 → 1 → 3 → 2 → 0` | 50 min | 75 kg | 225.0 |

<details>
<summary><strong>Formulação completa do Hamiltoniano e escalabilidade</strong></summary>

<br>

**Emissão de carbono:**

$$H_{\text{carbono}} = \sum_{t=0}^{n-1} \sum_{i \neq j} e_{ij} \, x_{i,t} \, x_{j,(t+1)\bmod n}$$

**Tempo de viagem:**

$$H_{\text{tempo}} = \sum_{t=0}^{n-1} \sum_{i \neq j} t_{ij} \, x_{i,t} \, x_{j,(t+1)\bmod n}$$

**Restrições de viabilidade do TSP (*one-hot*):**

$$H_{\text{TSP}} = A \sum_{i=0}^{n-1} \left(\sum_{t=0}^{n-1} x_{i,t} - 1\right)^2 + A \sum_{t=0}^{n-1} \left(\sum_{i=0}^{n-1} x_{i,t} - 1\right)^2$$

**Escalabilidade:**

| Localidades ($n$) | Qubits ($n^2$) | Rotas possíveis $(n-1)!$ | Regime |
| :---: | :---: | :---: | :--- |
| 4 | 16 | 6 | Clássico trivial / QAOA demonstrativo |
| 10 | 100 | 362.880 | QAOA começa a ser competitivo |
| 20 | 400 | $\approx 1{,}2 \times 10^{17}$ | Heurísticas / QAOA & VQE |
| 50 | 2.500 | $\approx 6{,}0 \times 10^{62}$ | Intratável classicamente |

</details>

## Como Executar

### Notebook Quântico (Python + Ket)

Você pode executar direto no [Google Colab](https://colab.research.google.com/github/Sabor-Pinguim/HaQuantum_QAOA/blob/main/notebook/haquantum_qaoa_rotas_sustentaveis_1.ipynb) ou localmente:

```bash
pip install ket-lang numpy matplotlib scipy jupyter
jupyter notebook notebook/haquantum_qaoa_rotas_sustentaveis_1.ipynb
```

### Aplicação Web (React + Vite)

Requer Node.js 18+:

```bash
npm install
npm run dev
```

<details>
<summary><strong>Estrutura do repositório e tecnologias</strong></summary>

```text
HaQuantum_QAOA/
├── .github/workflows/deploy.yml                   # Deploy no GitHub Pages
├── assets/banner.jpeg                             # Banner em pixel art do README
├── notebook/
│   ├── haquantum_qaoa_rotas_sustentaveis_1.ipynb  # Notebook completo com saídas
│   └── haquantum_qaoa_rotas_sustentaveis_1.py     # Script Python exportado
└── src/
    ├── components/                                # Seções interativas em React
    ├── data/                                      # Matrizes, rotas e trechos Ket
    ├── i18n/                                      # Suporte bilíngue (PT / EN)
    └── styles/                                    # CSS do tema
```

- **Quântica & Dados:** Ket Quantum Programming, Python, NumPy, SciPy (COBYLA), Matplotlib, Jupyter
- **Frontend:** React 19, TypeScript, Vite, Lucide Icons, GitHub Pages

</details>
