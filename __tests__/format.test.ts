import {formatPrice, timeAgo, clamp} from '@utils/format';

describe('format utils', () => {
  describe('formatPrice', () => {
    it('formats cents into a currency string', () => {
      const result = formatPrice(2999, 'GBP', 'en');
      expect(result).toContain('29.99');
    });
  });

  describe('timeAgo', () => {
    const now = new Date('2026-06-25T12:00:00.000Z');

    it('returns "now" for very recent timestamps', () => {
      expect(timeAgo('2026-06-25T11:59:40.000Z', now)).toBe('now');
    });

    it('returns minutes', () => {
      expect(timeAgo('2026-06-25T11:30:00.000Z', now)).toBe('30m');
    });

    it('returns hours', () => {
      expect(timeAgo('2026-06-25T09:00:00.000Z', now)).toBe('3h');
    });

    it('returns days', () => {
      expect(timeAgo('2026-06-23T12:00:00.000Z', now)).toBe('2d');
    });
  });

  describe('clamp', () => {
    it('clamps within bounds', () => {
      expect(clamp(5, 0, 10)).toBe(5);
      expect(clamp(-3, 0, 10)).toBe(0);
      expect(clamp(99, 0, 10)).toBe(10);
    });
  });
});
