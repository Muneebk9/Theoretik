---
unit: ch5
order: 3
slug: r-and-s
title: Assigning R and S
summary: The Cahn–Ingold–Prelog priority rules, reading a stereocenter as R or S, and comparing molecules by their labels.
status: draft
updated: 2026-12-08
---

## Why we need labels

"The OH is on a wedge" describes a drawing, not a molecule: rotate the drawing and the wedge becomes a dash. The **Cahn–Ingold–Prelog (CIP) system** gives every stereocenter a label, ***R*** (from Latin *rectus*, right) or ***S*** (*sinister*, left), that stays the same however the molecule is drawn or turned.

## Step 1: rank the four groups

Give each group on the stereocenter a priority from 1 (highest) to 4 (lowest).

**Rule A: look at the atoms bonded directly to the stereocenter. Higher atomic number wins.**

Some common atoms, from highest to lowest: I > Br > Cl > S > F > O > N > C > H.

**Rule B: if two of those atoms are the same, move outward and compare what they are attached to.**

For each tied atom, list the three atoms attached to it (not counting the path you came from), from highest to lowest. Then compare the two lists one atom at a time. The first difference decides.

> Example: –CH<sub>2</sub>OH vs. –CH(CH<sub>3</sub>)<sub>2</sub>. Both start with C, a tie. Now list each carbon's substituents: –CH<sub>2</sub>OH gives **(O, H, H)**; –CH(CH<sub>3</sub>)<sub>2</sub> gives **(C, C, H)**. Compare the first entries: O beats C, so –CH<sub>2</sub>OH wins, even though the isopropyl group has more carbons. One higher atom beats any number of lower ones.

If the lists are still identical, keep moving outward along the highest-ranked branches until something differs.

**Rule C: isotopes.** When two atoms have the same atomic number, the one with the **higher mass number** ranks higher: deuterium (²H) beats ordinary hydrogen (¹H), and ¹³C beats ¹²C.

**Rule D: multiple bonds.** Treat a double bond as if each atom were bonded to *two* copies of its partner, and a triple bond as three copies.

| Group | Counts as | Substituent list on the first carbon |
|---|---|---|
| –CH=O (aldehyde) | C bonded to O, O, H | (O, O, H) |
| –CH=CH<sub>2</sub> (vinyl) | C bonded to C, C, H | (C, C, H) |
| –C≡CH (ethynyl) | C bonded to C, C, C | (C, C, C) |
| –C≡N (nitrile) | C bonded to N, N, N | (N, N, N) |

So –CH=O outranks –CH<sub>2</sub>OH, whose list is only (O, H, H).

## Step 2: point the lowest priority away from you

Turn the molecule (on paper or in your head) so that **group 4 points straight back**, away from you, on a dash.

## Step 3: trace 1 → 2 → 3

Follow the path from group 1 to group 2 to group 3, skipping group 4.

- **Clockwise:** the stereocenter is ***R***.
- **Counter-clockwise:** the stereocenter is ***S***.

```mol
alt: (R)-butan-2-ol drawn with the OH on a wedge and the H on a dash, with priority numbers: OH 1, ethyl carbon 2, methyl carbon 3, H 4.
caption: (R)-Butan-2-ol. OH (1) beats the two carbons; ethyl (2) beats methyl (3) at the next atom out, since its list is (C, H, H) against (H, H, H). H (4) is already on the dash, and 1 → 2 → 3 runs clockwise: R.
at a 0 0
from b a 30
from c b -30
from d c 30
from o b 65 "OH"
from h b 115 0.85 "H"
bond b>o b:h
text 2.05 1.42 "1" num
text 2.0 -0.35 "2" num
text -0.25 -0.35 "3" num
text 0.12 1.3 "4" num
```

## Shortcuts when group 4 is not in the back

You do not have to redraw the molecule every time.

- **Group 4 on a wedge (pointing at you):** read 1 → 2 → 3 as drawn, then **reverse** the answer. Clockwise means *S*, counter-clockwise means *R*.
- **Swapping any two groups inverts the stereocenter.** Swap group 4 with whatever is on the dash, read the label, then flip it back.
- **Use the mirror image.** If the molecule is awkward to rotate, draw its mirror image instead, assign that, and give the original the opposite label. A stereocenter that is *R* in one enantiomer is always *S* in the other.

## Comparing molecules with more than one stereocenter

Once every stereocenter has a label, the relationship between two stereoisomers falls out directly (number the atoms the same way in both):

| Labels | Relationship | Example |
|---|---|---|
| Every stereocenter is inverted | Enantiomers | (2*R*,3*R*) and (2*S*,3*S*) |
| Some stereocenters are inverted, at least one is the same | Diastereomers | (2*R*,3*R*) and (2*R*,3*S*) |
| Every label is the same | The same compound | (2*R*,3*S*) and (2*R*,3*S*) |

Careful with meso compounds: for a meso compound such as (2*R*,3*S*)-2,3-dibromobutane, the "enantiomer" (2*S*,3*R*) turns out to be the same molecule, because of its internal mirror plane.
