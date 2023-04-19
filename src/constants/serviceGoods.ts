const PRICE_PACKAGE_EXTRA_FIELD_MAP = new Map()
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('includingDraft', '提供初稿')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('personalStatementCount', 'Personal Statement')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('recommendLetterCount', 'Recommend Letter')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('researchProposalCount', 'Research Proposal')
PRICE_PACKAGE_EXTRA_FIELD_MAP.set('resumeCount', 'CV/Resume')
export { PRICE_PACKAGE_EXTRA_FIELD_MAP }

export const EXTRA_FIELD_IN_NUMBER = [
  'personalStatementCount',
  'recommendLetterCount',
  'researchProposalCount',
  'resumeCount'
]

export const APPLICATION_EXTRA_FIELDS = [
  'includingDraft',
  'personalStatementCount',
  'recommendLetterCount',
  'researchProposalCount',
  'resumeCount'
]
