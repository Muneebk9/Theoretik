---
unit: ch8
order: 6
slug: oxidizing-alkenes
title: Diols, epoxides and ozonolysis
summary: Syn and anti dihydroxylation, epoxidation with peroxyacids, epoxide opening, and cutting a C=C in two with ozone.
status: draft
updated: 2026-12-08
---

## Syn dihydroxylation

Reagents: 1. OsO<sub>4</sub> &nbsp;2. NaHSO<sub>3</sub>, H<sub>2</sub>O &nbsp;**or** KMnO<sub>4</sub>, NaOH, H<sub>2</sub>O.

- **Syn addition:** both OH's add to the **same face**, in one **concerted** step.
- OsO<sub>4</sub> is toxic and expensive, so it is often used in a **catalytic** amount with **NMO** (*N*-methylmorpholine *N*-oxide), which re-oxidizes the osmium.

**Watch it step by step.** OsO<sub>4</sub> adds both O’s to one face, then the workup frees the cis diol:

```widget
mechanism oso4-dihydroxylation
```

## Epoxidation

Reagent: a **peroxyacid** (RCO<sub>3</sub>H). Common ones: **mCPBA** (*meta*-chloroperoxybenzoic acid) and peroxyacetic acid (CH<sub>3</sub>CO<sub>3</sub>H).

- Gives an **[[epoxide]]**: a 3-membered ring with one O.
- **Syn addition:** the O is delivered to one face in a single concerted step.

**Watch it step by step.** Four arrows in one step: cyclohexene takes the outer O of mCPBA:

```widget
mechanism epoxidation
```

## Anti dihydroxylation

Make the epoxide, then open it with water (acid or base). The water attacks from the **back side**, opposite the epoxide O, so the two OH's end up **trans**.

```mol
alt: Top: cyclohexene with osmium tetroxide then sodium bisulfite, or with cold potassium permanganate, gives cis-cyclohexane-1,2-diol with both OH on wedges. Bottom: cyclohexene with a peroxyacid gives cyclohexene oxide, an epoxide on the top face. Acidic water opens it to give trans-cyclohexane-1,2-diol, with one OH on a wedge and one on a dash.
caption: Top: syn diol. Bottom: epoxide, then ring opening gives the anti diol.
origin 0 0
ring a 0 0 6 90
bond a1=a2
origin 0 0
arrow 1.6 0.3 4.4 0.3
text 3.0 0.7 "1. OsO_{4}" num
text 3.0 -0.15000000000000002 "2. NaHSO_{3}, H_{2}O" num
text 3.0 -1.05 "or KMnO_{4}, NaOH, H_{2}O" num
origin 6.0 0
ring b 0 0 6 90
from bs0 b1 90 0.85 "OH"
bond b1>bs0
from bs1 b2 30 0.85 "OH"
bond b2>bs1
origin 0 0
text 6.2 -1.9 "syn diol (cis)" cap
origin 0 -4.4
ring c 0 0 6 90
bond c1=c2
origin 0 0
arrow 1.6 -4.1 4.4 -4.1
text 3.0 -3.6999999999999997 "RCO_{3}H (mCPBA)" num
origin 6.0 -4.4
ring d 0 0 6 90
origin 0 0
origin 6.0 -4.4
at do 0.83 1.44 "O"
bond d1>do
bond d2>do
origin 0 0
text 6.2 -6.3 "epoxide" cap
arrow 7.8 -4.1 9.8 -4.1
text 8.8 -3.6999999999999997 "H_{3}O^{+}" num
origin 11.4 -4.4
ring e 0 0 6 90
from es0 e1 90 0.85 "OH"
bond e1>es0
from es1 e2 30 0.85 "OH"
bond e2:es1
origin 0 0
text 11.6 -6.3 "anti diol (trans) + enantiomer" cap
```

**Where the nucleophile attacks an unsymmetrical epoxide:**

| Conditions | Nucleophile attacks |
|---|---|
| **basic** (HO⁻, RO⁻) | the **less** substituted carbon (S<sub>N</sub>2-like, least crowded) |
| **acidic** (H<sub>3</sub>O<sup>+</sup>) | the **more** substituted carbon (holds more + charge) |

## Ozonolysis

Ozone (O<sub>3</sub>) cuts the C=C **completely**. Each alkene carbon becomes a **C=O**.

```mol
alt: 1-Methylcyclohexene is cut by ozone then dimethyl sulfide. The ring opens into a seven-carbon chain: a ketone at one end, from the carbon that held the methyl, and an aldehyde at the other end. The two former alkene carbons are circled.
caption: The circled alkene carbons become the two C=O groups. A ring opens into one chain.
origin 0 0
ring a 0 0 6 90
bond a1=a2
from as0 a1 90 0.85
origin 0 0
mark a1 a2
arrow 1.6 0.3 3.6 0.3
text 2.6 0.7 "1. O_{3}" num
text 2.6 -0.15000000000000002 "2. (CH_{3})_{2}S" num
origin 4.4 -0.5
at p1 0 0
from p2 p1 30
from po p2 90 "O"
bond p2=po
from p3 p2 330
from p4 p3 30
from p5 p4 330
from p6 p5 30
from p7 p6 330
from pq p7 30 "O"
bond p7=pq
mark p2 p7
text 1.3 -0.6 "ketone" cap
text 5.5 -0.6 "aldehyde" cap
origin 0 0
```

- **Reductive** workup: 1. O<sub>3</sub> &nbsp;2. (CH<sub>3</sub>)<sub>2</sub>S (DMS) or Zn/H<sub>2</sub>O. A C=C carbon with an H becomes an **aldehyde**.
- **Oxidative** workup: 1. O<sub>3</sub> &nbsp;2. H<sub>2</sub>O<sub>2</sub>. That aldehyde is oxidized further to a **carboxylic acid**.
- A C=C carbon with two R groups becomes a **ketone** either way.
- **Mechanism:** O<sub>3</sub> adds to make a **molozonide**, which rearranges to an **ozonide**. The workup then reduces or oxidizes the ozonide to the final products.

**Watch it step by step.** Molozonide, split, recombine to the ozonide, then DMS:

```widget
mechanism ozonolysis
```

```quiz
- q: 2-Methylbut-2-ene is treated with 1. O_{3}, 2. (CH_{3})_{2}S. What are the products?
  choices:
    - text: acetone and acetic acid
      why: An acid forms only with an oxidative workup (H_{2}O_{2}). DMS is reductive, so the C–H end stops at the aldehyde.
    - text: butanone and formaldehyde
      why: That would mean the C=C was at the end of the chain. Here it sits between C2 and C3.
    - text: acetone and acetaldehyde
      ok: true
      why: Right. The C=C carbon with two CH_{3}’s becomes acetone. The C=C carbon with an H and a CH_{3} becomes acetaldehyde.
  steps:
    - "(CH_{3})_{2}C=CHCH_{3}: cut the C=C and put =O on each carbon."
    - "Left half (CH_{3})_{2}C=O = acetone. Right half CH_{3}CH=O = acetaldehyde."
    - "DMS is a reductive workup, so the aldehyde stays an aldehyde: **acetone + acetaldehyde**."
- q: Which reagents turn cyclohexene into *trans*-cyclohexane-1,2-diol?
  choices:
    - text: 1. OsO_{4} 2. NaHSO_{3}, H_{2}O
      why: OsO_{4} adds both O’s to the same face in one step, so it gives the cis diol.
    - text: 1. mCPBA 2. H_{3}O^{+}
      ok: true
      why: Right. mCPBA makes the epoxide, then water attacks from the back side, opposite the epoxide O. The two OH’s end up trans.
    - text: cold KMnO_{4}, NaOH, H_{2}O
      why: KMnO_{4} also adds both O’s to one face, so it gives the cis diol, like OsO_{4}.
    - text: 1. O_{3} 2. (CH_{3})_{2}S
      why: Ozone cuts the C=C completely. Cyclohexene becomes a six-carbon dialdehyde, not a diol.
  steps:
    - A trans diol needs the two OH’s added to **opposite** faces (anti).
    - "OsO_{4} and KMnO_{4} are syn. Epoxide + back-side opening is anti."
    - "So: **1. mCPBA 2. H_{3}O^{+}**."
```
