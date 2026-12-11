/* Built mechanism animations. Each one is the shared engine (public/mechanisms/engine/)
   plus one data file (public/mechanisms/engine/data/<data>.js). To add one, follow
   docs/ADDING_A_MECHANISM.md, then add an entry here: it appears on /mechanisms/, on its
   unit's lesson page, in the homepage unit panel and in search. Also add its reactant → product drawing to
   src/data/mechanism-schemes.js (the card on /mechanisms/ and chapter pages); `keywords` feed the /mechanisms/ search box. */
export const MECHANISMS = [
  { slug: 'sn2', data: 'sn2', unit: 'ch7', name: 'SN2', nameHtml: 'S<sub>N</sub>2',
    title: 'SN2: bimolecular nucleophilic substitution',
    summary: 'Cyanide attacks (R)-2-bromobutane from the back side in one step, inverting the stereocenter.',
    keywords: ['substitution', 'nucleophile', 'backside attack', 'inversion', 'nitrile', 'alkyl halide', 'concerted'] },
  { slug: 'sn1-ring', data: 'sn1-ring', unit: 'ch7', name: 'SN1', nameHtml: 'S<sub>N</sub>1',
    title: 'SN1 on a ring: solvolysis of a 3° bromide',
    summary: '1-Bromo-1-methylcyclohexane ionizes to a flat carbocation, water attacks, then a proton is lost.',
    keywords: ['substitution', 'solvolysis', 'carbocation', 'alcohol', 'tertiary', 'alkyl halide'] },
  { slug: 'e2', data: 'e2', unit: 'ch7', name: 'E2', nameHtml: 'E2',
    title: 'E2: bimolecular elimination',
    summary: 'Ethoxide removes an anti-periplanar β-hydrogen from tert-butyl bromide as bromide leaves.',
    keywords: ['elimination', 'alkene', 'dehydrohalogenation', 'strong base', 'anti-periplanar', 'alkyl halide', 'concerted'] },
  { slug: 'e1', data: 'e1', unit: 'ch7', name: 'E1', nameHtml: 'E1',
    title: 'E1: unimolecular elimination',
    summary: 'The 3° bromide ionizes first, then water removes a β-hydrogen to give 1-methylcyclohexene.',
    keywords: ['elimination', 'alkene', 'carbocation', 'Zaitsev', 'tertiary', 'alkyl halide'] },
  { slug: 'hbr-addition', data: 'hbr-addition', unit: 'ch8', name: 'HBr addition', nameHtml: 'HBr addition',
    title: 'Adding HBr to an alkene (Markovnikov)',
    summary: 'The π bond takes a proton to make the more stable 3° carbocation, then bromide bonds to it.',
    keywords: ['alkene', 'addition', 'electrophilic addition', 'Markovnikov', 'carbocation', 'hydrohalogenation', 'H-X', 'alkyl halide'] },
  { slug: 'br2-addition', data: 'br2-addition', unit: 'ch8', name: 'Br2 addition', nameHtml: 'Br<sub>2</sub> addition',
    title: 'Adding Br2 to an alkene: the bromonium ion',
    summary: 'Br2 makes a three-membered bromonium ion on one face; bromide opens it from the other face, giving the trans dibromide.',
    keywords: ['alkene', 'addition', 'halogenation', 'bromonium', 'anti addition', 'trans', 'vicinal dihalide', 'bromine', 'halohydrin'] },
  { slug: 'hydroboration', data: 'hydroboration', unit: 'ch8', name: 'Hydroboration–oxidation', nameHtml: 'Hydroboration–oxidation',
    title: 'Hydroboration–oxidation: H and B add together',
    summary: 'H and B add to the same face in one concerted step, B on the less substituted carbon; oxidation swaps B for OH with retention.',
    keywords: ['alkene', 'addition', 'hydration', 'borane', 'BH3', 'anti-Markovnikov', 'syn addition', 'alcohol', 'H2O2', 'concerted', '9-BBN'] },
];
export const mechanismsForUnit = (unitId) => MECHANISMS.filter((m) => m.unit === unitId);
