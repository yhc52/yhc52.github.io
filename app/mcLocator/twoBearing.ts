import { Angle } from '../math/Angle';
import { Vector2 } from '../math/Vector2';
import { MIN_LINE_ANGLE, SEP_TOL, STEP } from './basic';
import { ResultStatus as SolveStatus, type SolveResult } from './SolveResult';

/**
 * 双站方位法（双方位+坐标+指南针）
 *  功能1+3的结合。
 *  两个已知坐标点各自用指南针左右临界求方位（±5.625，圆周中点），再把方位转成两条直线求交点，不依赖距离。
 *  两次测量都必须同时有左偏和右偏角；
 *  临界角差、平行和重合都做了检测（应该吧）。
 *  每个测量点都必须同时提供左偏和右偏临界；缺少任何一个都不计算。
 *  两站的左右临界差都必须接近 11.25°，否则拒绝计算。
 */
export function twoBearingSolve(
  p1: Vector2,
  left1: Angle,
  right1: Angle,
  p2: Vector2,
  left2: Angle,
  right2: Angle
): SolveResult {
  const sep1 = left1.sub(right1).normalise().abs();
  const sep2 = left2.sub(right2).normalise().abs();

  if (Math.abs(sep1.sub(STEP).degrees) > SEP_TOL)
    return {
      status: SolveStatus.Error,
      reason: '点 1 的左右临界相差 ${sep1.degrees.toFixed(2)}°，应约为 ${STEP.degrees.toFixed(2)}°。',
      tip: '请重新观测该点的左偏和右偏临界。',
      positions: []
    };
  if (Math.abs(sep2.sub(STEP).degrees) > SEP_TOL)
    return {
      status: SolveStatus.Error,
      reason: '点 2 的左右临界相差 ${sep2.degrees.toFixed(2)}°，应约为 ${STEP.degrees.toFixed(2)}°。',
      tip: '请重新观测该点的左偏和右偏临界。',
      positions: []
    };

  const beta1 = Angle.arcMiddlePoint(left1, right1).normalise();
  const beta2 = Angle.arcMiddlePoint(left2, right2).normalise();

  if (p1.equals(p2))
    return {
      status: SolveStatus.Error,
      reason: '两个测量点重合，无法用双直线定位。',
      tip: '请换一个位置。',
      positions: []
    };

  const b1 = beta1.toRadians();
  const b2 = beta2.toRadians();
  const d1 = new Vector2(-Math.sin(b1), Math.cos(b1));
  const d2 = new Vector2(-Math.sin(b2), Math.cos(b2));

  const cross = Vector2.cross(d1, d2);
  const angle = Angle.fromRadians(Math.asin(Math.min(1.0, Math.abs(cross))));

  if (Math.abs(cross) < 1e-9)
    return {
      status: SolveStatus.Error,
      reason: '两条方位线完全平行（或重合），无法求交点。',
      tip: '请换一个位置，让两站与目标的夹角更大。',
      positions: []
    };

  const r = p2.sub(p1);
  const t = Vector2.cross(r, d2) / cross;
  const s = Vector2.cross(r, d1) / cross;
  const tVec = p1.add(d1.mul(t));

  let status = SolveStatus.Success;
  let reason = '';
  let tip = '';

  if (angle.degrees < MIN_LINE_ANGLE) {
    status = SolveStatus.Warning;
    reason = `两条方位线交角仅 ${angle.degrees.toFixed(2)}°，几何条件较差，预估坐标可能不准。`;
    tip = '建议拉开两个测量点。';
  }

  if (t < 0 || s < 0) {
    status = SolveStatus.Warning;
    reason = '交点位于某个测量点的反方向。';
    tip = '请确认两次测量时指南针都是指针朝上。';
  }

  return {
    status: status,
    reason: reason,
    tip: tip,
    positions: [tVec]
  };
}
