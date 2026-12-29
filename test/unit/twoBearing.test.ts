import { expect, test, describe } from 'vitest';
import { Angle } from '../../app/math/Angle';
import { Vector2 } from '../../app/math/Vector2';
import { HALF_STEP } from '../../app/mcLocator/basic';
import { twoBearingSolve } from '../../app/mcLocator/twoBearing';
import { ResultStatus } from '../../app/mcLocator/SolveResult';

function bounds(beta: Angle): [Angle, Angle] {
  return [beta.add(HALF_STEP), beta.sub(HALF_STEP)];
}

describe('success status', () => {
  test('正常求解：还原目标坐标', () => {
    const tg = new Vector2(0.0, 10.0);

    const p1 = Vector2.zero;
    const p2 = new Vector2(10.0, 0.0);

    const [l1, r1] = bounds(Angle.zero);
    const [l2, r2] = bounds(new Angle(45));

    const result = twoBearingSolve(p1, l1, r1, p2, l2, r2);

    expect(result.status).toBe(ResultStatus.Success);
    expect(result.reason).toBe('');

    expect(result.positions).toHaveLength(1);
    expect(result.positions[0]).toEqual({
      x: expect.closeTo(tg.x, 9),
      y: expect.closeTo(tg.y, 9)
    });
  });
});

describe('warning status', () => {
  test('近交角', () => {
    const [l1n, r1n] = bounds(new Angle(-90));
    const [l2n, r2n] = bounds(new Angle(-90.1));
    const result = twoBearingSolve(Vector2.zero, l1n, r1n, new Vector2(1, 0), l2n, r2n);

    expect(result.status).toBe(ResultStatus.Warning);
    expect(result.reason).not.toBe('');

    expect(result.positions).toHaveLength(1);
    expect(result.positions[0]).toEqual({
      x: expect.closeTo(1, 9),
      y: expect.closeTo(0, 9)
    });
  });

  test('交点位于两站反方向', () => {
    const [lb, rb] = bounds(new Angle(-45.0));
    const result = twoBearingSolve(
      Vector2.zero, HALF_STEP, HALF_STEP.neg(), new Vector2(5, 0), lb, rb
    );

    expect(result.status).toBe(ResultStatus.Warning);
    expect(result.reason).not.toBe('');

    expect(result.positions).toHaveLength(1);
    expect(result.positions[0]).toEqual({
      x: expect.closeTo(0, 9),
      y: expect.closeTo(-5, 9)
    });
  });
});

describe('error status', () => {
  test('左右临界差不对', () => {
    const [l2, r2] = bounds(Angle.zero);
    const result = twoBearingSolve(
      Vector2.zero, HALF_STEP, Angle.zero, new Vector2(10, 0), l2, r2
    );
    expect(result.status).toBe(ResultStatus.Error);
    expect(result.reason).not.toBe('');
    expect(result.positions).toHaveLength(0);
  });

  test('两站重合', () => {
    const [l2, r2] = bounds(Angle.zero);
    const result = twoBearingSolve(
      Vector2.zero, HALF_STEP, HALF_STEP.neg(), Vector2.zero, l2, r2
    );
    expect(result.status).toBe(ResultStatus.Error);
    expect(result.reason).not.toBe('');
    expect(result.positions).toHaveLength(0);
  });

  test('两条方位线平行', () => {
    const result = twoBearingSolve(
      Vector2.zero, HALF_STEP, HALF_STEP.neg(), new Vector2(0, 10), HALF_STEP, HALF_STEP.neg()
    );
    expect(result.status).toBe(ResultStatus.Error);
    expect(result.reason).not.toBe('');
    expect(result.positions).toHaveLength(0);
  });
});
