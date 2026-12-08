/* Theoretik course data: the single source for the homepage map, lesson pages, search and sitemap.
   Unit order follows MONEY's lecture schedules. Ch 12, 13 and 16 appear in both courses as the SAME
   unit (shared progress, saves and notes, keyed by chapter id).
   Orgo I Ch 1-11 key concepts are a draft (draft:true) until confirmed.
   `c` = key concepts (may contain <sub>/<sup> HTML). */
export const UNITS={
  ch1:{ch:1,t:'Review of General Chemistry',s:'Electrons, bonds and molecular properties, reviewed from general chemistry.',
     c:['Atomic orbitals and the filling rules','Hybridization (sp³, sp², sp), σ and π bonds','Lewis structures, degree of unsaturation and formal charge','Molecular shapes and VSEPR','Electronegativity, polarity and intermolecular forces']},
  ch2:{ch:2,t:'Molecular Representations',s:'Reading and drawing molecules the way organic chemists do, and moving electrons with curved arrows.',
     c:['Lewis, condensed and bond-line structures','Hidden hydrogens, charges and carbocation stability','Resonance patterns, curved arrows and the major contributor','Functional groups']},
  ch3:{ch:3,t:'Acids and Bases',s:'Predicting acidity from structure and using pKa to decide which way an equilibrium lies.',
     c:['Lewis acids and bases, nucleophiles and electrophiles','Brønsted acids and bases, conjugate pairs','pKa values and the position of equilibrium','Element, inductive, resonance and hybridization effects','The leveling effect']},
  ch4:{ch:4,t:'Alkanes and Cycloalkanes',s:'Naming saturated hydrocarbons and analyzing their conformations and ring strain.',
     c:['Alkanes, cycloalkanes and isomers','Naming alkanes (IUPAC)','Conformations and Newman projections','Cyclohexane chair conformations','Stability, heat of combustion and ring strain']},
  ch5:{ch:5,t:'Stereoisomerism',s:'Chirality, configuration and the relationships between stereoisomers.',
     c:['Types of isomers: constitutional, conformers, configurational','Chirality, stereocenters and meso compounds','Cahn–Ingold–Prelog rules and R/S','Enantiomers vs. diastereomers','Optical activity and enantiomeric excess','Fischer projections, erythro and threo','E/Z naming of alkenes']},
  ch6:{ch:6,t:'Chemical Reactivity and Mechanisms',s:'The thermodynamics, kinetics and arrow-pushing patterns behind every mechanism.',draft:true,
     c:['Enthalpy, entropy and Gibbs free energy','Energy diagrams, transition states and intermediates','Nucleophiles and electrophiles','Arrow-pushing patterns','Carbocation stability and rearrangements']},
  ch7:{ch:7,t:'Alkyl Halides',s:'Substitution and elimination at sp³ carbon, and how to predict which one wins.',draft:true,
     c:['S<sub>N</sub>2: backside attack and inversion','S<sub>N</sub>1: carbocations and racemization','Leaving groups and solvent effects','E2 and the anti-periplanar requirement','E1, Zaitsev vs. Hofmann products','Substitution vs. elimination']},
  ch8:{ch:8,t:'Addition Reactions of Alkenes',s:'The main families of addition across a C=C double bond.',draft:true,
     c:['Hydrohalogenation and Markovnikov regiochemistry','Acid-catalyzed hydration and oxymercuration–demercuration','Hydroboration–oxidation','Halogenation and halohydrin formation','Epoxidation, dihydroxylation and ozonolysis','Catalytic hydrogenation']},
  ch9:{ch:9,t:'Reactions of Alkynes',s:'Acidity of terminal alkynes and the reactions that add to or reduce the triple bond.',draft:true,
     c:['Terminal alkyne acidity and acetylide alkylation','Reduction: Lindlar catalyst vs. Na/NH₃','Hydration and keto–enol tautomerism','Halogenation and ozonolysis']},
  ch10:{ch:10,t:'Radical Reactions',s:'Radical stability and selectivity in halogenation and anti-Markovnikov addition.',draft:true,
     c:['Radical structure and stability','Halogenation selectivity: chlorination vs. bromination','Allylic bromination with NBS','Radical addition of HBr (with peroxides)']},
  ch11:{ch:11,t:'Synthesis',s:'Putting reactions together: changing functional groups, building carbon skeletons, working backwards.',draft:true,
     c:['Functional group interconversion','Forming and breaking C–C bonds','Retrosynthetic analysis']},
  ch12:{ch:12,t:'Alcohols and Phenols',s:'Making alcohols, protecting them, converting them to leaving groups and oxidizing them.',
     c:['Synthesis of alcohols from alkenes','Synthesis of alcohols from carbonyls (ketones, aldehydes, esters)','Selectivity of hydride reagents','Grignard reagents: synthesis and reactivity','Protecting groups for alcohols and their deprotection','Converting alcohols into halides and good leaving groups','Oxidation of alcohols (selective and non-selective)']},
  ch13:{ch:13,t:'Ethers, Epoxides, Thiols, Sulfides',s:'Making and cleaving ethers, opening epoxides, and the sulfur analogs.',
     c:['Synthesis of ethers (Williamson, oxymercuration, hydration)','Mechanism of ether cleavage','Synthesis of epoxides (mCPBA, via halohydrins, Sharpless)','Epoxide ring opening: regioselectivity under basic vs. acidic conditions','Thiol synthesis','Oxidation of thiols']},
  ch14:{ch:14,t:'Infrared Spectroscopy and Mass Spectrometry',s:'Reading functional groups from IR and molecular formulas from mass spectra.',
     c:['Basics of IR spectroscopy','Basics of mass spectrometry','EI vs. ESI','M⁺, (M+1)⁺ and (M+2)⁺ peaks','Known fragmentation patterns','Identifying bromine and chlorine','The nitrogen rule']},
  ch15:{ch:15,t:'NMR Spectroscopy',s:'Solving structures from proton and carbon NMR.',
     c:['Basics of proton (¹H) NMR','Number of signals in a molecule','Multiplicity, integration and chemical shift (ppm)','Analyzing a spectrum and predicting one from a structure','Basics of carbon (¹³C) NMR','Broadband decoupling','DEPT-90 and DEPT-135']},
  ch16:{ch:16,t:'Conjugated Pi Systems and Pericyclic Reactions',s:'Conjugated dienes, the Diels–Alder reaction and other pericyclic reactions.',
     c:['Dienes in addition reactions: 1,2- vs. 1,4-addition','Diels–Alder reaction: its 4 rules, endo vs. exo products','Electrocyclic reactions and the Woodward–Hoffmann rules','Laulhé thumb rule','Sigmatropic rearrangements']},
  ch17:{ch:17,t:'Aromatic Compounds',s:'What makes a ring aromatic, naming benzene derivatives, and benzylic reactivity.',
     c:['The concept of aromaticity','Hückel’s rule','Aromatic, antiaromatic and nonaromatic','Drawing (and understanding) a Frost circle','Nomenclature of benzene derivatives (ortho, meta, para; common names)','Reactions at benzylic positions (oxidations and brominations)','Birch reduction']},
  ch18:{ch:18,t:'Aromatic Substitution Reactions',s:'Electrophilic and nucleophilic substitution on aromatic rings, and directing effects.',
     c:['General mechanism of electrophilic aromatic substitution (EAS)','The electrophile in halogenation, sulfonation and nitration','Activated vs. deactivated rings','Ortho/para vs. meta directors','Activating and deactivating substituents','Predicting where the next substituent adds','Planning syntheses of polysubstituted rings','Nucleophilic aromatic substitution (S<sub>N</sub>Ar)','Benzyne: structure and formation','Aryl diazonium salts and their reactions']},
  ch19:{ch:19,t:'Aldehydes and Ketones',s:'Nucleophilic addition to the carbonyl group and what it makes possible.',
     c:['IUPAC and common nomenclature','Alcohols formed from aldehydes and ketones','Nucleophilic attack under acidic and basic conditions','Carbon, hydrogen, nitrogen, oxygen and sulfur nucleophiles','Acid-catalyzed hydration mechanism','Acetals from alcohols and diols','Acetals as protecting groups','Imines and enamines','Wittig reaction and preparing the Wittig reagent','Wolff–Kishner reduction','Baeyer–Villiger oxidation','Aldehydes and ketones in IR, ¹H NMR and ¹³C NMR']},
  ch20:{ch:20,t:'Carboxylic Acids and Their Derivatives',s:'Nucleophilic acyl substitution across acids, acid halides, anhydrides, esters, amides and nitriles.',
     c:['IUPAC and common nomenclature','Acidity: resonance and induction','Carboxylic acids from nitriles and Grignard reagents','Reducing acids and their derivatives','Preparing acid halides, anhydrides, esters, amides and nitriles','Relative reactivity of acid derivatives','Mechanism of nucleophilic acyl substitution','Predicting nucleophilic acyl substitution outcomes','Synthesis from simple starting materials','Acids and derivatives in IR, ¹H NMR and ¹³C NMR']},
  ch21:{ch:21,t:'Alpha Carbon Functionalization',s:'Enols and enolates, and the reactions that build bonds at the α-carbon.',
     c:['Acid- and base-catalyzed tautomerization','Enolates of aldehydes, ketones and acid derivatives','Choosing a base to form an enolate','Alpha substitution mechanism','Alpha halogenation and the haloform reaction','Aldol reaction: conditions, mechanism, product','Direct alkylation of aldehydes, ketones and esters','Malonic ester synthesis','Acetoacetic ester synthesis','Aldol addition vs. aldol condensation','Claisen condensation: intramolecular and crossed','Stork enamine synthesis','Conjugate (Michael) addition: 1,2- vs. 1,4-','Good Michael donors']},
  ch22:{ch:22,t:'Amines',s:'Structure, basicity, synthesis and reactions of amines.',
     c:['Classifying amines by substitution','Basicity compared with other bases','Physical properties and structure','Methods of amine preparation','Exhaustive alkylation of ammonia','Gabriel synthesis of primary amines','Primary, secondary and tertiary amines by reaction conditions','Reductive amination','Substituted aromatics via diazonium salts','Azo coupling','Amines in IR spectra']},
  ch23:{ch:23,t:'Introduction to Organometallic Compounds',s:'Organolithium, cuprate and Grignard reagents, carbenes and cyclopropanes.',
     c:['Organolithium, organocuprate and Grignard reagents','Using protecting groups','Coupling cuprates with alkyl halides (Corey–House)','Carbenes: preparation and structure','Simmons–Smith cyclopropanation']},
  ch24:{ch:24,t:'Carbohydrates',s:'Learning outcomes for this chapter haven’t been added yet.',c:[]},
  ch25:{ch:25,t:'Polymers',s:'Learning outcomes for this chapter haven’t been added yet.',c:[]},
  ch26:{ch:26,t:'Amino Acids, Peptides and Proteins',s:'Amino acid structure, protein structure, and making amino acids and peptides.',
     c:['Amino acids: configuration, zwitterions, peptides','Protein structure: primary, secondary, tertiary, quaternary','Synthesis of amino acids (α-bromo acids, amidomalonate, Strecker, asymmetric hydrogenation)','Amine protecting groups: Boc and Fmoc','Peptide coupling with DCC']}
};
Object.keys(UNITS).forEach((id) => { UNITS[id].id = id; });

export const COURSE_ORDER = {
  oc1: ['ch1','ch2','ch3','ch4','ch5','ch6','ch7','ch8','ch9','ch10','ch11','ch12','ch13','ch16'],
  oc2: ['ch12','ch13','ch16','ch14','ch15','ch17','ch18','ch19','ch20','ch21','ch22','ch23','ch24','ch25','ch26'],
};
export const COURSE_META = {
  oc1: { id: 'oc1', name: 'Organic Chemistry I', short: 'Orgo I', roman: 'I' },
  oc2: { id: 'oc2', name: 'Organic Chemistry II', short: 'Orgo II', roman: 'II' },
};
export function courseUnits(cid) { return COURSE_ORDER[cid].map((id) => UNITS[id]); }
export function unitPath(cid, unitId) { return `/learn/${cid}/${unitId}/`; }
/* plain text from concept HTML, for meta descriptions and search */
export function plain(html) { return String(html).replace(/<[^>]+>/g, ''); }
