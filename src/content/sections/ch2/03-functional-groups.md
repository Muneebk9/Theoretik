---
unit: ch2
order: 3
slug: functional-groups
title: Functional groups
summary: Names, general formulas and drawings for the hydrocarbon, heteroatom, carbonyl and carboxyl functional groups.
status: draft
updated: 2026-12-08
---

A [[functional group]] is the part of a molecule that decides how it reacts. R = any carbon group (the rest of the molecule).

## Hydrocarbons (only C and H)

| Group | Has | General |
|---|---|---|
| Alkane | only C–C and C–H single bonds | R–H |
| Alkene (*cis* or *trans*) | a C=C | R<sub>2</sub>C=CR<sub>2</sub> |
| Alkyne | a C≡C | R–C≡C–R |
| Aromatic | a benzene ring | Ar–H |

```mol
alt: Bond-line drawings of an alkane (butane), an alkene (but-2-ene), an alkyne (but-2-yne) and benzene.
caption: Butane, but-2-ene, but-2-yne and benzene.
at a 0 0
from b a 30
from c b -30
from d c 30
text 1.3 -1.4 "alkane" cap
origin 3.4 0
at e 0 0
from f e 30
from g f -30
from h g 30
bond f=g
text 1.3 -1.4 "alkene" cap
origin 6.8 0
at i 0 0
from j i 0
from k j 0
from l k 0
bond j#k
text 1.5 -1.4 "alkyne" cap
origin 11.4 0.1
ring r 0 0 6 90
bond r1=r2 r3=r4 r5=r6
text 0 -1.4 "aromatic (benzene)" cap
```

## Carbon–heteroatom single bonds

| Group | General | Ending |
|---|---|---|
| Alkyl halide | R–X (X = F, Cl, Br, I) | halo- prefix |
| Alcohol | R–OH | -ol |
| Ether | R–O–R | ether |
| Amine | R–NH<sub>2</sub> (1°), R<sub>2</sub>NH (2°), R<sub>3</sub>N (3°) | -amine |
| Thiol | R–SH | -thiol |
| Sulfide | R–S–R | sulfide |

```mol
alt: Bond-line drawings of an alkyl halide ending in Br, an alcohol ending in OH, an ether with O in the chain, a thiol ending in SH and a sulfide with S in the chain.
caption: Halide, alcohol, ether, thiol, sulfide. An ether or sulfide has the O or S <b>between</b> two carbons.
at a 0 0
from b a 30
from x b -30 "Br"
text 0.9 -1.0 "alkyl halide" cap
origin 3.0 0
at c 0 0
from d c 30
from o d -30 "OH"
text 0.9 -1.0 "alcohol" cap
origin 6.0 0
at e 0 0
from f e 30
from o2 f -30 "O"
from g o2 30
text 1.3 -1.0 "ether" cap
origin 9.6 0
at h 0 0
from i h 30
from s i -30 "SH"
text 0.9 -1.0 "thiol" cap
origin 12.6 0
at j 0 0
from k j 30
from s2 k -30 "S"
from l s2 30
text 1.3 -1.0 "sulfide" cap
```

```mol
alt: A primary amine ending in NH2, a secondary amine with N bonded to two carbons and one H, and a tertiary amine with N bonded to three carbons.
caption: Amines are named by how many carbons are on the N: 1°, 2° or 3°.
at a 0 0
from b a 30
from n b -30 "NH2"
text 0.9 -1.6 "1° amine" cap
origin 3.6 0
at c 0 0
from d c 30
from n2 d -30 "N"
from e n2 30
from h n2 270 0.8 "H"
text 1.3 -1.6 "2° amine" cap
origin 7.6 0
at f 0 0
from g f 30
from n3 g -30 "N"
from i n3 30
from j n3 270
text 1.3 -1.6 "3° amine" cap
```

## Carbonyls (C=O)

| Group | General | What's on the C=O |
|---|---|---|
| Aldehyde | R–CHO | 1 carbon and 1 H |
| Ketone | R<sub>2</sub>CO | 2 carbons |

```mol
alt: An aldehyde: a C=O carbon at the end of a chain carrying an H. A ketone: a C=O carbon in the middle of a chain.
caption: Aldehyde (C=O at the end, with an H) and ketone (C=O between two carbons).
at a 0 0
from b a 30
from c b -30
from o c 90 "O"
from h c -30 0.8 "H"
bond c=o
text 1.4 -1.0 "aldehyde" cap
origin 4.2 0
at d 0 0
from e d 30
from f e -30
from o2 f 90 "O"
from g f -30
bond f=o2
text 1.7 -1.0 "ketone" cap
```

## Carboxyl family (C=O with a heteroatom on it)

| Group | General | What's on the C=O |
|---|---|---|
| Carboxylic acid | R–CO<sub>2</sub>H | –OH |
| Ester | R–CO<sub>2</sub>R | –OR |
| Amide | R–CONH<sub>2</sub> (1°), R–CONHR (2°), R–CONR<sub>2</sub> (3°) | –N |
| Acyl (acid) chloride | R–COCl | –Cl |
| Anhydride | R–CO–O–CO–R | –O–C(=O)R |

```mol
alt: A carboxylic acid with OH on the carbonyl carbon, an ester with O-CH3, an acyl chloride with Cl, and an anhydride with two carbonyls joined by one O.
caption: Acid, ester, acyl chloride, anhydride.
at a 0 0
from c a 30
from o c 90 "O"
from oh c -30 "OH"
bond c=o
text 0.9 -1.0 "carboxylic acid" cap
origin 3.6 0
at b 0 0
from d b 30
from o2 d 90 "O"
from o3 d -30 "O"
from m o3 30
bond d=o2
text 1.3 -1.0 "ester" cap
origin 7.4 0
at e 0 0
from f e 30
from o4 f 90 "O"
from cl f -30 "Cl"
bond f=o4
text 0.9 -1.0 "acyl chloride" cap
origin 11.0 0
at g 0 0
from i g 30
from o5 i 90 "O"
from o6 i -30 "O"
from j o6 30
from o7 j 90 "O"
from k j -30
bond i=o5 j=o7
text 1.7 -1.0 "anhydride" cap
```

```mol
alt: A primary amide with NH2 on the carbonyl carbon, a secondary amide with NH and one methyl, and a tertiary amide with N and two methyls.
caption: Amides: 1°, 2° or 3° by the number of carbons on the N.
at a 0 0
from c a 30
from o c 90 "O"
from n c -30 "NH2"
bond c=o
text 0.9 -1.6 "1° amide" cap
origin 3.6 0
at b 0 0
from d b 30
from o2 d 90 "O"
from n2 d -30 "N"
from e n2 30
from h n2 270 0.8 "H"
bond d=o2
text 1.3 -1.6 "2° amide" cap
origin 7.4 0
at f 0 0
from g f 30
from o3 g 90 "O"
from n3 g -30 "N"
from i n3 30
from j n3 270
bond g=o3
text 1.3 -1.6 "3° amide" cap
```

**Tip:** an ester looks like a ketone + an ether joined at the C=O; an amide like a ketone + an amine. They are their **own** groups, with their own reactions.

```quiz
- q: What is the functional group in CH_{3}CO_{2}CH_{3}?
  choices:
    - text: Ketone
      why: A ketone has two carbons on the C=O. Here one of them is an O.
    - text: Ester
      ok: true
      why: Right. The C=O carries an –OR group (here –OCH_{3}).
    - text: Carboxylic acid
      why: A carboxylic acid has –OH on the C=O. Here the O carries a CH_{3}, not an H.
    - text: Ether
      why: There is a C–O–C, but it’s attached to a C=O. A C=O with –OR on it is its own group.
  steps:
    - "Write it out: CH_{3}–C(=O)–O–CH_{3}."
    - "Look at what’s on the C=O carbon: a CH_{3} and an –OCH_{3}."
    - "C=O with –OR = **ester** (methyl acetate)."
- q: Name the functional group in this molecule.
  mol: |
    alt: N-methylacetamide in bond-line form. A CH3 carbon bonds to a C=O carbon, which bonds to an NH, which bonds to a CH3 drawn going down.
    at a 0 0
    from c a 30
    from o c 90 "O"
    bond c=o
    from n c 330 "NH"
    from m n 270
  choices:
    - text: 2° amine
      why: The N is bonded to a C=O carbon. N on a carbonyl makes an amide, its own group with its own reactions.
    - text: 1° amide
      why: A 1° amide has NH_{2}. This N has one H and one carbon (besides the C=O).
    - text: 2° amide
      ok: true
      why: Right. N is on the C=O, and it carries one H and one other carbon.
    - text: Ketone
      why: A ketone has two carbons on the C=O. Here one of the groups on it is an N.
  steps:
    - "Find the C=O, then look at what’s on it: a CH_{3} and an N."
    - "C=O with N on it = **amide**."
    - "Count the carbons on N besides the C=O: one (the CH_{3}), plus one H → **2° amide** (N-methylacetamide)."
```
