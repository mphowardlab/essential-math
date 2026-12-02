---
numbering:
    heading_2: false
---
# Systems of first-order ordinary differential equations

## Motivation
Chemical engineering processes rarely involve a single variable acting independently. Reactors may contain multiple reacting species, and many industrial processes consist of several interconnected units. To describe how these systems change with time, engineers often use systems of first-order ordinary differential equations. In this module, we will learn how to formulate and solve these systems to model real engineering processes.

To visualize a system of first order ODEs, we can observe a reaction network. Consider the following reaction:

\begin{equation}
{\rm A} \xrightarrow{k_1} {\rm B} \xrightarrow{k_2} {\rm C}
\end{equation}

This network produces the following system of first order ODE.

\begin{align}
\dd{}{c_{\rm A}}{t} &= -k_1 c_{\rm A} \\
\dd{}{c_{\rm B}}{t} &= k_1 c_{\rm A} - k_2  c_{\rm B} \\
\dd{}{c_{\rm C}}{t} &= k_2  c_{\rm B}
\end{align}

````{trythis}
The graph below is a visual representation of the reaction
network. It shows the concentration values over time.

```{anywidget} ./_widgets/reaction-network.mjs
:css: /_styles/widget.css
```
1. Predict what will happen if $k_1$>>$k_2$? What if $k_2$>>$k_1$?
2. Predict the concentrations of A, B, and C as $t\rightarrow\infty$. Does the graph support your prediction?

---

````

## Learning goals
1. Define a system of first-order ordinary differential equations and explain its significance in chemical engineering.

2. Select between analytical and numerical methods for solving systems of first-order ordinary differential equations.

3. Solve unsteady mass and mole balances such as those involving tanks and reactors and unsteady energy balances such as those found in heat-transfer applications.

## Prerequisite knowledge

You should make sure you are comfortable with the following:

- Integration techniques, including
  [substitution](../calculus/integration-substitution.md),
  [integration by parts](../calculus/integration-by-parts.md), and
  [partial fraction decomposition](../calculus/integration-partial-fractions.md).
- Evaluating [limits](../calculus/limits.md).
- Using [matrices and vectors](../linear-algebra/matrices.md)
- Solving [systems of linear equations](../linear-algebra/linear-systems.md) and
  [eigenvalue problems](../linear-algebra/eigenvalue-problem.md).
