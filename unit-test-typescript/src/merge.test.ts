import { merge } from './merge';

describe('merge', () => {
  it('merges three arrays correctly', () => {
    const c1 = [9, 7, 5, 3, 1]; // max to min
    const c2 = [0, 2, 4, 6, 8]; // min to max
    const c3 = [1, 2, 3, 4, 5]; // min to max
    expect(merge(c1, c2, c3)).toEqual([0,1,1,2,2,3,3,4,4,5,5,6,7,8,9]);
  });

  it('handles empty arrays', () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([3,2,1], [], [])).toEqual([1,2,3]);
    expect(merge([], [1,2,3], [])).toEqual([1,2,3]);
    expect(merge([], [], [1,2,3])).toEqual([1,2,3]);
  });

  it('handles duplicates', () => {
    expect(merge([5,5,3], [3,5], [5])).toEqual([3,3,5,5,5,5]);
  });

  it('handles negative numbers', () => {
    expect(merge([-1,-2,-3], [-3,-2,-1], [-2,-1,0])).toEqual([-3,-3,-2,-2,-2,-1,-1,-1,0]);
  });
});
