---
unit: ch26
order: 4
slug: protecting-groups-and-peptide-synthesis
title: Protecting groups and peptide synthesis
summary: Protecting the amine with Boc or Fmoc, removing it with TFA or piperidine, and joining amino acids with DCC.
status: draft
updated: 2026-12-08
---

## Why protect the amine?

- To join two amino acids in the **right order**, one amine must be blocked. Otherwise the amino acid can react with itself.

| Group | Put on with | Take off with |
|---|---|---|
| **[[Boc]]** (*tert*-butoxycarbonyl) | **(Boc)<sub>2</sub>O** (Boc–O–Boc, an anhydride) | **TFA** (trifluoroacetic acid, CF<sub>3</sub>CO<sub>2</sub>H) |
| **[[Fmoc]]** (fluorenylmethoxycarbonyl) | **Fmoc–Cl** | **piperidine** (a 2° amine base) |

- Both turn the NH<sub>2</sub> into a **carbamate** (N–C(=O)–O–R), which is no longer nucleophilic.
- Boc comes off with **acid**, Fmoc with **base**.

```mol
alt: L-Alanine with (Boc)2O gives Boc-alanine: the nitrogen now carries H and a C(=O)–O–tert-butyl group, a carbamate. Trifluoroacetic acid removes the Boc group and gives back L-alanine.
caption: Boc on with (Boc)₂O, off with acid.
origin 0 0
at ar 0 0
from aa ar 330
from ac aa 30
from ao ac 90 "O"
bond ac=ao
from ax ac 330 "OH"
from an aa 270 "NH2"
bond aa>an
color an
origin 0 0
text 1.0 -2.4 "L-alanine" cap
arrow 2.8 0.3 4.6 0.3
text 3.6999999999999997 0.7 "(Boc)_{2}O" num
origin 5.4 0
at br 0 0
from ba br 330
from bc ba 30
from bo bc 90 "O"
bond bc=bo
from bx bc 330 "OH"
from bn ba 270 "N"
bond ba>bn
from bh bn 210 0.7 "H"
from bk bn 330
from bko bk 270 "O"
bond bk=bko
from bke bk 30 "O"
from bt bke 330
from bt1 bt 270
from bt2 bt 330
from bt3 bt 30
color bk bko bke
origin 0 0
text 6.4 -3.5 "Boc-Ala: the N is now a carbamate" cap
arrow 9.4 0.3 11.2 0.3
text 10.3 0.7 "TFA" num
text 10.3 -0.15000000000000002 "(CF_{3}CO_{2}H)" num
origin 12.0 0
at cr 0 0
from ca cr 330
from cc ca 30
from co cc 90 "O"
bond cc=co
from cx cc 330 "OH"
from cn ca 270 "NH2"
bond ca>cn
color cn
origin 0 0
text 13.0 -2.4 "L-alanine again" cap
```

```mol
alt: L-Alanine with Fmoc–Cl gives Fmoc-alanine. Piperidine removes the Fmoc group and gives back L-alanine.
caption: Fmoc on with Fmoc–Cl, off with base.
origin 0 0
at ar 0 0
from aa ar 330
from ac aa 30
from ao ac 90 "O"
bond ac=ao
from ax ac 330 "OH"
from an aa 270 "NH2"
bond aa>an
color an
origin 0 0
text 1.0 -2.4 "L-alanine" cap
arrow 2.8 0.3 4.6 0.3
text 3.6999999999999997 0.7 "Fmoc–Cl" num
origin 5.4 0
at br 0 0
from ba br 330
from bc ba 30
from bo bc 90 "O"
bond bc=bo
from bx bc 330 "OH"
from bn ba 270 "N"
bond ba>bn
from bh bn 210 0.7 "H"
from bf bn 330 0.9 "Fmoc"
color bf
origin 0 0
text 6.4 -2.7 "Fmoc-Ala" cap
arrow 8.6 0.3 10.6 0.3
text 9.6 0.7 "piperidine" num
text 9.6 -0.15000000000000002 "(base)" num
origin 11.4 0
at cr 0 0
from ca cr 330
from cc ca 30
from co cc 90 "O"
bond cc=co
from cx cc 330 "OH"
from cn ca 270 "NH2"
bond ca>cn
color cn
origin 0 0
text 12.4 -2.4 "L-alanine again" cap
```

## Joining amino acids with DCC

- **[[DCC]]** (dicyclohexylcarbodiimide, Cy–N=C=N–Cy) forms **amide bonds** under **mild** conditions.
- Couple a **N-protected** amino acid (free CO<sub>2</sub>H) with a **C-protected** one (free NH<sub>2</sub>, CO<sub>2</sub>H as an ester).
- Then remove the protecting groups, or keep adding amino acids one at a time.

```mol
alt: Boc-alanine, with a free CO2H, plus glycine ethyl ester, with a free NH2. DCC joins them into Boc-Ala-Gly-OEt: the alanine C=O is now bonded to the glycine N–H, a new amide bond, circled.
caption: Protected N + protected C + DCC → one new amide bond.
origin 0 0
at ar 0 0
from aa ar 330
from ac aa 30
from ao ac 90 "O"
bond ac=ao
from ax ac 330 "OH"
from an aa 270 "N"
bond aa>an
from ah an 210 0.7 "H"
from ab an 330 0.9 "Boc"
color ab
origin 0 0
text 1.0 -2.7 "Boc-Ala" cap
text 3.4 0.2 "+" bold
origin 4.6 0
at gn 0 0 "H2N"
from g1 gn 330
from g2 g1 30
from go g2 90 "O"
bond g2=go
from gx g2 330 "OEt"
color gn
origin 0 0
text 5.6 -1.2 "glycine ethyl ester" cap
arrow 7.9 0.3 9.6 0.3
text 8.75 0.7 "DCC" num
origin 10.2 0
at zr 0 0
from za zr 330
from zc za 30
from zo zc 90 "O"
bond zc=zo
from zn2 zc 330 "N"
from zh2 zn2 270 0.7 "H"
from zg1 zn2 30
from zg2 zg1 330
from zgo zg2 270 "O"
bond zg2=zgo
from zgx zg2 30 "OEt"
from zn za 270 "N"
bond za>zn
from znh zn 210 0.7 "H"
from znb zn 330 0.9 "Boc"
mark zc zn2
origin 0 0
text 12.2 -2.7 "Boc-Ala-Gly-OEt: new amide bond" cap
```

**Watch it step by step.** DCC activates the acid as an O-acylisourea, the amine adds to the C=O, and the urea leaves:

```widget
mechanism dcc-coupling
```

```quiz
- q: Which reagent removes a Boc protecting group?
  choices:
    - text: piperidine
      why: Piperidine, a base, removes Fmoc.
    - text: DCC
      why: DCC forms amide bonds. It doesn’t remove protecting groups.
    - text: TFA (trifluoroacetic acid)
      ok: true
      why: Right. Boc comes off with acid.
  steps:
    - "Boc: on with (Boc)_{2}O, **off with TFA** (acid)."
    - "Fmoc: on with Fmoc–Cl, off with piperidine (base)."
- q: What does DCC do in peptide synthesis?
  choices:
    - text: It activates a CO_{2}H so an amine can form an amide bond under mild conditions.
      ok: true
      why: Right. DCC turns the acid into an O-acylisourea, the amine adds, and dicyclohexylurea leaves.
    - text: It protects the amine as a carbamate.
      why: Boc and Fmoc do that.
    - text: It removes the Fmoc group.
      why: Piperidine removes Fmoc.
  steps:
    - "Couple an N-protected amino acid (free CO_{2}H) with a C-protected one (free NH_{2})."
    - "**DCC** forms the amide (peptide) bond."
```
