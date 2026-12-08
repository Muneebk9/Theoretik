/* Theoretik glossary: one definition per term, shared by every chapter.
   Mark a term in a section's Markdown with [[term]] or [[shown text|term]]; the section page then lists it
   under "Key terms" and shows the definition when the word is tapped. Keys are the term in lower case
   with spaces as hyphens (see termKey). Definitions may use <sub>, <sup>, <i>. Keep each to one or two lines. */
export const GLOSSARY = {
  'isomers': { term: 'Isomers', def: 'Different compounds with the same molecular formula.' },
  'constitutional-isomers': { term: 'Constitutional isomers', def: 'Isomers whose atoms are connected in a different order. Also called structural isomers.' },
  'stereoisomers': { term: 'Stereoisomers', def: 'Isomers with the same connectivity that differ only in how their atoms are arranged in space.' },
  'conformers': { term: 'Conformers', def: 'Stereoisomers that turn into each other just by rotating around single bonds. They are shapes of the same compound.' },
  'configurational-isomers': { term: 'Configurational isomers', def: 'Stereoisomers that can only be interconverted by breaking a bond. They are separate compounds.' },
  'enantiomers': { term: 'Enantiomers', def: 'Stereoisomers that are non-superimposable mirror images of each other.' },
  'diastereomers': { term: 'Diastereomers', def: 'Stereoisomers that are not mirror images of each other. They have different physical properties.' },
  'chiral': { term: 'Chiral', def: 'Not superimposable on its own mirror image.' },
  'achiral': { term: 'Achiral', def: 'Superimposable on its own mirror image.' },
  'stereocenter': { term: 'Stereocenter', def: 'An atom (usually carbon) bonded to four different groups. Also called a chiral center or stereogenic center.' },
  'meso-compound': { term: 'Meso compound', def: 'A compound that has stereocenters but is achiral, because an internal mirror plane makes one half the mirror image of the other.' },
  'cip-priority': { term: 'CIP priority', def: 'The 1–4 ranking of the groups on a stereocenter (or 1–2 on each alkene carbon) from the Cahn–Ingold–Prelog rules. Higher atomic number ranks higher.' },
  'r-configuration': { term: 'R', def: 'Groups 1 → 2 → 3 run clockwise when group 4 points away from you.' },
  's-configuration': { term: 'S', def: 'Groups 1 → 2 → 3 run counter-clockwise when group 4 points away from you.' },
  'plane-polarized-light': { term: 'Plane-polarized light', def: 'Light whose waves all vibrate in a single plane.' },
  'optically-active': { term: 'Optically active', def: 'Able to rotate the plane of plane-polarized light. Only chiral compounds (not racemic) are.' },
  'dextrorotatory': { term: 'Dextrorotatory (+)', def: 'Rotates plane-polarized light clockwise.' },
  'levorotatory': { term: 'Levorotatory (−)', def: 'Rotates plane-polarized light counter-clockwise.' },
  'racemic-mixture': { term: 'Racemic mixture', def: 'A 50 : 50 mixture of two enantiomers. Optically inactive. Written (±).' },
  'specific-rotation': { term: 'Specific rotation', def: '[α] = α ÷ (c × l): the observed rotation corrected for concentration (g/mL) and tube length (dm).' },
  'enantiomeric-excess': { term: 'Enantiomeric excess (ee)', def: '% major enantiomer − % minor enantiomer. 0% for racemic, 100% for a single enantiomer.' },
  'fischer-projection': { term: 'Fischer projection', def: 'A cross drawing of a stereocenter: horizontal bonds come toward you, vertical bonds go away.' },
  'erythro': { term: 'Erythro', def: 'In a Fischer projection, similar groups on two neighboring stereocenters are on the same side.' },
  'threo': { term: 'Threo', def: 'In a Fischer projection, similar groups on two neighboring stereocenters are on opposite sides.' },
  'summit': { term: 'Summit', def: 'A peak of a zigzag chain. A wedge there goes to the right in the Fischer projection.' },
  'valley': { term: 'Valley', def: 'A low point of a zigzag chain. A wedge there goes to the left in the Fischer projection.' },
  'e-alkene': { term: 'E', def: 'The two higher-priority groups of an alkene are on opposite sides (German <i>entgegen</i>).' },
  'z-alkene': { term: 'Z', def: 'The two higher-priority groups of an alkene are on the same side (German <i>zusammen</i>).' },
  'bredts-rule': { term: 'Bredt’s rule', def: 'A bridgehead carbon of a small bicyclic ring can’t be part of a double bond.' },
};
export const termKey = (s) => String(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
