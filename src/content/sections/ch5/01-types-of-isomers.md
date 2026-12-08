---
unit: ch5
order: 1
slug: types-of-isomers
title: Types of isomers
summary: Constitutional isomers, stereoisomers, conformers and configurational isomers, and how they fit together.
status: draft
updated: 2026-12-08
---

## Same formula, different molecule

**Isomers** are different compounds that share the same molecular formula. That is the widest possible definition: if two structures have the same atoms in the same numbers but are not the same compound, they are isomers. Everything in this chapter is about sorting isomers into more specific families.

The first question to ask is always: *are the atoms connected in the same order?*

- If the connectivity is different, the compounds are **constitutional isomers** (also called structural isomers).
- If the connectivity is the same and only the arrangement of the atoms in space differs, they are **stereoisomers**.

```mol
alt: Ethanol and dimethyl ether, both C2H6O. Ethanol has a C–C–O chain ending in OH; dimethyl ether has an oxygen between two carbons.
caption: Both are C<sub>2</sub>H<sub>6</sub>O. The oxygen is bonded to a different set of atoms, so these are constitutional isomers.
at a 0 0
from b a 30
from o b -30 "OH"
text 0.85 -1.05 "ethanol" cap
origin 4 0
at c 0 0
from o2 c 30 "O"
from d o2 -30
text 0.85 -1.05 "dimethyl ether" cap
```

```mol
alt: cis- and trans-1,2-dimethylcyclohexane. In the cis isomer both methyl groups are on wedges; in the trans isomer one is on a wedge and the other on a dash.
caption: Same atoms, same connections, but the methyl groups point to the same face of the ring (cis) or opposite faces (trans). These are stereoisomers.
ring r 0 0 6 90
from m1 r1 90
from m2 r2 30
bond r1>m1 r2>m2
text 0 -1.75 "cis" cap
origin 4.2 0
ring s 0 0 6 90
from n1 s1 90
from n2 s2 30
bond s1>n1 s2:n2
text 0 -1.75 "trans" cap
```

A quick way to tell the two apart: try to name both structures. Constitutional isomers have different parent names or locants (ethanol vs. methoxymethane). Stereoisomers have the same name apart from a stereo descriptor such as *cis/trans*, *R/S* or *E/Z*.

## Two kinds of stereoisomers

Stereoisomers split again, depending on what it would take to turn one into the other.

- **Conformers** (conformational isomers) interconvert just by rotating around single bonds. No bond is broken, and at room temperature the rotation is fast, so conformers are different shapes of the *same* compound. The staggered and eclipsed forms of butane from Chapter 4 are conformers, and so are the two chairs of a cyclohexane.
- **Configurational isomers** can only be interconverted by *breaking* a bond and re-forming it. Rotation is not enough. They are genuinely different compounds that can be separated and stored in different bottles. The cis and trans dimethylcyclohexanes above are configurational isomers: no amount of rotation moves a methyl group from the top face of the ring to the bottom.

## Enantiomers and diastereomers

Configurational isomers come in two kinds, and the test is the mirror.

- **Enantiomers** are mirror images of each other that cannot be superimposed, like a left and a right hand.
- **Diastereomers** are configurational isomers that are *not* mirror images of each other.

Every pair of configurational isomers is one or the other. There is no third option, which makes the question "are these enantiomers or diastereomers?" a simple yes/no test: draw the mirror image of one and see whether it is the other.

## The family tree

| Question | Yes | No |
|---|---|---|
| Same molecular formula? | Isomers | Not isomers |
| Same connectivity? | Stereoisomers | Constitutional isomers |
| Interconvert by bond rotation alone? | Conformers | Configurational isomers |
| Non-superimposable mirror images? | Enantiomers | Diastereomers |

Work down the table from the top. A "No" in any of the first three rows gives you the answer; if you get all the way to the last row, that row decides between enantiomers and diastereomers. Section 3 shows a faster shortcut for molecules with stereocenters: compare their *R* and *S* labels.
