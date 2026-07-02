import {canAccessContent, tierLabel} from '@services/paywall/entitlements';
import type {MembershipTier} from '@types/domain';

describe('entitlements', () => {
  describe('canAccessContent', () => {
    const cases: Array<[MembershipTier, MembershipTier, boolean]> = [
      ['free', 'free', true],
      ['free', 'premium', false],
      ['free', 'premium_plus', false],
      ['premium', 'free', true],
      ['premium', 'premium', true],
      ['premium', 'premium_plus', false],
      ['premium_plus', 'premium', true],
      ['premium_plus', 'premium_plus', true],
    ];

    it.each(cases)(
      'user %s accessing %s content => %s',
      (userTier, requiredTier, expected) => {
        expect(
          canAccessContent(userTier, {requiredTier}),
        ).toBe(expected);
      },
    );
  });

  describe('tierLabel', () => {
    it('returns human-readable labels', () => {
      expect(tierLabel('free')).toBe('Free');
      expect(tierLabel('premium')).toBe('Premium');
      expect(tierLabel('premium_plus')).toBe('Premium Plus');
    });
  });
});
