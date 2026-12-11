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
];
export const mechanismsForUnit = (unitId) => MECHANISMS.filter((m) => m.unit === unitId);
