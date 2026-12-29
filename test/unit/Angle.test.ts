import { expect, test, describe } from 'vitest';
import { Angle } from '../../app/math/Angle';
import { Vector2 } from '../../app/math/Vector2';

describe('normalise', () => {
  test.concurrent.for([
    { input: 0, expected: 0 }, { input: 180, expected: 180 },
    { input: -180, expected: 180 }, { input: 181, expected: -179 },
    { input: -181, expected: 179 }, { input: 540, expected: 180 },
    { input: -540, expected: 180 }, { input: 359.9, expected: -0.1 }
  ])('normalise($input) == $expected', ({ input, expected }) => {
    expect(new Angle(input).normalise().degrees).toBeCloseTo(expected, 9);
  });
});

describe('arcMiddlePoint', () => {
  test.concurrent.for([
    { a: 10, b: 20, expected: 15 }, { a: 174.4, b: -174.35, expected: 180.025 },
    { a: -174.35, b: 174.4, expected: -179.975 }
  ])('arcMiddlePoint($a, $b) == $expected', ({ a, b, expected }) => {
    expect(Angle.arcMiddlePoint(new Angle(a), new Angle(b)).degrees).toBeCloseTo(expected, 9);
  });
});

describe('interconversion between radians and degrees', () => {
  test.concurrent.for([
    { input: 0, expected: 0 }, { input: 90, expected: Math.PI / 2 },
    { input: 180, expected: Math.PI }, { input: -90, expected: -Math.PI / 2 }
  ])('toRadians($input) == $expected', ({ input, expected }) => {
    expect(new Angle(input).toRadians()).toBeCloseTo(expected, 9);
  });

  test.concurrent.for([
    { input: 0, expected: 0 }, { input: Math.PI / 2, expected: 90 },
    { input: Math.PI, expected: 180 }, { input: -Math.PI / 2, expected: -90 }
  ])('fromRadians($input) == $expected', ({ input, expected }) => {
    expect(Angle.fromRadians(input).degrees).toBeCloseTo(expected, 9);
  });
});

describe('arithmetic operations', () => {
  test.concurrent.for([
    { a: 10, b: 20, expected: 30 }, { a: -10, b: 5, expected: -5 },
    { a: 180, b: -90, expected: 90 }
  ])('add($a, $b) == $expected', ({ a, b, expected }) => {
    expect(new Angle(a).add(new Angle(b)).degrees).toBeCloseTo(expected, 9);
  });

  test.concurrent.for([
    { a: 10, b: 20, expected: -10 }, { a: -10, b: 5, expected: -15 },
    { a: 180, b: -90, expected: 270 }
  ])('sub($a, $b) == $expected', ({ a, b, expected }) => {
    expect(new Angle(a).sub(new Angle(b)).degrees).toBeCloseTo(expected, 9);
  });

  test.concurrent.for([
    { input: 10, expected: -10 }, { input: -10, expected: 10 }, { input: 0, expected: 0 }
  ])('neg($input) == $expected', ({ input, expected }) => {
    expect(new Angle(input).neg().degrees).toBeCloseTo(expected, 9);
  });

  test.concurrent.for([
    { input: 10, expected: 10 }, { input: -10, expected: 10 }, { input: 0, expected: 0 }
  ])('abs($input) == $expected', ({ input, expected }) => {
    expect(new Angle(input).abs().degrees).toBeCloseTo(expected, 9);
  });

  test.concurrent.for([
    { a: 10, b: 2, expected: 20 }, { a: -10, b: 3, expected: -30 }, { a: 0, b: 5, expected: 0 }
  ])('mul($a, $b) == $expected', ({ a, b, expected }) => {
    expect(new Angle(a).mul(b).degrees).toBeCloseTo(expected, 9);
  });

  test.concurrent.for([
    { a: 10, b: 2, expected: 5 }, { a: -10, b: 4, expected: -2.5 }, { a: 0, b: 5, expected: 0 }
  ])('div($a, $b) == $expected', ({ a, b, expected }) => {
    expect(new Angle(a).div(b).degrees).toBeCloseTo(expected, 9);
  });
});

describe('isNaN', () => {
  test.concurrent.for([
    { input: NaN, expected: true }, { input: 10, expected: false },
    { input: Infinity, expected: false }
  ])('isnan($input) == $expected', ({ input, expected }) => {
    expect(new Angle(input).isNaN()).toBe(expected);
  });
});

describe('nan and zero constant', () => {
  test('nan() returns NaN degrees', () => {
    expect(Angle.nan.isNaN()).toBe(true);
  });

  test('zero() returns 0 degrees', () => {
    expect(Angle.zero.degrees).toBe(0);
  });
});

describe('bearingTo', () => {
  test.concurrent.for([
    { p: [0, 0], t: [0, 1], expected: 0 },
    { p: [0, 0], t: [1, 0], expected: -90 },
    { p: [0, 0], t: [-1, 0], expected: 90 },
    { p: [0, 0], t: [0, -1], expected: -180 },
    { p: [1, 1], t: [2, 2], expected: -45 }
  ])('bearingTo($p, $t) == $expected', ({ p, t, expected }) => {
    const bearing = Angle.bearingTo(new Vector2(p[0], p[1]), new Vector2(t[0], t[1]));
    expect(bearing.degrees).toBeCloseTo(expected, 9);
  });
});
