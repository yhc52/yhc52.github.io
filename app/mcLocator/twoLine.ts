import { Angle } from '../math/Angle';
import { Vector2 } from '../math/Vector2';
import { ResultStatus, type SolveResult } from './SolveResult';
import { MIN_LINE_ANGLE } from './basic';

/**
 * 双直线法（双直线+坐标）
 *   已知两个测量点的xz坐标和各自指向目标的精确yaw，分别作直线并求交点。
 *   若两直线完全平行（或重合）时返回错误；当交角过小时仍返回交点，但提示可能不准。
 */
export function twoLineSolve(p1: Vector2, yaw1: Angle, p2: Vector2, yaw2: Angle): SolveResult {
  if (p1.equals(p2))
    return {
      status: ResultStatus.Error,
      reason: '两个测量点重合，无法定位',
      tip: '',
      positions: []
    };

  const b1 = yaw1.toRadians();
  const b2 = yaw2.toRadians();
  const d1 = new Vector2(-Math.sin(b1), Math.cos(b1));
  const d2 = new Vector2(-Math.sin(b2), Math.cos(b2));

  const diff = yaw1.sub(yaw2).degrees % 180;
  if (Math.abs(diff) < 1e-9 || Math.abs(diff - 180) < 1e-9)
    return {
      status: ResultStatus.Error,
      reason: '两直线完全平行或重合。',
      tip: '',
      positions: []
    };

  // 二维叉积，叉乘，厉害吧
  const cross = Vector2.cross(d1, d2);
  const angle = Angle.fromRadians(Math.asin(Math.abs(cross)));

  const r = p2.sub(p1);
  // P1 + t*d1 = P2 + s*d2
  const t = Vector2.cross(r, d2) / cross;
  const s = Vector2.cross(r, d1) / cross;
  const target = p1.add(d1.mul(t));

  let status = ResultStatus.Success;
  let reason = '';
  let tip = '';
  if (angle.degrees < MIN_LINE_ANGLE) {
    status = ResultStatus.Warning;
    reason = `两直线交角仅 ${angle.degrees.toFixed(2)}°，斜率过于相近，交点可能不准。`;
    tip = '建议拉开两个测量点，或换一个交角更大的位置。';
  }

  if (t < 0.0 || s < 0.0) {
    status = ResultStatus.Warning;
    reason = '交点位于某个测量点的反方向；如果目标确实在前方，请检查 yaw 是否读反或目标是否在身后。';
  }

  return { status: status, reason: reason, tip: tip, positions: [target] };
}
