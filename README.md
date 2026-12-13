![HaQuantum 2026: The Quantum City](assets/banner.jpeg)

# HaQuantum 2026: Urban Route Optimization with QAOA

<img src="assets/icons/earth.svg" width="16" height="16" align="absmiddle" alt="" /> **English** | <img src="assets/icons/br.svg" width="18" height="12" align="absmiddle" alt="" /> [Português](README.pt-BR.md)

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/Sabor-Pinguim/HaQuantum_QAOA/blob/main/notebook/haquantum_qaoa_rotas_sustentaveis_1.ipynb)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0ea5e9)](https://sabor-pinguim.github.io/HaQuantum_QAOA/)

Quantum route optimization solution built for **HaQuantum 2026** (Instituto Foton), under the theme *"The Quantum City"*.

The project combines a **QAOA (*Quantum Approximate Optimization Algorithm*)** implementation in [Ket Quantum Programming](https://quantumket.org) with an interactive web app to explore the trade-off between **delivery time** and **CO₂ emissions**.

- **Notebook:** [notebook/haquantum_qaoa_rotas_sustentaveis_1.ipynb](notebook/haquantum_qaoa_rotas_sustentaveis_1.ipynb) ([Python script](notebook/haquantum_qaoa_rotas_sustentaveis_1.py))
- **Interactive App:** [sabor-pinguim.github.io/HaQuantum_QAOA](https://sabor-pinguim.github.io/HaQuantum_QAOA/)

## The Problem

Given a **Logistics Hub (0)** and **3 delivery points (1, 2, 3)**, we solve a multi-objective Traveling Salesperson Problem (TSP) that balances **travel time (min)** and **CO₂ emissions (kg)**.

The **Hub ↔ Point 2** leg creates the core trade-off: it is the fastest segment (**10 min**), but also the most polluting (**30 kg CO₂**).

| Circular Route | Time (min) | CO₂ (kg) | Profile |
| :--- | :---: | :---: | :--- |
| `0 → 1 → 2 → 3 → 0` | 70 | **45** | Greenest |
| `0 → 3 → 2 → 1 → 0` | 70 | **45** | Greenest |
| `0 → 1 → 3 → 2 → 0` | **50** | 75 | Fastest |
| `0 → 2 → 3 → 1 → 0` | **50** | 75 | Fastest |
| `0 → 2 → 1 → 3 → 0` | 60 | 80 | Dominated |
| `0 → 3 → 1 → 2 → 0` | 60 | 80 | Dominated |

## Quantum Approach (QUBO & QAOA)

The problem is encoded with *one-hot* binary variables `x_{i,t} ∈ {0, 1}` (**16 qubits** for `N = 4` locations) and solved using a `p = 1` QAOA circuit in Ket, optimized with **COBYLA** (SciPy) and sampled with `2048` shots.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/math/h_total_en_dark.svg">
    <img src="assets/math/h_total_en_light.svg" alt="H_total = alpha H_carbon + beta H_time + H_TSP">
  </picture>
</p>

Adjusting the business weights `α` (CO₂) and `β` (time) dynamically shifts the optimal route:

| Scenario | Weights (α, β) | Optimal Route | Time | CO₂ | QUBO Cost |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Green** | `α = 3, β = 1` | `0 → 1 → 2 → 3 → 0` | 70 min | 45 kg | 205.0 |
| **Balanced** | `α = 1, β = 1` | `0 → 1 → 2 → 3 → 0` | 70 min | 45 kg | 115.0 |
| **Main (Notebook)** | `α = 1, β = 2` | `0 → 1 → 3 → 2 → 0` | 50 min | 75 kg | 175.0 |
| **Express** | `α = 1, β = 3` | `0 → 1 → 3 → 2 → 0` | 50 min | 75 kg | 225.0 |

<details>
<summary><strong>Full Hamiltonian formulation & scalability table</strong></summary>

<br>

**Carbon emissions:**

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/math/h_carbon_en_dark.svg">
    <img src="assets/math/h_carbon_en_light.svg" alt="H_carbon formula">
  </picture>
</p>

**Travel time:**

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/math/h_time_en_dark.svg">
    <img src="assets/math/h_time_en_light.svg" alt="H_time formula">
  </picture>
</p>

**TSP feasibility constraints (*one-hot*):**

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/math/h_tsp_dark.svg">
    <img src="assets/math/h_tsp_light.svg" alt="H_TSP formula">
  </picture>
</p>

**Copy LaTeX:**

```latex
H_{\text{total}} = \alpha H_{\text{carbon}} + \beta H_{\text{time}} + H_{\text{TSP}}
H_{\text{carbon}} = \sum_{t=0}^{n-1} \sum_{i \neq j} e_{ij} x_{i,t} x_{j,(t+1)\bmod n}
H_{\text{time}} = \sum_{t=0}^{n-1} \sum_{i \neq j} t_{ij} x_{i,t} x_{j,(t+1)\bmod n}
H_{\text{TSP}} = A \sum_{i=0}^{n-1} \left(\sum_{t=0}^{n-1} x_{i,t} - 1\right)^2 + A \sum_{t=0}^{n-1} \left(\sum_{i=0}^{n-1} x_{i,t} - 1\right)^2
```

**Scalability:**

| Locations (n) | Qubits (n²) | Possible Routes (n-1)! | Regime |
| :---: | :---: | :---: | :--- |
| 4 | 16 | 6 | Trivial classical / QAOA demo |
| 10 | 100 | 362,880 | QAOA starts becoming competitive |
| 20 | 400 | ≈ 1.2 × 10¹⁷ | Heuristics / QAOA & VQE |
| 50 | 2,500 | ≈ 6.0 × 10⁶² | Classically intractable |

</details>

## Running Locally

### Quantum Notebook (Python + Ket)

You can run directly in [Google Colab](https://colab.research.google.com/github/Sabor-Pinguim/HaQuantum_QAOA/blob/main/notebook/haquantum_qaoa_rotas_sustentaveis_1.ipynb) or locally:

```bash
pip install ket-lang numpy matplotlib scipy jupyter
jupyter notebook notebook/haquantum_qaoa_rotas_sustentaveis_1.ipynb
```

### Web App (React + Vite)

Requires Node.js 18+:

```bash
npm install
npm run dev
```

<details>
<summary><strong>Repository structure & tech stack</strong></summary>

```text
HaQuantum_QAOA/
├── .github/workflows/deploy.yml                   # GitHub Pages deployment
├── assets/banner.jpeg                             # Pixel-art README banner
├── notebook/
│   ├── haquantum_qaoa_rotas_sustentaveis_1.ipynb  # Full notebook with outputs
│   └── haquantum_qaoa_rotas_sustentaveis_1.py     # Exported Python script
└── src/
    ├── components/                                # Interactive React sections
    ├── data/                                      # Matrices, routes, Ket snippets
    ├── i18n/                                      # Bilingual support (PT / EN)
    └── styles/                                    # Theme CSS
```

- **Quantum & Data:** Ket Quantum Programming, Python, NumPy, SciPy (COBYLA), Matplotlib, Jupyter
- **Frontend:** React 19, TypeScript, Vite, Lucide Icons, GitHub Pages

</details>
