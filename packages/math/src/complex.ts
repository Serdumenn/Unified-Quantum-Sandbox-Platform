export class Complex {
  constructor(public readonly r: number, public readonly i: number) {}

  add(other: Complex): Complex {
    return new Complex(this.r + other.r, this.i + other.i);
  }

  sub(other: Complex): Complex {
    return new Complex(this.r - other.r, this.i - other.i);
  }

  mul(other: Complex): Complex {
    return new Complex(
      this.r * other.r - this.i * other.i,
      this.r * other.i + this.i * other.r
    );
  }

  magSq(): number {
    return this.r * this.r + this.i * this.i;
  }

  mag(): number {
    return Math.sqrt(this.magSq());
  }

  conjugate(): Complex {
    return new Complex(this.r, -this.i);
  }

  scale(scalar: number): Complex {
    return new Complex(this.r * scalar, this.i * scalar);
  }

  phase(): number {
    return Math.atan2(this.i, this.r);
  }

  clone(): Complex {
    return new Complex(this.r, this.i);
  }

  static readonly ZERO = new Complex(0, 0);
  static readonly ONE = new Complex(1, 0);
  static readonly I = new Complex(0, 1);
}
