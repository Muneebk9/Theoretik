---
unit: ch5
order: 3
slug: r-and-s
title: Assigning R and S
summary: The Cahn–Ingold–Prelog priority rules, reading a stereocenter as R or S, and comparing molecules by their labels.
status: draft
updated: 2026-12-08
---

## The three steps

1. **Rank** the four groups on the stereocenter, 1 (highest) to 4 (lowest), by [[CIP priority]].
2. **Point group 4 away** from you (on a dash).
3. **Trace 1 → 2 → 3.** Clockwise = **[[R|R configuration]]**. Counter-clockwise = **[[S|S configuration]]**.

```mol
alt: (R)-butan-2-ol with priorities: OH 1, ethyl carbon 2, methyl carbon 3, H 4 on a dash. A curved arrow runs clockwise from 1 to 2 to 3.
caption: (R)-Butan-2-ol. H (4) is on the dash. 1 → 2 → 3 runs clockwise, so it is R.
at a 0 0
from b a 30
from c b -30
from d c 30
from o b 65 "OH"
from h b 115 0.85 "H"
bond b>o b:h
arc 0.866 0.5 0.5 40 -140
text 2.05 1.42 "1" num
text 2.0 -0.35 "2" num
text -0.25 -0.35 "3" num
text 0.12 1.3 "4" num
text 3.4 0.25 "= R" bold
```

## Step 1: ranking the groups

**Rule 1: higher atomic number wins** (look only at the atoms attached directly to the stereocenter).

<div class="formula">I &gt; Br &gt; Cl &gt; S &gt; F &gt; O &gt; N &gt; C &gt; H</div>

**Rule 2: tie? Move one atom out.** List the three atoms on each tied atom, highest first, and compare the lists entry by entry. The first difference wins.

```mol
alt: Two groups attached to a stereocenter (shown as a dot). Left: CH2OH, whose carbon carries O, H, H, circled. Right: CH(CH3)2, whose carbon carries C, C, H, circled. O beats C at the first entry, so CH2OH ranks higher.
caption: Both groups start with C (a tie), so compare what each carbon carries. The first entries are O vs. C, and O wins. –CH<sub>2</sub>OH outranks –CH(CH<sub>3</sub>)<sub>2</sub>, even with fewer carbons.
at s1 0 0
dot s1
from c1 s1 0 "C"
from o1 c1 90 "OH"
from ha c1 0 "H"
from hb c1 -90 "H"
mark o1 ha hb
text 1.25 -1.75 "(O, H, H)" bold
text 1.25 -2.25 "–CH₂OH" cap
text 3.05 -1.75 "vs." cap
text 3.05 -2.95 "first entries: O > C, so –CH₂OH ranks higher" bold
origin 4.6 0
at s2 0 0
dot s2
from c2 s2 0 "C"
from x1 c2 90 "CH3"
from x2 c2 0 "CH3"
from hc c2 -90 "H"
mark x1 x2 hc
text 1.25 -1.75 "(C, C, H)" bold
text 1.25 -2.25 "–CH(CH₃)₂" cap
```

Still tied? Keep moving outward along the highest-ranked branch.

**Rule 3: isotopes.** Same element? Higher mass wins: D (²H) > H.

**Rule 4: double and triple bonds count twice or three times.** Pretend each end of a double bond carries an extra copy of the atom at the other end.

```mol
alt: An aldehyde group CH=O attached to a stereocenter is treated as a carbon carrying O, a duplicate O, and H.
caption: –CH=O is ranked as a carbon carrying (O, O, H). The violet (O) is the duplicate.
at s1 0 0
dot s1
from c1 s1 0 "C"
from o1 c1 60 "O"
from h1 c1 -60 "H"
bond c1=o1
arrow 2.1 0 3.2 0
text 2.65 0.35 "counts as" cap
origin 3.8 0
at s2 0 0
dot s2
from c2 s2 0 "C"
from o2 c2 60 "O"
from o3 c2 0 "(O)"
from h2 c2 -60 "H"
color o3
text 1.25 -1.5 "(O, O, H)" bold
```

| Group | Ranked as | List |
|---|---|---|
| –CH=O | C with O, O, H | (O, O, H) |
| –CH=CH<sub>2</sub> | C with C, C, H | (C, C, H) |
| –C≡CH | C with C, C, C | (C, C, C) |
| –C≡N | C with N, N, N | (N, N, N) |

## When group 4 isn't on a dash

- **Group 4 on a wedge** (toward you): read 1 → 2 → 3, then **flip** the answer.
- **Swap any two groups** and the label flips. Swap 4 onto the dash, read it, flip back.
- **Draw the mirror image**, assign it, and give the original the **opposite** label.

## Comparing two molecules by their labels

| Labels | Relationship | Example |
|---|---|---|
| **All** stereocenters flipped | [[enantiomers]] | (2*R*,3*R*) vs. (2*S*,3*S*) |
| **Some** flipped, some kept | [[diastereomers]] | (2*R*,3*R*) vs. (2*R*,3*S*) |
| **None** flipped | same compound | (2*R*,3*S*) vs. (2*R*,3*S*) |

Watch for meso compounds: (2*R*,3*S*)-2,3-dibromobutane and its "enantiomer" (2*S*,3*R*) are the same molecule.

## Practice: R or S?

A new stereocenter every time. Pick R or S, and you'll see each step of the answer. Tap **See it in 3D** to check it by turning the molecule.

```widget
rs-trainer
```

```quiz
- q: Which group has the highest CIP priority?
  choices:
    - text: –CH(CH_{3})_{2}
      why: Its carbon carries (C, C, H). Groups with an O on the first carbon beat it at the first entry.
    - text: –CH_{2}OH
      why: Its carbon carries (O, H, H). It ties –CH=O at the first entry (O), then loses at the second (H vs. O).
    - text: –CH=O
      ok: true
      why: Right. The double bond counts twice, so its carbon carries (O, O, H), the best list here.
    - text: –C≡CH
      why: The triple bond gives (C, C, C), but any list starting with O beats one starting with C.
  steps:
    - "All four attach through carbon, so it’s a tie at the first atom. List what each of those carbons carries, highest first."
    - "–CH(CH_{3})_{2}: (C, C, H). –CH_{2}OH: (O, H, H). –CH=O: (O, O, H) with the double bond counted twice. –C≡CH: (C, C, C)."
    - "Compare entry by entry: the O lists win, then (O, O, H) beats (O, H, H) at the second entry → **–CH=O**."
- q: The lowest-priority group is on a **wedge**, and 1 → 2 → 3 runs clockwise. What is the configuration?
  choices:
    - text: R
      why: Clockwise only means *R* when group 4 points away (on a dash). With it toward you, the answer flips.
    - text: S
      ok: true
      why: Right. You’re looking at it from the wrong side, so flip the clockwise reading to *S*.
  steps:
    - "The R/S rule assumes group 4 points **away** from you."
    - "Here it points toward you, so the direction you see is backward."
    - "Clockwise as drawn → flip → **S**."
```
