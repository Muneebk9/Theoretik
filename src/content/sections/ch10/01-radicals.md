---
unit: ch10
order: 1
slug: radicals
title: "Radicals: structure and stability"
summary: What radicals look like, which ones are most stable, and drawing radical resonance with fishhook arrows.
status: draft
updated: 2026-12-08
---

## Structure

- A [[radical]] has an **unpaired electron**.
- Most carbon radicals are **trigonal planar (sp<sup>2</sup>)**, with the lone electron in a p orbital. Bulky 3° radicals are slightly pyramidal ("shallow pyramid").
- **Unlike carbocations, radicals do not rearrange.**

## Stability

Like carbocations: **the more substituted, the more stable** (hyperconjugation). Radicals next to a π system are even better, because resonance spreads the unpaired electron out.

<div class="formula">methyl ⋘ 1° &lt; 2° &lt; 3° &lt; allylic &lt; benzylic</div>

- **[[Allylic]]:** the radical carbon is next to a C=C.
- **[[Benzylic]]:** the radical carbon is next to a benzene ring.

## Resonance with fishhooks

One electron moves at a time, so radical resonance uses **half-headed (fishhook) arrows**. Three fishhooks shift a radical along a C=C:

```mol
alt: The allyl radical drawn two ways. Left: a double bond between carbons 1 and 2 with the unpaired electron on carbon 3, and three fishhook arrows. One electron from the pi bond and the lone electron pair up between carbons 2 and 3, and the other pi electron moves onto carbon 1. Right: the double bond between carbons 2 and 3 with the unpaired electron on carbon 1.
caption: Allyl radical: one fishhook from the radical and one from the π bond meet to form the new π bond. The third fishhook puts the leftover electron on the far carbon.
at a1 0 0
from a2 a1 30 1.4
bond a1=a2
from a3 a2 330 1.4
rad a3 60
curve @a1-a2 @a2-a3 0.6 half
curve @a3/60 @a2-a3 -0.6 half
curve @a1-a2 @a1/150 -0.6 half
arrow 3.2 0.3 4.8 0.3 both
origin 5.8 0
at b1 0 0
rad b1 150
from b2 b1 30 1.4
from b3 b2 330 1.4
bond b2=b3
origin 0 0
text 4.0 -1.0 "the unpaired electron is shared by both end carbons" cap
```

```quiz
- q: Which radical is the most stable?
  choices:
    - text: the ethyl radical, CH_{3}CH_{2}•
      why: A 1° radical has only one alkyl group to help it. It is one of the least stable here.
    - text: the *tert*-butyl radical, (CH_{3})_{3}C•
      why: A 3° radical is the best of the simple alkyl radicals, but a radical next to a ring is better still.
    - text: the isopropyl radical, (CH_{3})_{2}CH•
      why: A 2° radical beats 1° but loses to 3°, and to radicals that have resonance.
    - text: the benzyl radical, C_{6}H_{5}CH_{2}•
      ok: true
      why: Right. It is benzylic, so resonance spreads the unpaired electron into the ring. That beats any simple 3° radical.
  steps:
    - "Order: methyl ⋘ 1° &lt; 2° &lt; 3° &lt; allylic &lt; benzylic."
    - "Resonance (allylic, benzylic) beats hyperconjugation alone."
    - "Most stable: **the benzyl radical**."
- q: Which statement about carbon radicals is true?
  choices:
    - text: Like carbocations, they rearrange by hydride and methyl shifts.
      why: Rearrangements are a carbocation habit. Radicals don’t shift, which is why radical HBr addition never rearranges.
    - text: They don’t rearrange.
      ok: true
      why: Right. Radicals keep their carbon skeleton. That is one big difference from carbocations.
    - text: Most are tetrahedral, sp^{3}, with the electron in an sp^{3} orbital.
      why: Most carbon radicals are trigonal planar (sp^{2}), with the unpaired electron in a p orbital. Bulky 3° ones are only slightly pyramidal.
    - text: A methyl radical is more stable than a 3° radical.
      why: It is the other way round. More alkyl groups stabilize a radical, so methyl is the least stable.
  steps:
    - "Radicals: mostly sp^{2}, planar, electron in a p orbital."
    - "Stability goes up with substitution, like carbocations."
    - "But unlike carbocations, **radicals don’t rearrange**."
```
