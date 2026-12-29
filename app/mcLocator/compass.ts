import { Angle } from '../math/Angle';
import { Vector2 } from '../math/Vector2';
import { HALF_STEP, SEP_TOL, STEP } from './basic';
import { ResultStatus, type SolveResult } from './SolveResult';

/**
 * 指南针法（距离+指南针+单坐标）
 *  站在同一点，不要移动；
 *  记录玩家xz和模组显示的xz水平距离
 *  打开f3，慢慢转动视角，记录指针刚开始左偏、右偏时的yaw。
 *  推荐左右两条临界都填，计算方法是取圆周中点“β = circular_mid(yaw_left, yaw_right)”
 *  只填一侧时也能算，但应该会提示补全另一侧，因为单边精度较低。
 * @param p 玩家坐标
 * @param d 水平距离（xz）
 * @param yawLeft 左偏临界 yaw；与 yawRight 至少填一个
 * @param yawRight 右偏临界 yaw
 */
export function solveCompass(
  p: Vector2,
  d: number,
  yawLeft: Angle | undefined,
  yawRight: Angle | undefined
): SolveResult {
  let status: ResultStatus = ResultStatus.Success;
  let reason: string = '';
  let tip: string = '';
  let beta: Angle;

  if (yawLeft !== undefined && yawRight !== undefined) {
    const sep = yawLeft.sub(yawRight).normalise().abs();
    beta = Angle.arcMiddlePoint(yawLeft, yawRight);

    if (Math.abs(sep.sub(STEP).degrees) > SEP_TOL) {
      status = ResultStatus.Warning;
      reason = `两条临界相差 ${sep.degrees.toFixed(2)}°，超出正常值 ${STEP.degrees.toFixed(2)}°。`;
      tip = '请检查读数，或者稍微移动慢一点。';
    }
  } else if (yawLeft !== undefined) /* 左偏临界 */ {
    beta = yawLeft.sub(HALF_STEP);

    status = ResultStatus.Warning;
    reason = '只输入了左偏临界。';
    tip = '建议补测全部临界。';
  } else if (yawRight !== undefined) /* 右偏临界 */ {
    beta = yawRight.add(HALF_STEP);

    status = ResultStatus.Warning;
    reason = '只输入了右偏临界。';
    tip = '建议补测全部临界。';
  } else {
    return {
      status: ResultStatus.Error,
      reason: '至少需要一个临界边角度',
      tip: '',
      positions: []
    };
  }

  const position = Vector2.targetFrom(p, beta, d);
  return { status: status, reason: reason, tip: tip, positions: [position] };
}
