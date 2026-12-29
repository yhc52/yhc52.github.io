import type { Angle } from './Angle';

/** 二维向量 */
export class Vector2 {
  public x: number;
  public y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  public add(b: Vector2): Vector2 {
    return new Vector2(this.x + b.x, this.y + b.y);
  }

  public sub(b: Vector2): Vector2 {
    return new Vector2(this.x - b.x, this.y - b.y);
  }

  public mul(b: number): Vector2 {
    return new Vector2(this.x * b, this.y * b);
  }

  public div(b: number): Vector2 {
    return new Vector2(this.x / b, this.y / b);
  }

  public equals(b: Vector2): boolean {
    return this.x === b.x && this.y === b.y;
  }

  public length(): number {
    return Math.hypot(this.x, this.y);
  }

  /** 点乘 */
  public static dot(a: Vector2, b: Vector2): number {
    return a.x * b.x + a.y * b.y;
  }

  /** 叉乘 */
  public static cross(a: Vector2, b: Vector2): number {
    return a.x * b.y - a.y * b.x;
  }

  /** (Nan, Nan) */
  public static zero: Readonly<Vector2> = new Vector2(0, 0);
  /** (0, 0) */
  public static nan: Readonly<Vector2> = new Vector2(NaN, NaN);

  /** 已知方位角和水平距离，求目标xz */
  public static targetFrom(p: Vector2, beta: Angle, d: number): Vector2 {
    const b = beta.toRadians();
    return p.add(new Vector2(-d * Math.sin(b), d * Math.cos(b)));
  }
}
