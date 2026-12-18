---
unit: ch19
order: 1
slug: naming-and-spectra
title: Naming and spectra
summary: Why aldehydes react faster than ketones, how to name both, and where they show up in IR and NMR.
status: draft
updated: 2026-12-08
---

## The carbonyl group

- Both have a C=O, the **[[carbonyl group]]**. The carbonyl carbon is **sp<sup>2</sup>** and **δ+**.
- **[[Aldehyde]]**: R–CHO, the C=O carbon has at least one H. Always at the **end** of a chain.
- **[[Ketone]]**: R–CO–R, the C=O carbon has two carbon groups. Always **inside** a chain.
- **Aldehydes are more reactive than ketones** because of **sterics**: the two R groups of a ketone crowd the sp<sup>2</sup> carbon more than one R and one H.

## Naming

**Name = prefix + parent chain + suffix.** Suffix: aldehyde **-al**, ketone **-one**.

1. Find the **longest chain that contains** the C=O.
2. Number to give the C=O the **lowest number**. An aldehyde carbon is **always C1** (no number needed in the name).
   - Aldehyde (CHO) attached to a ring: use the suffix **-carbaldehyde**.
3. Name the substituents and list them **alphabetically**.
   - C=O outranks **alcohols, alkenes and alkynes**. An OH becomes the prefix **hydroxy-**.

```mol
alt: Four structures with names. 3-methylbutanal: a four-carbon aldehyde with a methyl on carbon 3, numbered from the aldehyde carbon. 4-hydroxybutan-2-one: a four-carbon ketone with the C=O at carbon 2 and an OH at carbon 4. Cyclohexanecarbaldehyde: a CHO group on a cyclohexane ring. (E)-pent-3-en-2-one: a five-carbon ketone at carbon 2 with a trans double bond between carbons 3 and 4.
caption: Number from the end that gives the C=O the lowest number. The aldehyde carbon is C1.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a4 330 "O"
bond a4=ao
from am a2 90
text 2.6 -0.45 "1" num
text 1.73 -0.45 "2" num
text 0.87 0.05 "3" num
text 0 -0.45 "4" num
origin 0 0
text 1.5 -1.3 "3-methylbutanal" cap
origin 5.6 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b2 90 "O"
bond b2=bo
from bh b4 330 "OH"
color bh
text 0 -0.45 "1" num
text 0.87 0.0 "2" num
text 1.73 -0.45 "3" num
text 2.6 0.05 "4" num
origin 0 0
text 7.3 -1.3 "4-hydroxybutan-2-one" cap
origin 1.0 -4.2
ring c 0 0 6 90
from cs0 c2 30 0.85
origin 0 0
origin 1.0 -4.2
from co cs0 90 "O"
bond cs0=co
from ch cs0 330 "H"
origin 0 0
text 1.4 -5.8 "cyclohexanecarbaldehyde" cap
origin 5.6 -4.0
at d1 0 0
from d2 d1 30
from d3 d2 330
from d4 d3 30
from d5 d4 330
from do d2 90 "O"
bond d2=do
bond d3=d4
origin 0 0
text 7.3 -5.3 "(E)-pent-3-en-2-one" cap
```

## Spectroscopy

| Method | Signal | Where |
|---|---|---|
| IR | C=O stretch (all carbonyls) | **≈ 1700 cm<sup>−1</sup>**, strong |
| IR | aldehyde C–H | one or two peaks at **2700–2830 cm<sup>−1</sup>** |
| <sup>1</sup>H NMR | aldehyde H | **9–10 ppm** (very deshielded) |
| <sup>1</sup>H NMR | α-H (on the carbon next to C=O) | **2–2.5 ppm** (plain alkane H ≈ 1.2 ppm) |
| <sup>13</sup>C NMR | C=O carbon | **190–215 ppm** |

- IR shifts: **cyclic ketones**, the **smaller the ring, the higher** the wavenumber. **Conjugation** with a C=C **lowers** the C=O peak by **≈ 30 cm<sup>−1</sup>**.
- The **α-H** are acidic: **pK<sub>a</sub> 18–20**.

```mol
alt: Butanal drawn with its hydrogens shown. The aldehyde hydrogen is labeled 9 to 10 ppm, the two hydrogens on the carbon next to the carbonyl are labeled 2 to 2.5 ppm, and the carbonyl carbon is circled and labeled 190 to 215 ppm. A list on the right repeats the IR and NMR values.
caption: Where butanal shows up in each spectrum.
origin 0 0
at p1 0 0
from ph p1 210 "H"
from po p1 90 "O"
bond p1=po
from p2 p1 330
from h1 p2 240 0.75 "H"
from h2 p2 300 0.75 "H"
from p3 p2 30
from p4 p3 330
mark p1
color ph h1 h2
origin 0 0
text -1.1 -1.2 "9–10 ppm" num
text 0.87 -2.0 "α-H: 2–2.5 ppm" num
text -1.5 0.9 "190–215 ppm" num
text 4.2 0.9 "IR: C=O ≈ 1700 cm⁻¹ (strong)" start
text 4.2 0.3 "IR: aldehyde C–H 2700–2830 cm⁻¹" start
text 4.2 -0.3 "¹H: aldehyde H 9–10 ppm" start
text 4.2 -0.9 "¹H: α-H 2–2.5 ppm" start
text 4.2 -1.5 "¹³C: C=O carbon 190–215 ppm" start
```

```quiz
- q: Why are aldehydes more reactive than ketones toward nucleophiles?
  choices:
    - text: Their C=O carbon is less crowded, with one R group and an H instead of two R groups.
      ok: true
      why: Right. It comes down to sterics. The nucleophile reaches the aldehyde’s C=O carbon more easily.
    - text: Their C=O carbon is sp^{3}.
      why: In both aldehydes and ketones the C=O carbon is sp^{2}.
    - text: Their α-H’s are more acidic.
      why: α-H acidity matters when the carbonyl acts as a nucleophile (Ch 21), not when a nucleophile adds to the C=O.
  steps:
    - "Nucleophiles attack the δ+, sp^{2} C=O carbon."
    - "Ketone: two R groups crowd it. Aldehyde: one R + one small H."
    - "So aldehydes react faster: **sterics**."
- q: Name CH_{3}COCH_{2}CH(OH)CH_{3}.
  choices:
    - text: 2-hydroxypentan-4-one
      why: The C=O must get the lowest number, so number from the CH_{3}CO end.
    - text: 4-oxopentan-2-ol
      why: The C=O outranks the OH, so it takes the suffix (-one) and OH becomes the prefix hydroxy-.
    - text: 4-hydroxypentan-2-one
      ok: true
      why: Right. Ketone suffix -one on C2 (lowest number), and the OH is a hydroxy prefix on C4.
  steps:
    - "Five carbons with a ketone → pentan-…-one. C=O outranks OH."
    - "Number so the C=O is lowest: C=O at C2, OH at C4."
    - "Name: **4-hydroxypentan-2-one**."
```
