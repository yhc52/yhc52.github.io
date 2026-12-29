import { expect, test, describe } from 'vitest';
import { Angle } from '../../app/math/Angle';
import { Vector2 } from '../../app/math/Vector2';
import { solveCompass } from '../../app/mcLocator/compass';
import { HALF_STEP } from '../../app/mcLocator/basic';
import { ResultStatus } from '../../app/mcLocator/SolveResult';

const p = new Vector2(1, -1);
const d = Math.SQRT2 * 2;
const beta = new Angle(135);
const yRight = beta.sub(HALF_STEP);
const yLeft = beta.add(HALF_STEP);

describe('success status', () => {
  test('双边界：还原目标方位角', () => {
    const result = solveCompass(p, d, yLeft, yRight);

    expect(result.status).toEqual(ResultStatus.Success);
    expect(result.reason).toEqual('');

    expect(result.positions).toHaveLength(1);
    expect(result.positions[0]).toEqual({
      x: expect.closeTo(-1, 9),
      y: expect.closeTo(-3, 9)
    });
  });
});

describe('warning status', () => {
  test('只填左边界', () => {
    const result = solveCompass(p, d, yLeft, undefined);

    expect(result.status).toEqual(ResultStatus.Warning);
    expect(result.reason).not.toBe('');

    expect(result.positions).toHaveLength(1);
    expect(result.positions[0]).toEqual({
      x: expect.closeTo(-1, 9),
      y: expect.closeTo(-3, 9)
    });
  });

  test('只填右边界', () => {
    const result = solveCompass(p, d, undefined, yRight);

    expect(result.status).toEqual(ResultStatus.Warning);
    expect(result.reason).not.toBe('');

    expect(result.positions).toHaveLength(1);
    expect(result.positions[0]).toEqual({
      x: expect.closeTo(-1, 9),
      y: expect.closeTo(-3, 9)
    });
  });

  test('两侧都填但相差过大：给出异常提示', () => {
    const result = solveCompass(p, d, new Angle(100), new Angle(170));

    expect(result.status).toEqual(ResultStatus.Warning);
    expect(result.reason).not.toBe('');

    expect(result.positions).toHaveLength(1);
    expect(result.positions[0]).toEqual({
      x: expect.closeTo(-1, 9),
      y: expect.closeTo(-3, 9)
    });
  });
});

describe('error status', () => {
  test('一条都没填：报错', () => {
    const result = solveCompass(new Vector2(1234.5, -567.8), 842.0, undefined, undefined);

    expect(result.status).toEqual(ResultStatus.Error);
    expect(result.reason).not.toBe('');
    expect(result.positions).toHaveLength(0);
  });
});
