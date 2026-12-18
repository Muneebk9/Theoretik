---
unit: ch16
order: 4
slug: electrocyclic-reactions
title: Electrocyclic reactions
summary: Ring closures of conjugated polyenes, the Woodward–Hoffmann rules, and the Laulhé thumb rule for stereochemistry.
status: draft
updated: 2026-12-08
---

## What they are

- [[Electrocyclic reactions|electrocyclic-reaction]] are **intramolecular** pericyclic reactions: the two ends of a conjugated polyene join to make a ring (one π bond becomes a σ bond).
- They can be run with **heat** or **light** (hν), and they are **reversible**.

## Woodward–Hoffmann rules

| | Heat (thermal) | Light (photochemical) |
|---|---|---|
| **4 π electrons** (diene → cyclobutene) | **conrotatory** | **disrotatory** |
| **6 π electrons** (triene → cyclohexadiene) | **disrotatory** | **conrotatory** |

- **[[Conrotatory]]:** both end carbons rotate the **same** way.
- **[[Disrotatory]]:** the end carbons rotate in **opposite** ways.

## The Laulhé thumb rule

Use your fists to predict where the end groups go.

1. Draw the polyene in the shape that closes (ends close together). Each end carbon has an **outside** group and an **inside** group.
2. Make two fists, one for each end, with the **thumbs pointing the same way as the substituents**: a substituent pointing **outward** (trans) = thumb pointing out; pointing **inward** (cis) = thumb pointing in.
3. Turn the fists:
   - **Conrotatory:** turn both fists the **same** way.
   - **Disrotatory:** turn them in **opposite** ways.
4. Read the thumbs: **thumb up = wedge**, **thumb down = dash**. Both up or both down → **cis**; one up, one down → **trans**.

## Examples

```mol
alt: (2E,4E)-Hexa-2,4-diene, with both methyl groups pointing outward. Light, disrotatory, gives cis-3,4-dimethylcyclobutene with both methyls on wedges. Heat, conrotatory, gives trans-3,4-dimethylcyclobutene, one methyl on a wedge and one on a dash.
caption: 4 π electrons: heat = con, light = dis.
at a2 0.30000000000000004 0.5
at a3 1.3 0.5
from a1 a2 240
from a4 a3 300
bond a1=a2
bond a2-a3
bond a4=a3
from am1 a1 180
from am2 a4 0
text 0.8 -2.4 "(2E,4E)-hexa-2,4-diene" cap
text 0.8 -2.9 "both CH₃ outside" num
arrow 2.6 0.6 4.6 1.4
text 2.8 1.95 "hν: disrotatory" num
arrow 2.6 -0.6 4.6 -1.4
text 2.8 -2.0 "heat: conrotatory" num
origin 6.0 1.6
ring c 0 0 4 135
bond c3=c4
from ca c1 135
bond c1>ca
from cb c2 45
bond c2>cb
origin 0 0
text 7.4 1.6 "cis" start
origin 6.0 -1.6
ring t 0 0 4 135
bond t3=t4
from ta t1 135
bond t1>ta
from tb t2 45
bond t2:tb
origin 0 0
text 7.4 -1.6 "trans (racemic)" start
```

```mol
alt: (2E,4Z,6E)-Octa-2,4,6-triene, with both methyls outward. Heat, disrotatory, gives cis-5,6-dimethylcyclohexa-1,3-diene. Light, conrotatory, gives the trans isomer.
caption: 6 π electrons: the rules flip.
at a1 -0.2 0.0
at a2 0.3 0.866
at a3 1.3 0.866
at a4 1.8 0.0
at a5 1.3 -0.866
at a6 0.3 -0.866
bond a2=a1
bond a1-a6
bond a6=a5
bond a5-a4
bond a4=a3
from aa a2 120
from ab a3 60
text 0.8 -2.6 "(2E,4Z,6E)-octa-2,4,6-triene" cap
text 0.8 -3.1 "both CH₃ outside" num
arrow 2.6 0.6 4.6 1.4
text 2.8 1.95 "heat: disrotatory" num
arrow 2.6 -0.6 4.6 -1.4
text 2.8 -2.0 "hν: conrotatory" num
at c1 5.4 1.8
at c2 5.9 2.666
at c3 6.9 2.666
at c4 7.4 1.8
at c5 6.9 0.934
at c6 5.9 0.934
bond c2-c3
bond c2-c1
bond c1=c6
bond c6-c5
bond c5=c4
bond c4-c3
from ca c2 120
bond c2>ca
from cb c3 60
bond c3>cb
text 7.8 1.6 "cis" start
at t1 5.4 -1.9
at t2 5.9 -1.034
at t3 6.9 -1.034
at t4 7.4 -1.9
at t5 6.9 -2.766
at t6 5.9 -2.766
bond t2-t3
bond t2-t1
bond t1=t6
bond t6-t5
bond t5=t4
bond t4-t3
from ta t2 120
bond t2>ta
from tb t3 60
bond t3:tb
text 7.8 -1.9 "trans (racemic)" start
```

## Shortcut

| End groups | Conrotatory gives | Disrotatory gives |
|---|---|---|
| both outside (trans,trans) or both inside (cis,cis) | **trans** | **cis** |
| one outside, one inside (trans,cis) | **cis** | **trans** |

```quiz
- q: (2*E*,4*E*)-Hexa-2,4-diene is heated and closes to 3,4-dimethylcyclobutene. Which isomer forms?
  choices:
    - text: "*cis*-3,4-dimethylcyclobutene"
      why: Cis comes from disrotatory closure of these end groups, which needs light for a 4π system.
    - text: "*trans*-3,4-dimethylcyclobutene"
      ok: true
      why: Right. 4π electrons with heat → conrotatory. Both CH_{3}’s start outside, and conrotatory turns them to opposite faces.
    - text: a 50:50 mix of cis and trans
      why: Electrocyclic reactions are stereospecific. The rules give one isomer.
  steps:
    - "Two C=C = 4 π electrons. Heat + 4π → **conrotatory**."
    - "(E,E): both CH_{3}’s on the outside."
    - "Both outside + conrotatory → **trans**."
- q: (2*E*,4*Z*,6*E*)-Octa-2,4,6-triene is heated and closes to 5,6-dimethylcyclohexa-1,3-diene. Which isomer forms?
  choices:
    - text: "*cis*-5,6-dimethylcyclohexa-1,3-diene"
      ok: true
      why: Right. 6π electrons with heat → disrotatory. Both CH_{3}’s start outside, and disrotatory puts them on the same face.
    - text: "*trans*-5,6-dimethylcyclohexa-1,3-diene"
      why: Trans would come from conrotatory closure, which is what light does for a 6π system.
    - text: No ring forms with heat.
      why: Electrocyclic ring closures run with heat or light. Heat just picks the rotation.
  steps:
    - "Three C=C = 6 π electrons. Heat + 6π → **disrotatory**."
    - "Outer C=C’s are E: both CH_{3}’s on the outside."
    - "Both outside + disrotatory → **cis**."
```
