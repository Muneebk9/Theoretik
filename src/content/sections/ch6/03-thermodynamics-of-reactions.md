---
unit: ch6
order: 3
slug: thermodynamics-of-reactions
title: Thermodynamics, catalysts and the Hammond postulate
summary: Enthalpy, entropy and Gibbs free energy, what a catalyst does, and what a transition state looks like.
status: draft
updated: 2026-12-08
---

## Enthalpy (ΔH°)

[[Enthalpy]] change = heat taken in or given off.

- **ΔH° &lt; 0 → [[exothermic]]:** heat is released; the products are lower in energy.
- **ΔH° &gt; 0 → [[endothermic]]:** heat is absorbed; the products are higher.

<div class="formula">ΔH° = Σ BDE (bonds broken) − Σ BDE (bonds formed)</div>

```mol
alt: Two enthalpy diagrams. Left, exothermic: the products end lower than the starting material, and delta H is negative. Right, endothermic: the products end higher, and delta H is positive.
caption: ΔH° is the gap between the starting material (SM) and the products (P).
arrow 0.00 0.00 0.00 3.00
arrow 0.00 0.00 4.20 0.00
text 0.05 3.30 "enthalpy (H)" cap start
text 2.10 -0.40 "reaction coordinate" cap
at q3_0 0.300 1.330
at q3_1 0.392 1.330
at q3_2 0.485 1.330
at q3_3 0.578 1.330
at q3_4 0.670 1.330
at q3_5 0.762 1.330
at q3_6 0.855 1.330
at q3_7 0.948 1.350
at q3_8 1.040 1.410
at q3_9 1.133 1.506
at q3_10 1.225 1.630
at q3_11 1.318 1.775
at q3_12 1.410 1.930
at q3_13 1.503 2.085
at q3_14 1.595 2.230
at q3_15 1.688 2.354
at q3_16 1.780 2.450
at q3_17 1.873 2.510
at q3_18 1.965 2.530
at q3_19 2.058 2.504
at q3_20 2.150 2.429
at q3_21 2.243 2.307
at q3_22 2.335 2.146
at q3_23 2.428 1.953
at q3_24 2.520 1.737
at q3_25 2.612 1.510
at q3_26 2.705 1.283
at q3_27 2.798 1.067
at q3_28 2.890 0.874
at q3_29 2.983 0.713
at q3_30 3.075 0.591
at q3_31 3.168 0.516
at q3_32 3.260 0.490
at q3_33 3.366 0.490
at q3_34 3.471 0.490
at q3_35 3.577 0.490
at q3_36 3.683 0.490
at q3_37 3.789 0.490
at q3_38 3.894 0.490
at q3_39 4.000 0.490
bond q3_0~q3_1
bond q3_1~q3_2
bond q3_2~q3_3
bond q3_3~q3_4
bond q3_4~q3_5
bond q3_5~q3_6
bond q3_6~q3_7
bond q3_7~q3_8
bond q3_8~q3_9
bond q3_9~q3_10
bond q3_10~q3_11
bond q3_11~q3_12
bond q3_12~q3_13
bond q3_13~q3_14
bond q3_14~q3_15
bond q3_15~q3_16
bond q3_16~q3_17
bond q3_17~q3_18
bond q3_18~q3_19
bond q3_19~q3_20
bond q3_20~q3_21
bond q3_21~q3_22
bond q3_22~q3_23
bond q3_23~q3_24
bond q3_24~q3_25
bond q3_25~q3_26
bond q3_26~q3_27
bond q3_27~q3_28
bond q3_28~q3_29
bond q3_29~q3_30
bond q3_30~q3_31
bond q3_31~q3_32
bond q3_32~q3_33
bond q3_33~q3_34
bond q3_34~q3_35
bond q3_35~q3_36
bond q3_36~q3_37
bond q3_37~q3_38
bond q3_38~q3_39
arrow 4.000 1.330 4.000 0.490 both
line 0.300 1.330 4.000 1.330 dash
text 0.559 1.618 "SM" num
text 3.556 0.778 "P" num
text 4.222 0.898 "ΔH° −" num start
text 2.1 -0.95 "exothermic" cap
arrow 6.20 0.00 6.20 3.00
arrow 6.20 0.00 10.40 0.00
text 6.25 3.30 "enthalpy (H)" cap start
text 8.30 -0.40 "reaction coordinate" cap
at q4_0 6.500 0.490
at q4_1 6.593 0.490
at q4_2 6.685 0.490
at q4_3 6.777 0.490
at q4_4 6.870 0.490
at q4_5 6.963 0.490
at q4_6 7.055 0.490
at q4_7 7.147 0.516
at q4_8 7.240 0.591
at q4_9 7.332 0.713
at q4_10 7.425 0.874
at q4_11 7.518 1.067
at q4_12 7.610 1.283
at q4_13 7.702 1.510
at q4_14 7.795 1.737
at q4_15 7.888 1.953
at q4_16 7.980 2.146
at q4_17 8.072 2.307
at q4_18 8.165 2.429
at q4_19 8.258 2.504
at q4_20 8.350 2.530
at q4_21 8.443 2.516
at q4_22 8.535 2.474
at q4_23 8.627 2.407
at q4_24 8.720 2.320
at q4_25 8.812 2.219
at q4_26 8.905 2.110
at q4_27 8.998 2.001
at q4_28 9.090 1.900
at q4_29 9.183 1.813
at q4_30 9.275 1.746
at q4_31 9.367 1.704
at q4_32 9.460 1.690
at q4_33 9.566 1.690
at q4_34 9.671 1.690
at q4_35 9.777 1.690
at q4_36 9.883 1.690
at q4_37 9.989 1.690
at q4_38 10.094 1.690
at q4_39 10.200 1.690
bond q4_0~q4_1
bond q4_1~q4_2
bond q4_2~q4_3
bond q4_3~q4_4
bond q4_4~q4_5
bond q4_5~q4_6
bond q4_6~q4_7
bond q4_7~q4_8
bond q4_8~q4_9
bond q4_9~q4_10
bond q4_10~q4_11
bond q4_11~q4_12
bond q4_12~q4_13
bond q4_13~q4_14
bond q4_14~q4_15
bond q4_15~q4_16
bond q4_16~q4_17
bond q4_17~q4_18
bond q4_18~q4_19
bond q4_19~q4_20
bond q4_20~q4_21
bond q4_21~q4_22
bond q4_22~q4_23
bond q4_23~q4_24
bond q4_24~q4_25
bond q4_25~q4_26
bond q4_26~q4_27
bond q4_27~q4_28
bond q4_28~q4_29
bond q4_29~q4_30
bond q4_30~q4_31
bond q4_31~q4_32
bond q4_32~q4_33
bond q4_33~q4_34
bond q4_34~q4_35
bond q4_35~q4_36
bond q4_36~q4_37
bond q4_37~q4_38
bond q4_38~q4_39
arrow 10.200 0.490 10.200 1.690 both
line 6.500 0.490 10.200 0.490 dash
text 6.759 0.778 "SM" num
text 9.756 1.978 "P" num
text 10.422 1.090 "ΔH° +" num start
text 8.3 -0.95 "endothermic" cap
```

## Entropy (ΔS°)

[[Entropy]] is disorder, or how spread out the molecules are.

- **ΔS° &gt; 0:** more disorder.
- **ΔS° &lt; 0:** less disorder.

Quick ways to tell:

| Change | ΔS° |
|---|---|
| 1 molecule → 2 molecules | &gt; 0 |
| 2 molecules → 1 molecule | &lt; 0 |
| ring opens (cyclic → acyclic) | &gt; 0 |
| ring closes (acyclic → cyclic) | &lt; 0 |

## Gibbs free energy (ΔG°)

[[Gibbs free energy]] combines both and decides whether a reaction is favored:

<div class="formula">ΔG° = ΔH° − TΔS°</div>

- **ΔG° &lt; 0 → [[exergonic]]:** favored (spontaneous).
- **ΔG° &gt; 0 → [[endergonic]]:** not favored.
- The −TΔS° term grows with temperature, so entropy matters more when the reaction is heated.

```mol
alt: Two free energy diagrams. Left, exergonic: products lower than the starting material, delta G negative. Right, endergonic: products higher, delta G positive.
caption: Same shapes as the enthalpy diagrams, with G on the vertical axis.
arrow 0.00 0.00 0.00 3.00
arrow 0.00 0.00 4.20 0.00
text 0.05 3.30 "free energy (G)" cap start
text 2.10 -0.40 "reaction coordinate" cap
at q5_0 0.300 1.330
at q5_1 0.392 1.330
at q5_2 0.485 1.330
at q5_3 0.578 1.330
at q5_4 0.670 1.330
at q5_5 0.762 1.330
at q5_6 0.855 1.330
at q5_7 0.948 1.350
at q5_8 1.040 1.410
at q5_9 1.133 1.506
at q5_10 1.225 1.630
at q5_11 1.318 1.775
at q5_12 1.410 1.930
at q5_13 1.503 2.085
at q5_14 1.595 2.230
at q5_15 1.688 2.354
at q5_16 1.780 2.450
at q5_17 1.873 2.510
at q5_18 1.965 2.530
at q5_19 2.058 2.504
at q5_20 2.150 2.429
at q5_21 2.243 2.307
at q5_22 2.335 2.146
at q5_23 2.428 1.953
at q5_24 2.520 1.737
at q5_25 2.612 1.510
at q5_26 2.705 1.283
at q5_27 2.798 1.067
at q5_28 2.890 0.874
at q5_29 2.983 0.713
at q5_30 3.075 0.591
at q5_31 3.168 0.516
at q5_32 3.260 0.490
at q5_33 3.366 0.490
at q5_34 3.471 0.490
at q5_35 3.577 0.490
at q5_36 3.683 0.490
at q5_37 3.789 0.490
at q5_38 3.894 0.490
at q5_39 4.000 0.490
bond q5_0~q5_1
bond q5_1~q5_2
bond q5_2~q5_3
bond q5_3~q5_4
bond q5_4~q5_5
bond q5_5~q5_6
bond q5_6~q5_7
bond q5_7~q5_8
bond q5_8~q5_9
bond q5_9~q5_10
bond q5_10~q5_11
bond q5_11~q5_12
bond q5_12~q5_13
bond q5_13~q5_14
bond q5_14~q5_15
bond q5_15~q5_16
bond q5_16~q5_17
bond q5_17~q5_18
bond q5_18~q5_19
bond q5_19~q5_20
bond q5_20~q5_21
bond q5_21~q5_22
bond q5_22~q5_23
bond q5_23~q5_24
bond q5_24~q5_25
bond q5_25~q5_26
bond q5_26~q5_27
bond q5_27~q5_28
bond q5_28~q5_29
bond q5_29~q5_30
bond q5_30~q5_31
bond q5_31~q5_32
bond q5_32~q5_33
bond q5_33~q5_34
bond q5_34~q5_35
bond q5_35~q5_36
bond q5_36~q5_37
bond q5_37~q5_38
bond q5_38~q5_39
arrow 4.000 1.330 4.000 0.490 both
line 0.300 1.330 4.000 1.330 dash
text 0.559 1.618 "SM" num
text 3.556 0.778 "P" num
text 4.222 0.898 "ΔG° −" num start
text 2.1 -0.95 "exergonic: favored" cap
arrow 6.20 0.00 6.20 3.00
arrow 6.20 0.00 10.40 0.00
text 6.25 3.30 "free energy (G)" cap start
text 8.30 -0.40 "reaction coordinate" cap
at q6_0 6.500 0.490
at q6_1 6.593 0.490
at q6_2 6.685 0.490
at q6_3 6.777 0.490
at q6_4 6.870 0.490
at q6_5 6.963 0.490
at q6_6 7.055 0.490
at q6_7 7.147 0.516
at q6_8 7.240 0.591
at q6_9 7.332 0.713
at q6_10 7.425 0.874
at q6_11 7.518 1.067
at q6_12 7.610 1.283
at q6_13 7.702 1.510
at q6_14 7.795 1.737
at q6_15 7.888 1.953
at q6_16 7.980 2.146
at q6_17 8.072 2.307
at q6_18 8.165 2.429
at q6_19 8.258 2.504
at q6_20 8.350 2.530
at q6_21 8.443 2.516
at q6_22 8.535 2.474
at q6_23 8.627 2.407
at q6_24 8.720 2.320
at q6_25 8.812 2.219
at q6_26 8.905 2.110
at q6_27 8.998 2.001
at q6_28 9.090 1.900
at q6_29 9.183 1.813
at q6_30 9.275 1.746
at q6_31 9.367 1.704
at q6_32 9.460 1.690
at q6_33 9.566 1.690
at q6_34 9.671 1.690
at q6_35 9.777 1.690
at q6_36 9.883 1.690
at q6_37 9.989 1.690
at q6_38 10.094 1.690
at q6_39 10.200 1.690
bond q6_0~q6_1
bond q6_1~q6_2
bond q6_2~q6_3
bond q6_3~q6_4
bond q6_4~q6_5
bond q6_5~q6_6
bond q6_6~q6_7
bond q6_7~q6_8
bond q6_8~q6_9
bond q6_9~q6_10
bond q6_10~q6_11
bond q6_11~q6_12
bond q6_12~q6_13
bond q6_13~q6_14
bond q6_14~q6_15
bond q6_15~q6_16
bond q6_16~q6_17
bond q6_17~q6_18
bond q6_18~q6_19
bond q6_19~q6_20
bond q6_20~q6_21
bond q6_21~q6_22
bond q6_22~q6_23
bond q6_23~q6_24
bond q6_24~q6_25
bond q6_25~q6_26
bond q6_26~q6_27
bond q6_27~q6_28
bond q6_28~q6_29
bond q6_29~q6_30
bond q6_30~q6_31
bond q6_31~q6_32
bond q6_32~q6_33
bond q6_33~q6_34
bond q6_34~q6_35
bond q6_35~q6_36
bond q6_36~q6_37
bond q6_37~q6_38
bond q6_38~q6_39
arrow 10.200 0.490 10.200 1.690 both
line 6.500 0.490 10.200 0.490 dash
text 6.759 0.778 "SM" num
text 9.756 1.978 "P" num
text 10.422 1.090 "ΔG° +" num start
text 8.3 -0.95 "endergonic: not favored" cap
```

**Favored is not the same as fast.** ΔG° tells you where the reaction ends up. How fast it gets there depends on the activation energy (E<sub>a</sub>).

## Catalysts

A **[[catalyst]]**:

- speeds up a reaction by giving it a path with a **lower E<sub>a</sub>**;
- comes out **unchanged** at the end;
- does **not** appear in the products, and doesn't change ΔG°.

## Hammond postulate

**[[Hammond postulate]]:** a transition state looks most like the species (reactants or products) that is **closest to it in energy**.

- **Exothermic step:** the TS is closer in energy to the reactants, so it is "early" and looks like the reactants.
- **Endothermic step:** the TS is closer to the products, so it is "late" and looks like the products.

**Why it matters:** making a carbocation is uphill, so its TS looks like the carbocation. Anything that stabilizes the carbocation also lowers that TS. That is why more stable carbocations form faster.

```quiz
- q: Two molecules join to make one ring (acyclic → cyclic). What is the sign of ΔS°?
  choices:
    - text: Positive
      why: Fewer molecules and a closed ring both mean **less** disorder, so ΔS° goes down.
    - text: Negative
      ok: true
      why: Right. 2 molecules → 1 and a ring closing both lower the disorder.
    - text: Zero
      why: The number of molecules changes (2 → 1), so the disorder changes too.
  steps:
    - "2 molecules → 1 molecule: ΔS° < 0."
    - "Ring closing: ΔS° < 0."
    - "Both point the same way → **ΔS° is negative**."
- q: A step is strongly **endothermic**. By the Hammond postulate, what does its transition state look like?
  choices:
    - text: The reactants
      why: That’s an exothermic step, where the TS is close in energy to the reactants.
    - text: The products
      ok: true
      why: Right. Uphill steps have a late TS that sits close in energy to the products, so it looks like them.
    - text: Halfway between them, always
      why: The TS shifts toward whichever side is closer in energy. It’s only halfway when ΔH° is about zero.
  steps:
    - "Hammond: the TS looks like the species closest to it in energy."
    - "Endothermic → products are high, near the top of the hump."
    - "So the TS is **late** and looks like the products (e.g., carbocation formation: the TS looks like the carbocation)."
```
