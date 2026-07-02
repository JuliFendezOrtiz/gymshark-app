import type {MembershipTier, PremiumContent} from '@types/domain';

const TIER_RANK: Record<MembershipTier, number> = {
  free: 0,
  premium: 1,
  premium_plus: 2,
};

/**
 * Decides, on the client side only, whether the UI should show content or a
 * paywall. The backend is the source of truth and validates entitlements again
 * when the actual content/playback url is requested.
 */
export function canAccessContent(
  userTier: MembershipTier,
  content: Pick<PremiumContent, 'requiredTier'>,
): boolean {
  return TIER_RANK[userTier] >= TIER_RANK[content.requiredTier];
}

export function tierLabel(tier: MembershipTier): string {
  switch (tier) {
    case 'premium_plus':
      return 'Premium Plus';
    case 'premium':
      return 'Premium';
    default:
      return 'Free';
  }
}
