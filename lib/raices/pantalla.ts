// Generado por scripts/importar-raices.mjs desde hometest-app/src/screens/KnowYourRootsScreen.tsx (commit 0d0a21d).
// No editar a mano: se sobrescribe al volver a importar.
// Solo las preguntas y sus opciones, sin React ni los pasos del cuestionario.
/* eslint-disable */

import { AgeBand, AshkenaziAnswer, KnownGene, RelationId, TriageId, YesNo } from './familyHistory';

export type TriageStep = TriageId | 'ashkenazi';

// `who`: la pregunta va de familiares, así que se aclara quién cuenta. Son los mismos que se pueden
// elegir después en "¿Quién tuvo cáncer?" (RELATION_GROUPS): el PAT, el FHAT y el Manchester piden
// el parentesco y el lado de la familia, por eso aquí basta con un sí/no y el quién va después.
export const TRIAGE: { id: TriageStep; title: string; hint?: string; icon: string; who?: boolean }[] = [
  { id: 'breast', title: 'Has anyone in your family had breast cancer?', hint: 'Women and men.', icon: 'ribbon', who: true },
  { id: 'ovarian', title: 'Has anyone in your family had ovarian cancer?', hint: 'Including cancer of the fallopian tubes or the peritoneum.', icon: 'flower-outline', who: true },
  {
    id: 'bowel',
    title: 'Has anyone in your family had bowel or womb cancer?',
    hint: 'Colorectal or endometrial cancer. Also cancer of the small intestine, the stomach, or the kidney pelvis or ureter.',
    icon: 'stomach',
    who: true,
  },
  { id: 'pancreas_prostate', title: 'Has anyone in your family had pancreatic or prostate cancer?', icon: 'account-group-outline', who: true },
  {
    id: 'variant',
    title: 'Has a relative had a genetic test that found a change linked to cancer?',
    hint: 'For example in BRCA1, BRCA2 or a Lynch syndrome gene.',
    icon: 'dna',
    who: true,
  },
  { id: 'ashkenazi', title: 'Is any of your family of Ashkenazi Jewish origin?', hint: 'Some inherited changes are more common in this ancestry.', icon: 'earth' },
  { id: 'self_cancer', title: 'Have you yourself ever had cancer?', hint: 'Any cancer, even if it was a long time ago.', icon: 'account-outline' },
  {
    id: 'heart_early',
    title: 'Did a parent, brother, sister or child have heart disease or a stroke young?',
    hint: 'A heart attack, a stent or bypass, or a stroke before 55 in men or before 65 in women.',
    icon: 'heart-pulse',
  },
  {
    id: 'cholesterol',
    title: 'Does very high cholesterol run in your family?',
    hint: 'Your parents, brothers, sisters or children, or your grandparents, aunts or uncles. For example, someone told they have familial hypercholesterolaemia.',
    icon: 'water-outline',
  },
  {
    // "Antes de los 50": el antecedente familiar de la AHA (muerte súbita prematura por el corazón)
    id: 'sudden_death',
    title: 'Did a relative die suddenly at a young age, without a clear cause?',
    hint: 'Before 50, for example while sleeping or doing sport. Parents, brothers and sisters, children, grandparents, aunts, uncles or first cousins.',
    icon: 'heart-flash',
  },
];

export const YES_NO: { id: YesNo; label: string }[] = [
  { id: 'yes', label: 'Yes' },
  { id: 'no', label: 'No' },
  { id: 'unsure', label: 'Not sure' },
];
export const ASHKENAZI: { id: AshkenaziAnswer; label: string }[] = [
  { id: 'maternal', label: "Yes, on my mother's side" },
  { id: 'paternal', label: "Yes, on my father's side" },
  { id: 'both', label: 'Yes, on both sides' },
  { id: 'no', label: 'No' },
  { id: 'unsure', label: 'Not sure' },
];
export const GENES: { id: KnownGene; label: string }[] = [
  { id: 'BRCA1', label: 'BRCA1' },
  { id: 'BRCA2', label: 'BRCA2' },
  { id: 'Lynch', label: 'Lynch syndrome (MLH1, MSH2, MSH6, PMS2)' },
  { id: 'other', label: 'Another gene, or not sure' },
];
export const FIRST_DEGREE: RelationId[] = ['mother', 'father', 'sister', 'brother', 'daughter', 'son'];
export const AGES: AgeBand[] = ['u30', '30s', '40s', '50s', '60plus', 'unknown'];
export const FAMILY_CANCER: TriageId[] = ['breast', 'ovarian', 'bowel', 'pancreas_prostate'];
