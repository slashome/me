import type { Attribution } from '../model/quote';

const ATTRIBUTION_LABELS: Record<Attribution, string> = {
  misattributed: 'attribution fausse',
  disputed: 'attribution contestée',
  altered: 'texte altéré en circulant',
};

export const attributionLabel = (attribution: Attribution): string => ATTRIBUTION_LABELS[attribution];
