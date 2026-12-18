---
unit: ch15
order: 3
slug: chemical-shift
title: Chemical shift
summary: The proton shift ranges to know, and the three effects behind them - electronegativity, π electrons and hydrogen bonding.
status: draft
updated: 2026-12-08
---

## Shift ranges to know

```mol
alt: A chart of proton chemical shift ranges on a 12 to 0 ppm axis. From left to right: carboxylic acid O–H 10 to 12; aldehyde H 9 to 10; aromatic H 6.5 to 8.5; alkene H 4.5 to 6.5; H–C–O 3.3 to 4; H–C–Cl or H–C–Br 2.7 to 4; H–C–N 2.3 to 3; alkyne H 1.8 to 3; benzylic H 2.2 to 2.5; H–C–C=O 2 to 2.5; allylic H 1.6 to 2.2; alkyl C–H 0.9 to 1.7. O–H and N–H can appear anywhere from 1 to 5 and are broad.
caption: Further left = more deshielded.
line 0 0 12 0
line 0.0 0 0.0 -0.12
line 1.0 0 1.0 -0.12
line 2.0 0 2.0 -0.12
line 3.0 0 3.0 -0.12
line 4.0 0 4.0 -0.12
line 5.0 0 5.0 -0.12
line 6.0 0 6.0 -0.12
line 7.0 0 7.0 -0.12
line 8.0 0 8.0 -0.12
line 9.0 0 9.0 -0.12
line 10.0 0 10.0 -0.12
line 11.0 0 11.0 -0.12
line 12.0 0 12.0 -0.12
text 0.0 -0.45 "12" num
text 1.0 -0.45 "11" num
text 2.0 -0.45 "10" num
text 3.0 -0.45 "9" num
text 4.0 -0.45 "8" num
text 5.0 -0.45 "7" num
text 6.0 -0.45 "6" num
text 7.0 -0.45 "5" num
text 8.0 -0.45 "4" num
text 9.0 -0.45 "3" num
text 10.0 -0.45 "2" num
text 11.0 -0.45 "1" num
text 12.0 -0.45 "0" num
text 6.0 -0.95 "δ (ppm)" num
poly 0 6.98 2 6.98 2 7.32 0 7.32  outline
text 2.15 7.15 "carboxylic acid O–H" start
poly 2 6.43 3 6.43 3 6.77 2 6.77  outline
text 3.15 6.6 "aldehyde H (O=C–H)" start
poly 3.5 5.88 5.5 5.88 5.5 6.22 3.5 6.22  outline
text 5.65 6.05 "aromatic H" start
poly 5.5 5.33 7.5 5.33 7.5 5.67 5.5 5.67  outline
text 7.65 5.5 "alkene H (C=C–H)" start
poly 8.0 4.78 8.7 4.78 8.7 5.12 8.0 5.12  outline
text 8.85 4.95 "H–C–O" start
poly 8.0 4.23 9.3 4.23 9.3 4.57 8.0 4.57  outline
text 9.45 4.4 "H–C–Cl, H–C–Br" start
poly 9.0 3.68 9.7 3.68 9.7 4.02 9.0 4.02  outline
text 8.85 3.85 "H–C–N" end
poly 9.0 3.13 10.2 3.13 10.2 3.47 9.0 3.47  outline
text 8.85 3.3 "alkyne H (C≡C–H)" end
poly 9.5 2.58 9.8 2.58 9.8 2.92 9.5 2.92  outline
text 9.35 2.75 "benzylic (Ar–C–H)" end
poly 9.5 2.03 10.0 2.03 10.0 2.37 9.5 2.37  outline
text 9.35 2.2 "H–C–C=O" end
poly 9.8 1.48 10.4 1.48 10.4 1.82 9.8 1.82  outline
text 9.65 1.65 "allylic (C=C–C–H)" end
poly 10.3 0.93 11.1 0.93 11.1 1.27 10.3 1.27  outline
text 10.15 1.1 "alkyl C–H" end
poly 7 0.38 11 0.38 11 0.72 7 0.72  outline
text 6.85 0.55 "O–H, N–H: anywhere here, broad" end
```

| Type of H | Shift (ppm) |
|---|---|
| alkyl C–H (CH<sub>3</sub> < CH<sub>2</sub> < CH) | 0.9–1.7 |
| allylic, C=C–C**H** | 1.6–2.2 |
| next to C=O, O=C–C**H** | 2.0–2.5 |
| benzylic, Ar–C**H** | 2.2–2.5 |
| alkyne, C≡C–**H** | 1.8–3.0 |
| next to N, **H**–C–N | 2.3–3.0 |
| next to Cl or Br, **H**–C–X | 2.7–4.0 |
| next to O, **H**–C–O (alcohols, ethers, the O side of esters) | 3.3–4.0 |
| alkene, C=C–**H** | 4.5–6.5 |
| aromatic, Ar–**H** | 6.5–8.5 |
| aldehyde, O=C–**H** | 9–10 |
| carboxylic acid, CO<sub>2</sub>**H** | 10–12 (broad) |
| alcohol O–**H**, amine N–**H** | 1–5 (varies, broad) |

## Effect 1: electronegativity

- An **electronegative** atom pulls electron density away from nearby H → **deshielded** → **higher δ**.
- More electronegative = bigger shift:

| Compound | Shift of the CH<sub>3</sub> (ppm) |
|---|---|
| CH<sub>3</sub>F | 4.3 |
| CH<sub>3</sub>OH | 3.4 |
| CH<sub>3</sub>Cl | 3.1 |
| CH<sub>3</sub>Br | 2.7 |
| CH<sub>3</sub>I | 2.2 |
| CH<sub>4</sub> | 0.2 |

- The effect **adds up**: CH<sub>3</sub>Cl 3.1 → CH<sub>2</sub>Cl<sub>2</sub> 5.3 → CHCl<sub>3</sub> 7.3.
- It **fades fast with distance**: almost gone after 3 bonds.

```mol
alt: 1-Chloropropane with the shift of the H on each carbon: 3.5 on the carbon bonded to Cl, 1.8 on the middle carbon, 1.0 on the end methyl.
caption: The closer the H is to Cl, the higher its δ.
origin 0 0
at c1 0 0
from c2 c1 30
from c3 c2 330
from cl c3 30 "Cl"
origin 0 0
text 0 -0.5 "1.0" bold
text 0.866 1.0 "1.8" bold
text 1.732 -0.5 "3.5" bold
text 1.3 -1.25 "1-chloropropane (δ of the H on each carbon)" num
```

## Effect 2: π electrons

- Electrons in a **π system circulate** in the magnetic field and make their own small field. Depending on where the H sits, that field adds to B<sub>0</sub> or opposes it.
  - **Aromatic H**: the ring current **deshields** H on the edge of the ring → 6.5–8.5.
  - **Alkene H**: deshielded → 4.5–6.5.
  - **Aldehyde H**: deshielded by the C=O **and** by the electronegative O → 9–10, very far left.
  - **Alkyne H**: sits on the axis of the triple bond, where the induced field **shields** it → only ≈ 2, much lower than an alkene H.

```mol
alt: Four molecules, each with the highlighted H and its shift: benzene H 7.3; the aldehyde H of ethanal 9.8; the alkene H on carbon 2 of propene 5.8; the terminal alkyne H of propyne about 1.9.
caption: π electrons deshield aromatic, alkene and aldehyde H but shield an alkyne H.
origin 0 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b1 90 0.85 "H"
origin 0 0
mark bs0
text 0 -1.6 "benzene H" num
text 0 -2.05 "δ 7.3" bold
origin 3.0 -0.3
at d1 0 0
from d2 d1 30
from do d2 90 "O"
bond d2=do
from dh d2 330 "H"
mark dh
origin 0 0
text 3.9 -1.6 "aldehyde H" num
text 3.9 -2.05 "δ 9.8" bold
origin 6.4 -0.3
at e1 0 0
from e2 e1 30
from e3 e2 330
bond e2=e3
from eh e2 90 "H"
mark eh
origin 0 0
text 7.3 -1.6 "alkene H" num
text 7.3 -2.05 "δ 5.8" bold
origin 9.6 -0.3
at f1 0 0
from f2 f1 0
from f3 f2 0
bond f2#f3
from fh f3 0 "H"
mark fh
origin 0 0
text 11.1 -1.6 "alkyne H" num
text 11.1 -2.05 "δ ≈ 1.9" bold
```

## Effect 3: hydrogen bonding (O–H and N–H)

- The shift of an **O–H or N–H** depends on **concentration, solvent and temperature**, because it hydrogen-bonds. Expect it anywhere from ≈ 1 to 5 (carboxylic acids 10–12).
- These signals are often **broad**, and usually **not split** (the H hops between molecules quickly).
- **D<sub>2</sub>O test**: shake the sample with D<sub>2</sub>O. The OH or NH swaps to OD or ND and its **signal disappears**.

```quiz
- q: Which kind of H appears farthest downfield (highest δ)?
  choices:
    - text: an aromatic H, Ar–H
      why: Aromatic H are at about 6.5–8.5, well left but not the farthest here.
    - text: an alkene H, C=C–H
      why: Alkene H sit at about 4.5–6.5.
    - text: an H on a carbon next to O, H–C–O
      why: Those appear at about 3.3–4.0.
    - text: an aldehyde H, O=C–H
      ok: true
      why: Right. It is deshielded by the C=O’s π electrons and by the electronegative O, landing at about 9–10.
  steps:
    - "H–C–O ≈ 3.3–4.0; alkene ≈ 4.5–6.5; aromatic ≈ 6.5–8.5; **aldehyde ≈ 9–10**."
- q: An NMR sample is shaken with D_{2}O and one signal disappears. Which H gave it?
  choices:
    - text: a CH_{3} next to a C=O
      why: C–H bonds don’t swap with D_{2}O. That signal stays.
    - text: an O–H
      ok: true
      why: Right. The OH swaps its H for D (OD), and D doesn’t show up in a ^{1}H spectrum.
    - text: an aromatic H
      why: Ring C–H bonds don’t exchange with D_{2}O.
  steps:
    - "O–H and N–H hydrogens exchange quickly with D_{2}O."
    - "OH → OD, and the signal **disappears**: it was an **O–H** (or N–H)."
```
