import { expect, test, describe } from 'vitest';
import { Angle } from '../../app/math/Angle';
import { Vector2 } from '../../app/math/Vector2';

describe('arithmetic operations', () => {
  test.concurrent.for([
    { a: [1, 2], b: [3, 4], expected: [4, 6] },
    { a: [-1, 0], b: [2, -3], expected: [1, -3] },
    { a: [0, 0], b: [0, 0], expected: [0, 0] }
  ])('add($a, $b) == $expected', ({ a, b, expected }) => {
    expect(new Vector2(a[0], a[1]).add(new Vector2(b[0], b[1])))
      .toEqual({
        x: expect.closeTo(expected[0], 9),
        y: expect.closeTo(expected[1], 9)
      });
  });

  test.concurrent.for([
    { a: [1, 2], b: [3, 4], expected: [-2, -2] },
    { a: [-1, 0], b: [2, -3], expected: [-3, 3] },
    { a: [0, 0], b: [0, 0], expected: [0, 0] }
  ])('sub($a, $b) == $expected', ({ a, b, expected }) => {
    expect(new Vector2(a[0], a[1]).sub(new Vector2(b[0], b[1])))
      .toEqual({
        x: expect.closeTo(expected[0], 9),
        y: expect.closeTo(expected[1], 9)
      });
  });

  test.concurrent.for([
    { a: [1, 2], b: 3, expected: [3, 6] },
    { a: [-1, 0], b: -2, expected: [2, 0] },
    { a: [0, 0], b: 5, expected: [0, 0] }
  ])('mul($a, $b) == $expected', ({ a, b, expected }) => {
    expect(new Vector2(a[0], a[1]).mul(b))
      .toEqual({
        x: expect.closeTo(expected[0], 9),
        y: expect.closeTo(expected[1], 9)
      });
  });

  test.concurrent.for([
    { a: [2, 4], b: 2, expected: [1, 2] },
    { a: [-1, 0], b: 4, expected: [-0.25, 0] },
    { a: [0, 0], b: 5, expected: [0, 0] }
  ])('div($a, $b) == $expected', ({ a, b, expected }) => {
    expect(new Vector2(a[0], a[1]).div(b))
      .toEqual({
        x: expect.closeTo(expected[0], 9),
        y: expect.closeTo(expected[1], 9)
      });
  });
});

describe('equals', () => {
  test.concurrent.for([
    { a: [1, 2], b: [1, 2], expected: true },
    { a: [1, 2], b: [1, 3], expected: false },
    { a: [1, 2], b: [2, 2], expected: false }
  ])('equals($a, $b) == $expected', ({ a, b, expected }) => {
    expect(new Vector2(a[0], a[1]).equals(new Vector2(b[0], b[1]))).toBe(expected);
  });
});

describe('length', () => {
  test.concurrent.for([
    { input: [3, 4], expected: 5 },
    { input: [0, 0], expected: 0 },
    { input: [-3, -4], expected: 5 }
  ])('length($input) == $expected', ({ input, expected }) => {
    expect(new Vector2(input[0], input[1]).length()).toBeCloseTo(expected, 9);
  });
});

describe('dot and cross', () => {
  test.concurrent.for([
    { a: [1, 2], b: [3, 4], expected: 11 },
    { a: [1, 0], b: [0, 1], expected: 0 },
    { a: [0, 0], b: [3, 4], expected: 0 }
  ])('dot($a, $b) == $expected', ({ a, b, expected }) => {
    expect(Vector2.dot(new Vector2(a[0], a[1]), new Vector2(b[0], b[1])))
      .toBeCloseTo(expected, 9);
  });

  test.concurrent.for([
    { a: [1, 2], b: [3, 4], expected: -2 },
    { a: [1, 0], b: [0, 1], expected: 1 },
    { a: [0, 0], b: [3, 4], expected: 0 }
  ])('cross($a, $b) == $expected', ({ a, b, expected }) => {
    expect(Vector2.cross(new Vector2(a[0], a[1]), new Vector2(b[0], b[1])))
      .toBeCloseTo(expected, 9);
  });
});

describe('nan and zero constant', () => {
  test('nan() returns NaN components', () => {
    expect(Vector2.nan).toEqual({ x: NaN, y: NaN });
  });

  test('zero() returns (0, 0)', () => {
    expect(Vector2.zero).toEqual({ x: 0, y: 0 });
  });
});

describe('targetFrom', () => {
  test.concurrent.for([
    { p: [0, 0], beta: 0, d: 10, expected: [0, 10] },
    { p: [0, 0], beta: 90, d: 10, expected: [-10, 0] },
    { p: [0, 0], beta: -90, d: 10, expected: [10, 0] },
    { p: [1, 1], beta: 0, d: 5, expected: [1, 6] }
  ])('targetFrom($p, $beta, $d) == $expected', ({ p, beta, d, expected }) => {
    expect(Vector2.targetFrom(new Vector2(p[0], p[1]), new Angle(beta), d))
      .toEqual({
        x: expect.closeTo(expected[0], 9),
        y: expect.closeTo(expected[1], 9)
      });
  });
});
