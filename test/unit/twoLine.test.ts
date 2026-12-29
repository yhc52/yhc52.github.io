import { expect, test, describe } from 'vitest';
import { Vector2 } from '../../app/math/Vector2';
import { Angle } from '../../app/math/Angle';
import { twoLineSolve } from '../../app/mcLocator/twoLine';
import { ResultStatus } from '../../app/mcLocator/SolveResult';

describe('success status', () => {
  test.concurrent.for([
    { p1: [0, -5], yaw1: 0, p2: [5, 0], yaw2: 90, expected: [0, 0] },
    { p1: [0, 0], yaw1: 0, p2: [10, 0], yaw2: 45, expected: [0, 10] },
    { p1: [0, 0], yaw1: 0, p2: [10, 0], yaw2: 10, expected: [0, 56.712818196] }
  ])('两个交点($p1, $yaw1, $p2, $yaw2) == $expected', ({ p1, yaw1, p2, yaw2, expected }) => {
    const result = twoLineSolve(
      new Vector2(p1[0], p1[1]),
      new Angle(yaw1),
      new Vector2(p2[0], p2[1]),
      new Angle(yaw2)
    );

    expect(result.status).toEqual(ResultStatus.Success);
    expect(result.reason).toEqual('');

    expect(result.positions).toHaveLength(1);
    expect(result.positions[0]).toEqual({
      x: expect.closeTo(expected[0], 9),
      y: expect.closeTo(expected[1], 9)
    });
  });
});

describe('warning status', () => {
  test('45° 交角，交点 (0,-5)；交点位于反方向，应给出提示', () => {
    const result = twoLineSolve(Vector2.zero, Angle.zero, new Vector2(5, 0), new Angle(-45));

    expect(result.status).toEqual(ResultStatus.Warning);
    expect(result.reason).not.toEqual('');

    expect(result.positions).toHaveLength(1);
    expect(result.positions[0]).toEqual({
      x: expect.closeTo(0, 9),
      y: expect.closeTo(-5, 9)
    });
  });

  test('斜率过于相似 -> 仍给结果，但警告', () => {
    const result = twoLineSolve(Vector2.zero, Angle.zero, new Vector2(10, 0), new Angle(0.5));

    expect(result.status).toEqual(ResultStatus.Warning);
    expect(result.reason).not.toEqual('');

    expect(result.positions).toHaveLength(1);
    expect(result.positions[0]).toEqual({
      x: expect.closeTo(0, 9),
      y: expect.closeTo(1145.886501293, 9)
    });
  });
});

describe('error status', () => {
  test.concurrent.for([
    { p1: [0, 0], yaw1: 0, p2: [5, 0], yaw2: 0 },
    { p1: [0, 0], yaw1: 0, p2: [5, 0], yaw2: 180 },
    { p1: [0, 0], yaw1: 180, p2: [5, 0], yaw2: 0 },
    { p1: [0, 0], yaw1: 0, p2: [5, 0], yaw2: -360 }
  ])('完全平行 / 反向平行($p1, $yaw1, $p2, $yaw2)', ({ p1, yaw1, p2, yaw2 }) => {
    const result = twoLineSolve(
      new Vector2(p1[0], p1[1]),
      new Angle(yaw1),
      new Vector2(p2[0], p2[1]),
      new Angle(yaw2)
    );

    expect(result.status).toEqual(ResultStatus.Error);
    expect(result.reason).not.toEqual('');
    expect(result.positions).toHaveLength(0);
  });

  test('两个测量点重合 -> 错误', () => {
    const result = twoLineSolve(Vector2.zero, Angle.zero, Vector2.zero, new Angle(90));

    expect(result.status).toEqual(ResultStatus.Error);
    expect(result.reason).not.toEqual('');
    expect(result.positions).toHaveLength(0);
  });
});
