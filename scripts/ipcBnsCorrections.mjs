// Corrections for the open-source IPC -> BNS table (LexTransition-AI mapping_db.json).
// That upstream table drifts by 1–6 sections for many common offences (e.g. it
// listed IPC 379 -> BNS 305 and IPC 323 -> BNS 118). Each entry below was
// re-checked against the NCRB / BPR&D IPC–BNS correspondence tables and the
// enacted BNS text (India Code). Applied on top of the upstream data by
// scripts/build-bare-act-json.mjs; last reviewed 2026-12-02.
export const IPC_BNS_CORRECTIONS = {
  '107': ['45', 'Abetment of a thing - definition carried over'],
  '109': ['49', 'Punishment of abetment if the act abetted is committed and no express provision is made'],
  '120A': ['61(1)', 'Criminal conspiracy - definition'],
  '120B': ['61(2)', 'Punishment for criminal conspiracy'],
  '141': ['189(1)', 'Unlawful assembly - definition'],
  '144': ['189(4)', 'Joining unlawful assembly armed with deadly weapon'],
  '147': ['191(2)', 'Punishment for rioting - up to 2 years, or fine, or both'],
  '148': ['191(3)', 'Rioting armed with deadly weapon - up to 5 years, or fine, or both'],
  '153A': ['196', 'Promoting enmity between different groups on grounds of religion, race, place of birth, language, etc.'],
  '166': ['198', 'Public servant disobeying law with intent to cause injury to any person'],
  '167': ['201', 'Public servant framing an incorrect document with intent to cause injury'],
  '168': ['202', 'Public servant unlawfully engaging in trade'],
  '228A': ['72', 'Disclosure of identity of victim of certain offences'],
  '302': ['103(1)', 'Punishment for murder - death or imprisonment for life, and fine; group murder on specified grounds in 103(2)'],
  '304A': ['106(1)', 'Causing death by negligence - up to 5 years and fine (registered medical practitioner: up to 2 years)'],
  '304B': ['80', 'Dowry death - minimum 7 years, may extend to imprisonment for life'],
  '320': ['116', 'Grievous hurt - definition'],
  '321': ['115(1)', 'Voluntarily causing hurt - definition'],
  '323': ['115(2)', 'Punishment for voluntarily causing hurt - up to 1 year, or fine up to Rs 10,000, or both'],
  '324': ['118(1)', 'Voluntarily causing hurt by dangerous weapons or means - up to 3 years, or fine up to Rs 20,000, or both'],
  '325': ['117(2)', 'Voluntarily causing grievous hurt - up to 7 years and fine'],
  '326': ['118(2)', 'Grievous hurt by dangerous weapons or means - life, or 1 to 10 years, and fine'],
  '354': ['74', 'Assault or criminal force to woman with intent to outrage her modesty - 1 to 5 years and fine'],
  '359': ['137(1)', 'Kidnapping - definition (from India / from lawful guardianship)'],
  '363': ['137(2)', 'Punishment for kidnapping - up to 7 years and fine'],
  '366': ['87', 'Kidnapping, abducting or inducing woman to compel her marriage - up to 10 years and fine'],
  '376': ['64', 'Punishment for rape - minimum 10 years, may extend to imprisonment for life, and fine'],
  '376AB': ['65(2)', 'Rape of woman under 12 years of age - minimum 20 years, may extend to life or death'],
  '376D': ['70(1)', 'Gang rape - minimum 20 years, may extend to imprisonment for life (remainder of natural life)'],
  '377': ['', 'Not retained in BNS - consensual acts between adults were already decriminalised (Navtej Singh Johar, 2018)'],
  '378': ['303(1)', 'Theft - definition'],
  '379': ['303(2)', 'Punishment for theft - up to 3 years, or fine, or both; community service for first-time theft under Rs 5,000 on restitution'],
  '380': ['305', 'Theft in a dwelling house, means of transportation or place of worship - up to 7 years and fine'],
  '384': ['308(2)', 'Punishment for extortion - up to 7 years, or fine, or both'],
  '392': ['309(4)', 'Punishment for robbery - up to 10 years (14 years on highway between sunset and sunrise) and fine'],
  '395': ['310(2)', 'Punishment for dacoity - imprisonment for life, or up to 10 years, and fine'],
  '397': ['311', 'Robbery or dacoity with attempt to cause death or grievous hurt - minimum 7 years'],
  '405': ['316(1)', 'Criminal breach of trust - definition'],
  '406': ['316(2)', 'Punishment for criminal breach of trust - up to 5 years, or fine, or both'],
  '409': ['316(5)', 'Criminal breach of trust by public servant, banker, merchant or agent - life, or up to 10 years, and fine'],
  '415': ['318(1)', 'Cheating - definition'],
  '417': ['318(2)', 'Punishment for cheating - up to 3 years, or fine, or both'],
  '420': ['318(4)', 'Cheating and dishonestly inducing delivery of property - up to 7 years and fine'],
  '463': ['336(1)', 'Forgery - definition'],
  '465': ['336(2)', 'Punishment for forgery - up to 2 years, or fine, or both'],
  '467': ['338', 'Forgery of valuable security, will, etc. - imprisonment for life, or up to 10 years, and fine'],
  '468': ['336(3)', 'Forgery for purpose of cheating - up to 7 years and fine'],
  '471': ['340(2)', 'Using as genuine a forged document or electronic record'],
  '494': ['82(1)', 'Marrying again during lifetime of husband or wife - up to 7 years and fine'],
  '499': ['356(1)', 'Defamation - definition and exceptions'],
  '500': ['356(2)', 'Punishment for defamation - simple imprisonment up to 2 years, or fine, or both, or community service'],
  '503': ['351(1)', 'Criminal intimidation - definition'],
  '506': ['351(2) & 351(3)', 'Punishment for criminal intimidation - up to 2 years; up to 7 years if threat is to cause death or grievous hurt, etc.'],
};

// Units whose own text says they were repealed / omitted must never be labelled "In Force".
const REPEAL_NOTE = /^\s*(?:\d+\[)*\s*(?:\[[^\]]*\]\.?\s*)?(Rep\.|Omitted)\s+by\b/i;
const REPEAL_SOURCE = /^\s*(?:\d+\[)*\s*(?:\[[^\]]*\]\.?\s*)?(?:Rep\.|Omitted)\s+by\s+(?:the\s+)?(.{4,90}?\b(?:1[89]|20)\d{2})\b/i;

/** Article 370: clauses ceased to operate by C.O. 273 (6 Aug 2019); upheld by the Supreme Court on 11 Dec 2023. */
export const STATUS_OVERRIDES = {
  'coi-art-370':
    'Inoperative since 6 Aug 2019 (C.O. 272/273); upheld by the Supreme Court, 11 Dec 2023',
};

export function deriveUnitStatus(id, text, defaultStatus) {
  if (STATUS_OVERRIDES[id]) return STATUS_OVERRIDES[id];
  const m = String(text || '').match(REPEAL_NOTE);
  if (!m) return defaultStatus;
  const verb = /^omit/i.test(m[1]) ? 'Omitted' : 'Repealed';
  const src = String(text).match(REPEAL_SOURCE);
  return src ? `${verb} — ${src[1].replace(/\s+/g, ' ').trim()}` : verb;
}
