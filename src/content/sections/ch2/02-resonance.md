---
unit: ch2
order: 2
slug: resonance
title: Resonance structures
summary: What resonance structures are, the four patterns that signal them, the curved-arrow rules, and how to rank which structure matters most.
status: draft
updated: 2026-12-08
---

## What they are

[[Resonance structures]]: same atoms in the same places, **different placement of electrons** (π bonds and lone pairs only).

- Join them with a **double-headed arrow** ↔ and put the set in **brackets**.
- Curved arrows show how the electrons move from one structure to the next.
- The real molecule is the [[resonance hybrid]], a blend of all of them. **More resonance structures = more stable** (the charge or π electrons are spread out).

```mol
alt: The allyl cation in brackets: a C=C next to a positive carbon. A curved arrow moves the pi bond over, giving the mirror-image structure with the positive charge on the other end. A double-headed arrow joins the two.
caption: The allyl cation. The π bond shifts toward the empty orbital, so the + moves to the other end.
line -0.3 -0.6 -0.3 1.0
line -0.3 -0.6 -0.15 -0.6
line -0.3 1.0 -0.15 1.0
at a 0 0
from b a 30
from c b -30
bond a=b
charge c + 90
curve @a-b @b-c -0.45
arrow 2.2 0.25 3.2 0.25 both
origin 3.6 0
at a2 0 0
from b2 a2 30
from c2 b2 -30
bond b2=c2
charge a2 + 90
line 2.0 -0.6 2.0 1.0
line 2.0 -0.6 1.85 -0.6
line 2.0 1.0 1.85 1.0
```

## Four patterns to look for

Resonance happens wherever one of these sits next door (σ = the single bond in between):

| Pattern | Means | Example |
|---|---|---|
| **π – σ – π** | a π bond next to another π bond | benzene |
| **π – σ – v** | a π bond next to a [[vacancy]] (empty orbital) | allyl cation (above) |
| **n – σ – π** | a lone pair next to a π bond | acetate |
| **n – σ – v** | a lone pair next to a vacancy | an O next to a C⁺ |

n = nonbonding electrons (a lone pair). A vacancy is usually on a + atom, but can be neutral (boron). A lone pair can be on a − atom (carbanion) or a neutral one (N, O).

```mol
alt: Benzene: three curved arrows each move a pi bond to the next bond around the ring, giving the other Kekule structure.
caption: π – σ – π: benzene. All three π bonds shift by one position.
ring r 0 0 6 90
bond r1=r2 r3=r4 r5=r6
curve @r1-r2 @r2-r3 0.5
curve @r3-r4 @r4-r5 0.5
curve @r5-r6 @r6-r1 0.5
arrow 1.5 0 2.5 0 both
origin 4.0 0
ring s 0 0 6 90
bond s2=s3 s4=s5 s6=s1
```

```mol
alt: Acetate ion: a lone pair on the negative oxygen forms a C=O, and the existing C=O pi bond moves onto the other oxygen. The negative charge ends up on the other oxygen.
caption: n – σ – π: acetate. The − charge is shared by both O's.
at c 0 0
from o1 c 150 "O"
from o2 c 30 "O"
from m c 270
bond c=o2
lp o1 90 210 270
charge o1 - 150
lp o2 30 90
curve @o1/270 @c-o1 0.6
curve @c-o2 @o2/-30 -0.5
arrow 1.6 0 2.6 0 both
origin 4.2 0
at c2 0 0
from p1 c2 150 "O"
from p2 c2 30 "O"
from m2 c2 270
bond c2=p1
lp p1 90 150
lp p2 30 90 330
charge p2 - 120
```

```mol
alt: Methoxymethyl cation: a lone pair on the oxygen next to a positive carbon moves in to make a C=O double bond, putting the positive charge on the oxygen.
caption: n – σ – v: a lone pair on O fills the empty orbital next door. Now every atom has an octet.
at m 0 0
from o m 30 "O"
from c o -30
lp o 60 120
charge c + 90
curve @o/60 @o-c 0.6
arrow 2.4 0.2 3.4 0.2 both
origin 4.2 0
at m2 0 0
from o2 m2 30 "O"
from c2 o2 -30
bond o2=c2
lp o2 90
charge o2 + 30
```

## Arrow rules

- **Move electrons from rich to poor:** from a lone pair or π bond, toward a vacancy or toward a π bond to an electronegative atom (like C=O).
- **Never break a σ bond.** Only π electrons and lone pairs move.
- **Never break the octet** of C, N or O. No 5-bond carbons.

```mol
alt: But-3-en-2-one: the C=C pi bond moves to make a C=C next to the carbonyl carbon, and the C=O pi bond moves onto oxygen. The result has a positive charge on the end carbon and a negative charge on oxygen.
caption: The C=O pulls electrons, so the C=C pushes toward it. Result: + on the end carbon, − on O.
at a 0 0
from b a 30
from c b -30
from o c 90 "O"
from d c -30
bond a=b c=o
lp o 45 135
curve @a-b @b-c -0.5
curve @c-o @o/0 -0.5
arrow 3.0 0.3 4.0 0.3 both
origin 4.6 0
at a2 0 0
from b2 a2 30
from c2 b2 -30
from o2 c2 90 "O"
from d2 c2 -30
bond b2=c2
lp o2 30 90 150
charge o2 - 330
charge a2 + 90
```

```mol
alt: A nitrogen with two methyl groups attached to CH=CH-C(=O)CH3. The N lone pair forms C=N, the C=C pi bond shifts toward the carbonyl, and the C=O pi bond moves onto oxygen, giving N+ and O−.
caption: Patterns chain together: n – σ – π – σ – π. The N lone pair pushes all the way to the O.
at n 0 0 "N"
from m1 n 210
from m2 n 90
from b n -30
from c b 30
from d c -30
from o d 270 "O"
from e d 30
bond b=c d=o
lp n 270
lp o 210 330
curve @n/270 @n-b 0.6
curve @b-c @c-d -0.5
curve @d-o @o -0.6
arrow 3.8 0 4.8 0 both
origin 5.6 0
at n2 0 0 "N"
from q1 n2 210
from q2 n2 90
from b2 n2 -30
from c2 b2 30
from d2 c2 -30
from o2 d2 270 "O"
from e2 d2 30
bond n2=b2 c2=d2
charge n2 + 150
lp o2 200 270 340
charge o2 - 135
```

## Which structure counts most?

The [[major contributor]] follows these rules, in order:

1. **Full octets** win. A structure that breaks the octet is the least stable.
2. **Fewer formal charges** win.
3. A **− charge on the more electronegative atom** (O over C) wins.
4. Two charges of the **same sign** are better **farther apart**.

Example: for the enone above, the left structure (no charges) is the major contributor. The right one still matters: it shows why the end carbon is δ+.

```quiz
- q: Which move is **not** allowed when you draw resonance structures?
  choices:
    - text: A lone pair forms a π bond to the atom next door
      why: That’s allowed (the n – σ – π and n – σ – v patterns). Lone pairs can move.
    - text: A π bond moves onto the more electronegative atom
      why: That’s allowed. It’s how C=O puts a − charge on oxygen.
    - text: A C–H σ bond breaks and its electrons form a new π bond
      ok: true
      why: Right. Resonance only moves π electrons and lone pairs. Breaking a σ bond moves atoms, so you’d get a different molecule, not a resonance structure.
    - text: A π bond moves toward a neighboring carbocation
      why: That’s allowed (π – σ – v). It’s how the allyl cation spreads its + charge.
  steps:
    - "Resonance structures keep every atom in the same place."
    - "So only **π electrons and lone pairs** move. σ bonds never break."
    - "Breaking a C–H bond would move an H somewhere else: that’s a reaction, not resonance."
- q: An enolate has two resonance structures, CH_{2}=CH–O^{−} and ^{−}CH_{2}–CH=O. Which is the major contributor?
  choices:
    - text: CH_{2}=CH–O^{−}
      ok: true
      why: Right. Both have full octets and one charge, so rule 3 decides it. The − charge sits better on oxygen, the more electronegative atom.
    - text: ^{−}CH_{2}–CH=O
      why: A C=O is nice to have, but the rules come in order. Octets and number of charges tie, so rule 3 decides it, and it puts the − on oxygen.
    - text: They count equally
      why: Only identical structures count equally, like acetate’s two oxygens. Here the − charge is on O in one and on C in the other.
  steps:
    - "Rule 1, full octets: both have them. Tie."
    - "Rule 2, fewest formal charges: one each. Tie."
    - "Rule 3, the − charge on the more electronegative atom: O beats C, so **CH_{2}=CH–O^{−}** is the major contributor."
```
