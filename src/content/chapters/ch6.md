---
unit: ch6
hook:
  title: Why the stove needs a spark
  text: Burning methane (natural gas) releases 890 kJ per mole, so the reaction is hugely favored. Yet gas can flow from a stove for hours without catching fire until a spark gets it over its activation energy. Favored and fast are two different questions, and this chapter teaches you to answer both.
  mol: |
    alt: Methane plus two oxygen molecules gives carbon dioxide plus two water molecules, releasing 890 kilojoules per mole.
    at c 0 0 "CH4"
    text 1.55 0 "+  2 O_{2}"
    arrow 2.8 0 4.2 0
    text 3.5 0.45 "spark" num
    text 3.5 -0.9 "ΔH° = −890 kJ/mol" cap
    at o1 4.9 0 "O"
    from c2 o1 0 "C"
    from o2 c2 0 "O"
    bond o1=c2 c2=o2
    text 8.1 0 "+  2 H_{2}O"
goals:
  - Name a reaction as substitution, elimination or addition, and spot the nucleophile, electrophile and leaving group.
  - Tell SN1 from SN2 and E1 from E2 by their steps and rate equations.
  - "Read an energy diagram: transition states, intermediates, activation energy and the rate-determining step."
  - Draw full and fishhook arrows for heterolytic and homolytic bond breaking.
  - Use ΔH°, ΔS° and ΔG° to decide whether a reaction is favored, and the Hammond postulate to picture its transition state.
status: draft
updated: 2026-12-11
---

- **Three reaction types:** substitution (swap a group), elimination (lose atoms, gain a π bond), addition (π bond → two σ bonds). [Types of reactions](/learn/oc1/ch6/types-of-reactions/)
- **Two-step (through a carbocation):** S<sub>N</sub>1 and E1, rate = k[electrophile]. **One-step:** S<sub>N</sub>2, rate = k[electrophile][nucleophile]; E2, rate = k[electrophile][base].
- **Energy diagrams:** one hump per step. The highest transition state is the rate-determining step; only species in it appear in the rate equation.
- **Bond breaking:** homolytic = one electron each (fishhooks, radicals); heterolytic = both electrons to the more electronegative atom (full arrow, ions). [Bond breaking and arrow pushing](/learn/oc1/ch6/bond-breaking-and-arrow-pushing/)
- **Carbocations and radicals** are both sp² and both follow 3° > 2° > 1° > methyl (hyperconjugation).
- **Thermodynamics:** ΔH° = BDE(broken) − BDE(formed); ΔG° = ΔH° − TΔS°. ΔG° &lt; 0 is favored, but E<sub>a</sub> sets the speed. Catalysts lower E<sub>a</sub> and leave ΔG° alone. [Thermodynamics](/learn/oc1/ch6/thermodynamics-of-reactions/)
- **Hammond postulate:** a transition state looks like the species nearest it in energy. Uphill step → late TS that looks like the product.

| | ΔS° &gt; 0 | ΔS° &lt; 0 |
|---|---|---|
| Molecules | 1 → 2 | 2 → 1 |
| Rings | ring opens | ring closes |
