/**
 * 角度约定(f3):
 *              -Z (180°, N)
 * -X (+90°, W)   O (0, 0)   +X (-90°, E)
 *               +Z (0°, S)
 * 原版指南针有32个贴图，那么每张覆盖11.25度的范围。指针朝上的区间为|β-yaw|<5.625
 * 其中 β 是玩家指向目标的方位角。
 * 以下部分测量方式均基于以上规则，如果某个模组的偏转角不是±5.625那就不能用。
 *
 * 特地添加了一些可以调整的参数，可能会有用吧- -
 */
import { Angle } from '../math/Angle';

/** 贴图数，gui内没做修改选项因为忘了 */
export const FRAMES = 32;

/** 每个贴图管辖的角度范围 */
export const STEP = new Angle(360 / FRAMES);
export const HALF_STEP = STEP.div(2);

/** 两条临界之间允许的最大偏差 */
export const SEP_TOL = 1.5;
/** 不重合两圆的半径差最小值 */
export const MIN_CIRCLE_RADIUS = 1;
/** 不平行两直线的交角最小值 */
export const MIN_LINE_ANGLE = 5;
