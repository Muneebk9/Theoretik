---
unit: ch3
hook:
  title: Vinegar and baking soda
  text: Pour vinegar on baking soda and it fizzes. Acetic acid (pKa ≈ 5) hands its H⁺ to bicarbonate, making carbonic acid (pKa ≈ 6.4), which falls apart into CO₂ gas and water. The reaction runs because it makes the weaker acid, the rule at the heart of this chapter.
  mol: |
    alt: Acetic acid plus bicarbonate ion gives acetate ion plus carbonic acid, which falls apart into carbon dioxide and water.
    at c 0 0
    from me c 210
    from o c 90 "O"
    bond c=o
    from oh c 330 "OH"
    color oh red
    text 0.2 -1.5 "acetic acid" cap
    text 0.2 -2.0 "pKa ≈ 5" cap
    text 2.5 0 "+ HCO_{3}^{−}"
    arrow 3.8 0 5.0 0 eq
    origin 6.4 0
    at c2 0 0
    from me2 c2 210
    from o3 c2 90 "O"
    bond c2=o3
    from om c2 330 "O"
    charge om - 30
    text 0.2 -1.5 "acetate" cap
    text 2.3 0 "+"
    text 3.6 0 "H_{2}CO_{3}"
    text 3.6 -1.5 "pKa ≈ 6.4" cap
    text 3.6 -2.0 "→ CO_{2} + H_{2}O" cap
goals:
  - Label any reactant as a Lewis acid or base, a nucleophile or an electrophile.
  - Draw curved arrows for an acid–base reaction, from the lone pair to the H and from the bond to the atom.
  - Recall the key pKa values and use them to predict which way an equilibrium lies.
  - Rank acids by the element, inductive, resonance and hybridization effects.
  - Pick a base and a solvent that will not level each other.
status: draft
updated: 2026-12-11
---

- **Lewis:** acid = electron-pair **acceptor** (empty orbital), base = electron-pair **donor** (lone pair). Nucleophiles are electron-rich, electrophiles electron-poor. [Lewis acids and bases](/learn/oc1/ch3/lewis-acids-and-bases/)
- **Arrows:** start at the lone pair (or bond), end at the atom being attacked. If that atom already has an octet, a bond must leave at the same time.
- **Brønsted:** acid = H⁺ donor, base = H⁺ acceptor. Lower pKa = stronger acid = weaker conjugate base. [Brønsted acids, bases and pKa](/learn/oc1/ch3/bronsted-acids-and-pka/)
- **Equilibrium favors the weaker acid** (higher pKa). Keq = 10<sup>(pKa of product acid − pKa of starting acid)</sup>.
- **What makes an acid strong:** anything that stabilizes the conjugate base. [What makes an acid strong](/learn/oc1/ch3/what-makes-an-acid-strong/)

| Effect | More acidic when… |
|---|---|
| Element | A is more electronegative (across a row) or bigger (down a column) |
| Inductive | electron-withdrawing groups sit close to the − charge |
| Resonance | the − charge spreads over more atoms |
| Hybridization | the lone pair has more s character (sp > sp² > sp³) |

- **Leveling:** a base can't survive in a solvent more acidic than its own conjugate acid. NaNH<sub>2</sub> in water just becomes NaOH + NH<sub>3</sub>.

| Memorize | pKa |
|---|---|
| carboxylic acid | ≈ 5 |
| phenol | 10 |
| water / alcohol | 15.7 / 16 |
| carbonyl α-H | 18–20 |
| terminal alkyne | 25 |
| amine N–H | 36–38 |
| alkene / alkane | 44 / 50 |
