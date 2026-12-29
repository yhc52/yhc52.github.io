import { expect, test, describe } from 'vitest';
import { Vector2 } from '../../app/math/Vector2';
import { twoCircleSolve } from '../../app/mcLocator/twoCircle';
import { ResultStatus } from '../../app/mcLocator/SolveResult';

describe('success status', () => {
  test.concurrent.for([
    { p1: [0, 0], r1: 5, p2: [8, 0], r2: 5, expected: [[4, -3], [4, 3]] },
    { p1: [8, 0], r1: 5, p2: [0, 0], r2: 5, expected: [[4, -3], [4, 3]] },
    { p1: [0, 0], r1: 5, p2: [15, -1], r2: 13, expected: [[3, 4], [2.442477876, -4.362831858]] }
  ])('两个交点($p1, $r1, $p2, $r2) == $expected', ({ p1, r1, p2, r2, expected }) => {
    const result = twoCircleSolve(new Vector2(p1[0], p1[1]), r1, new Vector2(p2[0], p2[1]), r2);

    expect(result.status).toEqual(ResultStatus.Success);
    expect(result.reason).toEqual('');

    expect(result.positions).toHaveLength(2);
    expect(result.positions).toContainEqual({
      x: expect.closeTo(expected[0][0], 9),
      y: expect.closeTo(expected[0][1], 9)
    });
    expect(result.positions).toContainEqual({
      x: expect.closeTo(expected[1][0], 9),
      y: expect.closeTo(expected[1][1], 9)
    });
  });

  test('相切：一个交点', () => {
    const result = twoCircleSolve(Vector2.zero, 5, new Vector2(8, 0), 3);

    expect(result.status).toEqual(ResultStatus.Success);
    expect(result.reason).toEqual('');

    expect(result.positions).toHaveLength(1);
    expect(result.positions[0]).toEqual({
      x: expect.closeTo(5, 9),
      y: expect.closeTo(0, 9)
    });
  });
});

describe('warning status', () => {
  test('相离，间隙在阈值内：近似一个点（两最近点中点）', () => {
    const result = twoCircleSolve(Vector2.zero, 5, new Vector2(10.5, 0), 5);

    expect(result.status).toEqual(ResultStatus.Warning);
    expect(result.reason).not.toEqual('');

    expect(result.positions).toHaveLength(1);
    expect(result.positions[0]).toEqual({
      x: expect.closeTo(5.25, 9),
      y: expect.closeTo(0, 9)
    });
  });

  test('一圆包含另一圆，间隙在阈值内：近似', () => {
    const result = twoCircleSolve(Vector2.zero, 10, new Vector2(8, 0), 1);

    expect(result.status).toEqual(ResultStatus.Warning);
    expect(result.reason).not.toEqual('');

    expect(result.positions).toHaveLength(1);
    expect(result.positions[0]).toEqual({
      x: expect.closeTo(9.5, 9),
      y: expect.closeTo(0, 9)
    });
  });
});

describe('error status', () => {
  test('一圆包含另一圆，间隙超过阈值：无交点', () => {
    const result = twoCircleSolve(Vector2.zero, 10, new Vector2(2, 0), 2);

    expect(result.status).toEqual(ResultStatus.Error);
    expect(result.reason).not.toEqual('');
    expect(result.positions).toHaveLength(0);
  });

  test('圆心重合', () => {
    const result = twoCircleSolve(Vector2.zero, 5, Vector2.zero, 5);

    expect(result.status).toEqual(ResultStatus.Error);
    expect(result.reason).not.toEqual('');
    expect(result.positions).toHaveLength(0);
  });

  test.concurrent.for([
    { p1: [0, 0], r1: 1, p2: [10, 0], r2: 2 },
    { p1: [8, 0], r1: 5, p2: [0, 0], r2: 1.9999 }
  ])('相离，间隙超过阈值($p1, $r1, $p2, $r2)', ({ p1, r1, p2, r2 }) => {
    const result = twoCircleSolve(new Vector2(p1[0], p1[1]), r1, new Vector2(p2[0], p2[1]), r2);
    expect(result.status).toEqual(ResultStatus.Error);
    expect(result.reason).not.toEqual('');
  });
});
