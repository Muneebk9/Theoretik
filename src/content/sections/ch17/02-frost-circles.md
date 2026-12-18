---
unit: ch17
order: 2
slug: frost-circles
title: Frost circles and spotting arenes in spectra
summary: Using MO theory and Frost circles to see why 4n+2 works, plus the IR and NMR signs of an aromatic ring.
status: draft
updated: 2026-12-08
---

## MO theory in one line

- **2 atomic p orbitals → 2 [[molecular orbitals|molecular-orbital]]**: one **π** (bonding) and one **π\*** (antibonding).
- Benzene has 6 p orbitals (3 C=C), so it has **6 π MOs**: 3 π and 3 π\*.
- **Aromatic = every bonding MO is completely full, and no electrons sit in antibonding or nonbonding MOs.**

## Drawing a Frost circle

A [[Frost circle]] shows the relative energies of a ring's π MOs.

1. Draw a **circle**.
2. Draw the ring's polygon **inside** it, with **one vertex pointing down**. Each point where the polygon touches the circle is **one MO**.
3. Draw a **horizontal line through the center**:
   - MOs **below** the line are **bonding (π)**,
   - MOs **above** it are **antibonding (π\*)**,
   - MOs **on** it are **nonbonding**.
4. Fill in the π electrons from the bottom up (Pauli exclusion, Aufbau, Hund's rule).

```mol
alt: Frost circles for benzene and cyclobutadiene. Benzene's hexagon, vertex down, gives one MO at the bottom and two pairs of degenerate MOs below and above the center line; its 6 pi electrons fill the three bonding MOs. Cyclobutadiene's square gives one bonding MO, two nonbonding MOs on the center line, and one antibonding MO; its 4 pi electrons leave one unpaired electron in each nonbonding MO.
caption: Benzene: bonding MOs full → aromatic. Cyclobutadiene: half-filled nonbonding MOs → antiaromatic.
circle 2.0 0 1.6
poly 2.0 -1.6 3.386 -0.8 3.386 0.8 2.0 1.6 0.614 0.8 0.614 -0.8 outline
line -0.10000000000000009 0 4.1 0 dash
text 2.0 -2.0 "↑↓" bold
text 3.936 -0.55 "↑↓" bold
text 0.064 -0.55 "↑↓" bold
text 2.0 -2.5 "benzene: 6 π e⁻, all bonding MOs full" cap
text 2.0 2.1 "π* (antibonding) above the line" num
text 2.0 -2.0 "" num
circle 8.6 0 1.6
poly 8.6 -1.6 10.2 -0.0 8.6 1.6 7.0 0.0 outline
line 6.5 0 10.7 0 dash
text 8.6 -2.0 "↑↓" bold
text 10.75 0.25 "↑" bold
text 6.45 0.25 "↑" bold
text 8.6 -2.5 "cyclobutadiene: 4 π e⁻" cap
text 8.6 -3.0 "two unpaired e⁻ in nonbonding MOs" num
text 8.6 2.1 "nonbonding MOs on the line" num
```

## Aromatic rings in spectra

| Method | What to look for |
|---|---|
| IR | C(sp<sup>2</sup>)–H at **3000–3150 cm<sup>−1</sup>** (alkenes and arenes); benzene C=C at **1500–1600 cm<sup>−1</sup>** |
| <sup>1</sup>H NMR | **aryl H** (on the ring): **6.5–8 ppm**; **[[benzylic]] H** (on the carbon next to the ring): **~2.2–2.5 ppm** |
| <sup>13</sup>C NMR | ring sp<sup>2</sup> carbons: **120–150 ppm** |

```quiz
- q: In benzene’s Frost circle, how many bonding π MOs are there, and are they full?
  choices:
    - text: 3, all full
      ok: true
      why: Right. The hexagon touches the circle at 6 points; 3 lie below the center line. Its 6 π electrons fill exactly those 3.
    - text: 2, with electrons left over in a nonbonding MO
      why: A hexagon drawn point-down has 3 points below the center line, and none on it.
    - text: 3, with two of them half-filled
      why: That pattern belongs to an antiaromatic ring like cyclobutadiene. Benzene’s 6 electrons pair up in all 3 bonding MOs.
  steps:
    - "Hexagon point-down in a circle: 1 MO at the bottom, 2 just below the center line, 2 just above, 1 at the top."
    - "Bonding = 3. Six π electrons fill them completely → **aromatic**."
- q: About where does the CH_{3} of toluene appear in the ^{1}H NMR spectrum?
  choices:
    - text: ~0.9 ppm
      why: That is a plain alkyl CH_{3}. A CH_{3} on a ring is benzylic, so it sits farther left.
    - text: ~2.3 ppm
      ok: true
      why: Right. It is a benzylic H, and benzylic H appear at about 2.2–2.5 ppm.
    - text: ~7.2 ppm
      why: That is where the ring (aryl) H appear, 6.5–8 ppm.
  steps:
    - "Aryl H (on the ring): 6.5–8 ppm. Benzylic H (next to the ring): ~2.2–2.5 ppm."
    - "Toluene’s CH_{3} is benzylic → **~2.3 ppm**."
```
