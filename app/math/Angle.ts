import type { Vector2 } from './Vector2';

/** 角度，以角度制存储 */
export class Angle {
  public degrees: number;

  constructor(degrees: number) {
    this.degrees = degrees;
  }

  public toRadians(): number {
    return this.degrees / Angle.RadToDeg;
  }

  /** 把角度归到(-180, 180]，北+180 */
  public normalise(): Angle {
    let degrees = this.degrees % 360;
    if (degrees > 180) {
      degrees -= 360;
    } else if (degrees <= -180) {
      degrees += 360;
    }
    return new Angle(degrees);
  }

  public add(a: Angle): Angle {
    return new Angle(this.degrees + a.degrees);
  }

  public sub(a: Angle): Angle {
    return new Angle(this.degrees - a.degrees);
  }

  public neg(): Angle {
    return new Angle(-this.degrees);
  }

  public abs(): Angle {
    return new Angle(Math.abs(this.degrees));
  }

  public mul(a: number): Angle {
    return new Angle(this.degrees * a);
  }

  public div(a: number): Angle {
    return new Angle(this.degrees / a);
  }

  public isNaN(): boolean {
    return Number.isNaN(this.degrees);
  }

  public static fromRadians(radians: number): Angle {
    return new Angle(radians * Angle.RadToDeg);
  }

  public static zero: Readonly<Angle> = new Angle(0);
  public static nan: Readonly<Angle> = new Angle(NaN);

  /** a、b在较劣弧上的中点 */
  public static arcMiddlePoint(a: Angle, b: Angle): Angle {
    return a.add(b.sub(a).normalise().div(2.0));
  }

  /** 从玩家指向目标的yaw */
  public static bearingTo(p: Vector2, t: Vector2): Angle {
    const d = t.sub(p);
    return Angle.fromRadians(Math.atan2(-d.x, d.y));
  }

  private static readonly RadToDeg = 180 / Math.PI;
}
