---
unit: ch26
order: 3
slug: making-amino-acids
title: Making amino acids
summary: Amino acids from α-bromo acids, from diethyl acetamidomalonate, by the Strecker synthesis, and by enantioselective hydrogenation.
status: draft
updated: 2026-12-08
---

## From α-bromo acids (S<sub>N</sub>2 with NH<sub>3</sub>)

- Make the α-bromo acid first: **1. Br<sub>2</sub>, PBr<sub>3</sub>, 2. H<sub>2</sub>O** (Ch 21).
- Then **NH<sub>3</sub> (excess)** replaces Br by **S<sub>N</sub>2** → amino acid.
- Racemic starting material → **racemic** product.

```mol
alt: 3-Methylbutanoic acid with bromine and PBr3, then water, gives 2-bromo-3-methylbutanoic acid. Excess ammonia replaces the bromine by SN2, giving valine as a racemic mixture.
caption: Br on the α-carbon, then NH₃ swaps it for NH₂.
origin 0 0
at am1 0 0.5
from ar am1 330
from am2 ar 270
from aa ar 30
from ac aa 330
from ao ac 270 "O"
bond ac=ao
from ax ac 30 "OH"
origin 0 0
text 1.7 -1.9 "3-methylbutanoic acid" cap
arrow 4.4 0.2 6.6 0.2
text 5.5 0.6000000000000001 "1. Br_{2}, PBr_{3}" num
text 5.5 -0.25 "2. H_{2}O" num
origin 7.2 0
at bm1 0 0.5
from br bm1 330
from bm2 br 270
from ba br 30
from bc ba 330
from bo bc 270 "O"
bond bc=bo
from bx bc 30 "OH"
from bn ba 90 "Br"
color bn
origin 0 0
text 8.9 -1.9 "2-bromo-3-methylbutanoic acid" cap
arrow 11.6 0.2 13.8 0.2
text 12.7 0.6000000000000001 "NH_{3} (excess)" num
text 12.7 -0.25 "S_{N}2" num
origin 14.4 0
at cm1 0 0.5
from cr cm1 330
from cm2 cr 270
from ca cr 30
from cc ca 330
from co cc 270 "O"
bond cc=co
from cx cc 30 "OH"
from cn ca 90 "NH2"
color cn
origin 0 0
text 16.1 -1.9 "valine (racemic)" cap
```

## From diethyl acetamidomalonate

- Works like the **[[malonic ester synthesis]]** (Ch 21): **alkylation + decarboxylation**.
  1. **NaOEt**, then **R–X** → puts the side chain R on the central carbon (S<sub>N</sub>2).
  2. **H<sub>3</sub>O<sup>+</sup>, heat** → hydrolyzes both esters **and** the amide, then **decarboxylates**.
- Product: the amino acid (racemic), with NH<sub>3</sub><sup>+</sup> under acid.

```mol
alt: Diethyl acetamidomalonate, a central carbon carrying two CO2Et groups and an NH–acetyl group. Sodium ethoxide then benzyl bromide puts a benzyl group, R, on the central carbon. Aqueous acid and heat remove both esters, the acetyl group and one CO2 (as CO2 and ethanol), giving phenylalanine.
caption: The side chain comes from R–X.
origin 2.4 0
at c 0 0
from l c 150
from lo l 90 "O"
bond l=lo
from le l 210 "Et{O}"
from r c 30
from ro r 90 "O"
bond r=ro
from re r 330 "OEt"
from n c 270 "N"
from nh n 180 0.7 "H"
from na n 330
from nao na 270 "O"
bond na=nao
from nam na 30
origin 0 0
text 2.4 -3.2 "diethyl acetamidomalonate" cap
arrow 5.3 0 7.7 0
text 6.5 0.4 "1. NaOEt" num
text 6.5 -0.45 "2. PhCH_{2}Br" num
origin 10.2 0
at d 0 0
from l2 d 150
from lo2 l2 90 "O"
bond l2=lo2
from le2 l2 210 "Et{O}"
from r2 d 30
from ro2 r2 90 "O"
bond r2=ro2
from re2 r2 330 "OEt"
from n2 d 270 "N"
from nh2 n2 180 0.7 "H"
from na2 n2 330
from nao2 na2 270 "O"
bond na2=nao2
from nam2 na2 30
from db d 90 0.8 "R"
color db
origin 0 0
text 10.2 -3.2 "alkylated: R = CH_{2}Ph (S_{N}2)" cap
arrow 13.1 0 15.3 0
text 14.2 0.4 "H_{3}O^{+}, heat" num
text 14.2 -0.45 "− 2 EtOH, − CO_{2}" num
origin 16.5 0
at a1 0 0 "Ph"
from a2 a1 330
from a3 a2 30
from an a3 90 "NH3"
charge an + 180
from a4 a3 330
from ao a4 270 "O"
bond a4=ao
from ax a4 30 "OH"
color an
origin 0 0
text 18.2 -2.0 "phenylalanine (racemic)" cap
```

## Strecker synthesis

- The [[Strecker synthesis]] turns an **aldehyde** into an **amino acid**. The aldehyde's R becomes the side chain.
  1. **NH<sub>3</sub>·HCl, NaCN** → **α-aminonitrile** (NH<sub>2</sub> and CN on the old C=O carbon).
  2. **H<sub>3</sub>O<sup>+</sup>** → the C≡N hydrolyzes to **CO<sub>2</sub>H**.

```mol
alt: Acetaldehyde with NH3·HCl and sodium cyanide gives an alpha-aminonitrile: the old carbonyl carbon now carries NH2 and C≡N. Aqueous acid hydrolyzes the nitrile to CO2H, giving alanine as a racemic mixture.
caption: Aldehyde + NH₃ + CN⁻, then hydrolysis.
origin 0 0
at a1 0 0
from a2 a1 30
from ao a2 90 "O"
bond a2=ao
from ah a2 330 0.8 "H"
origin 0 0
text 0.8 -1.0 "acetaldehyde" cap
arrow 2.2 0.3 4.6 0.3
text 3.4 0.7 "1. NH_{3}·HCl" num
text 3.4 -0.15000000000000002 "NaCN" num
origin 5.2 0
at b1 0 0
from b2 b1 30
from bn b2 90 "NH2"
from b3 b2 330
from bq b3 330 0.8 "N"
bond b3#bq
color bn bq
origin 0 0
text 6.2 -1.4 "α-aminonitrile" cap
arrow 8.0 0.3 10.0 0.3
text 9.0 0.7 "2. H_{3}O^{+}" num
origin 10.6 0
at c1 0 0
from c2 c1 30
from cn c2 90 "NH2"
from c3 c2 330
from co c3 270 "O"
bond c3=co
from cx c3 30 "OH"
color cn
origin 0 0
text 11.8 -1.9 "alanine (racemic)" cap
```

## Enantioselective synthesis of L-amino acids

- The methods above give **racemic** products. To get only the **L** amino acid, hydrogenate an **[[enamide]]** with a **chiral catalyst**:
  1. **H<sub>2</sub>, chiral catalyst** = **(*R*)-(+)-Ru(BINAP)Cl<sub>2</sub>** → H<sub>2</sub> adds to **one face** of the C=C.
  2. **H<sub>3</sub>O<sup>+</sup>** → removes the acetyl group → **L-amino acid**.

```mol
alt: An enamide: Ph–CH=C bearing an NH–acetyl group and a CO2H. Hydrogen with a chiral ruthenium catalyst gives N-acetylphenylalanine as one enantiomer, S, with the nitrogen on a dash. Aqueous acid removes the acetyl group, giving L-phenylalanine with NH3+.
caption: The chiral catalyst picks one face, so one enantiomer forms.
origin 0 0
at a1 0 0 "Ph"
from a2 a1 330
from a3 a2 30
bond a2=a3
from an a3 90 "N"
from ah an 150 0.7 "H"
from ak an 30
from ako ak 90 "O"
bond ak=ako
from akm ak 330
from a4 a3 330
from ao a4 270 "O"
bond a4=ao
from ax a4 30 "OH"
origin 0 0
text 1.7 -2.2 "enamide" cap
arrow 4.4 0.3 7.6 0.3
text 6.0 0.7 "H_{2}" num
text 6.0 -0.15000000000000002 "chiral Ru catalyst" num
origin 8.2 0
at b1 0 0 "Ph"
from b2 b1 330
from b3 b2 30
from bn b3 90 "N"
bond b3:bn
from bh bn 150 0.7 "H"
from bk bn 30
from bko bk 90 "O"
bond bk=bko
from bkm bk 330
from b4 b3 330
from bo b4 270 "O"
bond b4=bo
from bx b4 30 "OH"
origin 0 0
text 9.9 -2.2 "one enantiomer (S)" cap
arrow 12.6 0.3 14.2 0.3
text 13.399999999999999 0.7 "H_{3}O^{+}" num
origin 14.8 0
at c1 0 0 "Ph"
from c2 c1 330
from c3 c2 30
from cn c3 90 "NH3"
bond c3:cn
charge cn + 180
from c4 c3 330
from co c4 270 "O"
bond c4=co
from cx c4 30 "OH"
color cn
origin 0 0
text 16.5 -2.2 "L-phenylalanine" cap
```

```quiz
- q: Which aldehyde gives alanine (side chain CH_{3}) in a Strecker synthesis?
  choices:
    - text: formaldehyde, HCHO
      why: Its R group is H, so it gives glycine.
    - text: acetaldehyde, CH_{3}CHO
      ok: true
      why: Right. The aldehyde’s R group becomes the side chain, and here R = CH_{3}.
    - text: propanal, CH_{3}CH_{2}CHO
      why: Its R group is ethyl, so it gives 2-aminobutanoic acid.
  steps:
    - "Strecker: R–CHO → R–CH(NH_{2})–CO_{2}H. R becomes the side chain."
    - "Side chain CH_{3} → **acetaldehyde**."
- q: Which method gives only the L-amino acid instead of a racemic mixture?
  choices:
    - text: α-bromo acid + excess NH_{3}
      why: A racemic α-bromo acid gives a racemic amino acid.
    - text: Strecker synthesis
      why: CN^{−} adds to either face of the imine, so it gives a racemic product.
    - text: hydrogenating an enamide with H_{2} and a chiral Ru(BINAP) catalyst
      ok: true
      why: Right. The chiral catalyst adds H_{2} to one face of the C=C, so one enantiomer forms.
  steps:
    - "α-Bromo acid, acetamidomalonate and Strecker routes are **racemic**."
    - "Only the **chiral catalyst** route is enantioselective."
```
