---
unit: ch4
order: 2
slug: naming-alkanes
title: Naming alkanes (IUPAC)
summary: Building a systematic name from the parent chain, its substituents and their numbers, for chains and rings.
status: draft
updated: 2026-12-08
---

## How a name is built

<div class="formula">substituents (with numbers) + parent + suffix</div>

- **Parent:** the longest carbon chain (or the ring). It sets the root name.
- **Suffix:** tells you the main functional group: **-ane** (alkane), **-ene** (alkene), **-yne** (alkyne), **-ol** (alcohol), **-one** (ketone).
- **Substituents:** the branches. Each one gets a number telling you where it is on the parent.

## Roots to memorize

| C's | Parent | As a substituent |
|---|---|---|
| 1 | methane | methyl |
| 2 | ethane | ethyl |
| 3 | propane | propyl |
| 4 | butane | butyl |
| 5 | pentane | pentyl |
| 6 | hexane | hexyl |
| 7 | heptane | heptyl |
| 8 | octane | octyl |
| 9 | nonane | nonyl |
| 10 | decane | decyl |

A substituent swaps **-ane** for **-yl**. Common branched ones: isopropyl, isobutyl, *sec*-butyl and *tert*-butyl.

## The steps

1. **Find the parent:** the longest continuous chain. It does not have to be drawn in a straight line. If two chains tie, pick the one with **more substituents**.
2. **Number the chain:**
   - **One substituent:** number from the end that gives it the **lowest number**.
   - **Two or more substituents:** number so the **second substituent** gets the **lowest number** possible.
3. Still a tie? Give the lower number to the substituent that comes **first alphabetically** (ignore di-, tri-, tetra-).
4. **Write the name:** substituents in **alphabetical order**, each with its number. Use di-, tri-, tetra- for repeats, but ignore those prefixes when alphabetizing (and ignore *sec*- and *tert*-).

**Punctuation:** commas between numbers (2,2-), hyphens between numbers and words (2-methyl), and the last substituent runs straight into the parent (methylheptane).

```mol
alt: A branched alkane with the seven-carbon parent chain numbered 1 to 7. A methyl branch sits on carbon 2 and an ethyl branch on carbon 4.
caption: The longest chain has 7 carbons, so the parent is heptane. Numbering from the left puts the second branch at C4 (from the right it would be C6). Name: 4-ethyl-2-methylheptane (e before m).
at c1 0 0
from c2 c1 30
from c3 c2 -30
from c4 c3 30
from c5 c4 -30
from c6 c5 30
from c7 c6 -30
from m c2 90
from e1 c4 90
from e2 e1 30
color c1 c2 c3 c4 c5 c6 c7
text 0 -0.4 "1" num
text 0.87 0.1 "2" num
text 1.73 -0.4 "3" num
text 2.6 0.1 "4" num
text 3.46 -0.4 "5" num
text 4.33 0.9 "6" num
text 5.2 -0.4 "7" num
```

## Rings and halogens

- A ring with substituents uses **cyclo-** + the ring size as the parent, e.g. cyclohexane.
- **One substituent:** no number needed (methylcyclohexane).
- **Several substituents:** number around the ring to give the **lowest set of numbers**; ties go alphabetical.
- **Halogens** are named as substituents like alkyl groups: fluoro, chloro, bromo, iodo.

```mol
alt: Three examples. 2-Bromo-3-methylbutane, a four-carbon chain numbered 1 to 4 with Br on carbon 2 and a methyl on carbon 3. 1-Ethyl-3-methylcyclohexane, with ethyl on ring carbon 1 and methyl on ring carbon 3. 4-Ethyl-1,1-dimethylcyclohexane, with two methyls on ring carbon 1 and ethyl on ring carbon 4.
caption: Left: 2-bromo-3-methylbutane. Middle: 1-ethyl-3-methylcyclohexane (1,3 either way, so ethyl wins alphabetically). Right: 4-ethyl-1,1-dimethylcyclohexane (1,1,4 beats 1,4,4).
at c1 0 0
from c2 c1 30
from c3 c2 -30
from c4 c3 30
from br c2 90 "Br"
from m c3 270
text -0.3 0 "1" num
text 0.87 0.1 "2" num
text 1.73 0.4 "3" num
text 2.95 0.5 "4" num
origin 4.4 -0.2
ring r 0 0 6 90
from et r1 90
from et2 et 30
from me r3 330
text 0 0.6 "1" num
text 0.5 -0.3 "3" num
origin 8.2 -0.2
ring s 0 0 6 90
from s1a s1 60
from s1b s1 120
from se s4 270
from se2 se 330
text 0 0.6 "1" num
text 0 -0.6 "4" num
```

**Practice:** eight alkanes to name, with answers, in [Naming practice](/learn/oc1/ch4/naming-practice/).

```quiz
- q: What is the name of this alkane?
  mol: |
    alt: A bond-line alkane drawn as a four-carbon chain with a two-carbon branch on its second carbon. Following the branch, the longest chain is five carbons with a methyl on the middle carbon.
    at a 0 0
    from b a 30
    from c b 330
    from d c 30
    from e b 90
    from f e 30
  choices:
    - text: 2-ethylbutane
      why: The longest chain runs through the ethyl branch, so it has 5 carbons, not 4. An ethyl on carbon 2 is a sign the chain is longer than it looks.
    - text: 3-methylpentane
      ok: true
      why: Right. The longest chain has 5 carbons (through the branch), and the methyl sits on carbon 3 from either end.
    - text: 2-methylpentane
      why: The 5-carbon chain is right, but count again. The methyl is on the middle carbon, carbon 3 from either end.
  steps:
    - "Find the **longest continuous chain**, even if it bends: start at the end of the upper branch, go down to the branch point, then along the bottom chain. That’s 5 carbons → pentane."
    - "The carbon left over is one methyl."
    - "Number from either end: the methyl lands on C3 both ways → **3-methylpentane**."
- q: Which name is written correctly?
  choices:
    - text: 2,2-dimethyl-4-ethylheptane
      why: "Substituents go in alphabetical order, and di- doesn’t count. Compare “ethyl” with “methyl”: e comes before m."
    - text: 4-ethyl-2,2-dimethylheptane
      ok: true
      why: Right. Ethyl comes before methyl (ignore di-), with commas between numbers and hyphens between numbers and words.
    - text: 4-ethyl-2-dimethylheptane
      why: Each methyl needs its own number, so two methyls need two numbers (2,2-).
    - text: 2,2-dimethyl-4-ethyl heptane
      why: The order is wrong (ethyl before methyl), and the last substituent runs straight into the parent with no space.
  steps:
    - "Alphabetize by the substituent name only: **e**thyl before **m**ethyl (di- is ignored)."
    - "Give every substituent a number: two methyls on C2 → 2,2-dimethyl."
    - "Punctuation: commas between numbers, hyphens between numbers and words, no space before the parent → **4-ethyl-2,2-dimethylheptane**."
```
