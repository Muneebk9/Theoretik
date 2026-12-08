---
unit: ch5
order: 6
slug: e-and-z
title: Naming alkenes E or Z
summary: Why cis/trans isn't always enough, and how the CIP priorities give every stereo double bond an E or Z label.
status: draft
updated: 2026-12-08
---

## Double bonds are stereo too

A C=C double bond can't rotate, so the groups on each end are locked on one side or the other. When **each** alkene carbon carries two **different** groups, the alkene has two stereoisomers, and they are diastereomers (not mirror images).

**Cis** and **trans** work when the alkene is disubstituted, one group and one H on each carbon: *cis* if the two non-H groups are on the same side, *trans* if they are on opposite sides. With three or four substituents, "same side as what?" has no clear answer. The **E/Z** system always works.

- ***Z*** (German *zusammen*, together): the two higher-priority groups are on the **same** side.
- ***E*** (German *entgegen*, opposite): the two higher-priority groups are on **opposite** sides.

## How to assign E or Z

1. Look at **one** alkene carbon. Rank its two groups with the CIP rules from Section 3 (higher atomic number first, then move outward to break ties). Call the winner priority 1.
2. Do the same, separately, for the **other** alkene carbon.
3. Compare where the two priority-1 groups sit. Same side: *Z*. Opposite sides: *E*.

The two carbons are ranked **independently**. You never compare a group on one carbon with a group on the other.

```mol
alt: (Z)- and (E)-3-methylpent-2-ene. In the Z isomer the methyl on C2 and the ethyl on C3 are on the same side; in the E isomer they are on opposite sides.
caption: 3-Methylpent-2-ene. On C2, CH<sub>3</sub> beats H. On C3, ethyl beats methyl at the second atom out. Priority-1 groups on the same side: Z (left). Opposite sides: E (right).
at c2 0 0
at c3 1 0
bond c2=c3
from c1 c2 120
from c4 c3 60
from c5 c4 0
from m c3 -60
text -0.75 1.1 "1" num
text 1.95 1.2 "1" num
text 1.95 -1.0 "2" num
text 0.5 -1.35 "(Z)" cap
origin 4.6 0
at e2 0 0
at e3 1 0
bond e2=e3
from e1 e2 120
from em e3 60
from e4 e3 -60
from e5 e4 0
text -0.75 1.1 "1" num
text 1.95 1.0 "2" num
text 1.95 -1.2 "1" num
text 0.5 -1.35 "(E)" cap
```

*E* is not always *trans*, and *Z* is not always *cis*. The labels come from priorities, not from the main chain, so in a trisubstituted alkene the main chain can run *trans* while the label is *Z*. When a name includes the descriptor, put it in parentheses at the front: (*E*)-3-methylpent-2-ene.

## Rings and double bonds

- In small rings, the ring atoms on a double bond have to be *cis* to each other. A *trans* double bond only becomes possible in rings of about **eight** carbons or more, so cyclohexene and cyclopentene exist only as the *cis* (*Z*) form and no *E*/*Z* label is needed.
- **Bredt's rule:** in a bridged bicyclic compound, a bridgehead carbon cannot be part of a double bond unless the rings are large (one ring of at least about eight atoms). The bridgehead geometry can't become flat, so the p orbitals can't overlap.
