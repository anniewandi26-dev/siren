import type { MessageKey } from './messages'

const CAT_KEYS: Record<string, MessageKey> = {
  All: 'catAll',
  Lingerie: 'catLingerie',
  'For Her': 'catForHer',
  'For Him': 'catForHim',
  Couples: 'catCouples',
  Lubricant: 'catLubricant',
  BDSM: 'catBDSM',
  Anal: 'catAnal',
  Essentials: 'catEssentials',
  New: 'catNew',
}

export function categoryKey(name: string): MessageKey {
  return CAT_KEYS[name] ?? 'catAll'
}
