import { Vector2 } from '../math/Vector2';
import { MIN_CIRCLE_RADIUS } from './basic';
import { ResultStatus, type SolveResult } from './SolveResult';

/**
 * 双圆法（双坐标+距离）
 *   已知两个测量点的xz和到目标的水平距离，分别作圆表达式。
 *   以 (x1,z1) 为圆心、r1 为半径，和 (x2,z2) 为圆心、r2 为半径，求两个水平圆的交点
 *   两圆最多有两个交点，也可能是1个或者没有，作为可能的目标点自行验证。
 *   如果间隙在容错内则取两圆最近点连线的中点作为最可能点（我不知道ds提供的算法准不准），
 *   并提示这是近似结果。
 *   不相交且无法近似时，positions 为空；近似时 positions 含一个点。
 */
export function twoCircleSolve(p1: Vector2, r1: number, p2: Vector2, r2: number): SolveResult {
  const vecD = p2.sub(p1);
  const d = vecD.length();

  if (d === 0) {
    const diff = Math.abs(r1 - r2);
    if (diff <= MIN_CIRCLE_RADIUS)
      return {
        status: ResultStatus.Error,
        reason: '两个测量点重合、半径也接近，两圆几乎重合，候选点不唯一。',
        tip: '建议换一个位置重新测量。',
        positions: []
      };
    else
      return {
        status: ResultStatus.Error,
        reason: '两个测量点重合且两圆半径不同，无法确定方向。',
        tip: '建议确定目标是否唯一。',
        positions: []
      };
  }

  let gap: number;
  let separated: boolean;
  let reason: string;
  if (d > r1 + r2) /* 相离 */ {
    gap = d - (r1 + r2);
    separated = true;
    reason = '两圆相离';
  } else if (d < Math.abs(r1 - r2)) /* 包含 */ {
    gap = Math.abs(r1 - r2) - d;
    separated = false;
    reason = '一圆包含另一圆';
  } else {
    gap = 0;
    separated = false;
    reason = '';
  }

  if (gap > MIN_CIRCLE_RADIUS)
    return {
      status: ResultStatus.Error,
      reason: `${reason}，间隙 ${gap.toFixed(2)} 格，超过近似阈值 ${MIN_CIRCLE_RADIUS} 格。`,
      tip: '建议换一个位置重新寻找。',
      positions: []
    };

  const u = vecD.div(d);

  if (gap > 0) /* 0 < gap <= MIN_CIRCLE_RADIUS */ {
    // 近似：取两圆最近点连线的中点。
    // 该点也是沿圆心连线方向的最小二乘最优位置。
    let q1: Vector2;
    let q2: Vector2;
    if (separated) {
      q1 = p1.add(u.mul(r1));
      q2 = p2.sub(u.mul(r2));
    } else if (r1 >= r2) {
      q1 = p1.add(u.mul(r1));
      q2 = p2.add(u.mul(r2));
    } else {
      q1 = p1.sub(u.mul(r1));
      q2 = p2.sub(u.mul(r2));
    }

    const m = q1.add(q2).div(2.0);
    return {
      status: ResultStatus.Warning,
      reason: `两圆不相交，但间隙 ${gap.toFixed(2)} 格，在近似阈值 ${MIN_CIRCLE_RADIUS} 格以内。`,
      tip: '这是取两圆最近点连线的中点作的近似结果，建议换一个位置重测，或者提高测量工具的精度。',
      positions: [m]
    };
  }

  // 正常相交or相切
  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
  let h2 = r1 * r1 - a * a;
  if (h2 < 0) {
    // 浮点误差，按相切处理
    h2 = 0;
  }
  const h = Math.sqrt(h2);

  const b = p1.add(u.mul(a));
  const p = new Vector2(-u.y, u.x); // 圆心连线的单位法向量

  if (h <= 1e-9) {
    return {
      status: ResultStatus.Success,
      reason: '',
      tip: '',
      positions: [b]
    };
  }

  const p1b = b.add(p.mul(h));
  const p2b = b.sub(p.mul(h));
  return {
    status: ResultStatus.Success,
    reason: '',
    tip: '两圆相交，有两个交点，请分别前往可能的点验证。',
    positions: [p1b, p2b]
  };
}
