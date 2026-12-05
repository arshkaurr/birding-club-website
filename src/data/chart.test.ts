import { describe, it, expect } from 'vitest';
import { formatWeekRange, linearScale, yTicks, visibleLabelIndices } from './chart';

describe('formatWeekRange', () => {
  it('same month', () => expect(formatWeekRange('2026-11-08')).toBe('NOV 8 – 14'));
  it('crosses a month', () => expect(formatWeekRange('2026-11-29')).toBe('NOV 29 – DEC 5'));
  it('crosses a year', () => expect(formatWeekRange('2026-12-27')).toBe('DEC 27 – JAN 2'));
});

describe('linearScale', () => {
  it('maps endpoints', () => {
    const s = linearScale([0, 10], [0, 100]);
    expect(s(0)).toBe(0);
    expect(s(10)).toBe(100);
    expect(s(5)).toBe(50);
  });
  it('handles an inverted range', () => {
    const s = linearScale([0, 10], [200, 0]);
    expect(s(0)).toBe(200);
    expect(s(10)).toBe(0);
  });
  it('does not divide by zero', () => {
    expect(linearScale([5, 5], [0, 100])(5)).toBe(50);
  });
});

describe('yTicks', () => {
  it('handles max 0', () => expect(yTicks(0)).toEqual([0, 1]));
  it('rounds up to a clean top', () => expect(yTicks(7)).toEqual([0, 2, 4, 6, 8]));
  it('handles larger values', () => expect(yTicks(83)).toEqual([0, 50, 100]));
});

describe('visibleLabelIndices', () => {
  it('shows all when they fit', () => expect(visibleLabelIndices(3, 6)).toEqual([0, 1, 2]));
  it('always includes the latest and respects the max', () => {
    const idx = visibleLabelIndices(10, 3);
    expect(idx.length).toBeLessThanOrEqual(3);
    expect(idx[idx.length - 1]).toBe(9);
  });
  it('handles empty and single', () => {
    expect(visibleLabelIndices(0, 3)).toEqual([]);
    expect(visibleLabelIndices(1, 3)).toEqual([0]);
  });
});