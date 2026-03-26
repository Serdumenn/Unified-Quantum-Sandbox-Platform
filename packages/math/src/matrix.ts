import { Complex } from './complex';

export class Matrix {
  public data: Complex[][];

  constructor(public readonly rows: number, public readonly cols: number, initialData?: Complex[][]) {
    if (initialData) {
      this.data = initialData;
    } else {
      this.data = Array.from({ length: rows }, () => 
        Array.from({ length: cols }, () => Complex.ZERO)
      );
    }
  }

  get(r: number, c: number): Complex {
    return this.data[r][c];
  }

  set(r: number, c: number, val: Complex): void {
    this.data[r][c] = val;
  }

  add(other: Matrix): Matrix {
    if (this.rows !== other.rows || this.cols !== other.cols) throw new Error("Dimension mismatch");
    const result = new Matrix(this.rows, this.cols);
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        result.set(r, c, this.get(r, c).add(other.get(r, c)));
      }
    }
    return result;
  }

  mul(other: Matrix): Matrix {
    if (this.cols !== other.rows) throw new Error("Dimension mismatch for multiplication");
    const result = new Matrix(this.rows, other.cols);
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < other.cols; c++) {
        let sum = Complex.ZERO;
        for (let k = 0; k < this.cols; k++) {
          sum = sum.add(this.get(r, k).mul(other.get(k, c)));
        }
        result.set(r, c, sum);
      }
    }
    return result;
  }

  scale(scalar: Complex): Matrix {
    const result = new Matrix(this.rows, this.cols);
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        result.set(r, c, this.get(r, c).mul(scalar));
      }
    }
    return result;
  }

  adjoint(): Matrix {
    const result = new Matrix(this.cols, this.rows);
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        result.set(c, r, this.get(r, c).conjugate());
      }
    }
    return result;
  }

  // Kronecker product
  tensorProduct(other: Matrix): Matrix {
    const rRows = this.rows * other.rows;
    const rCols = this.cols * other.cols;
    const result = new Matrix(rRows, rCols);

    for (let r1 = 0; r1 < this.rows; r1++) {
      for (let c1 = 0; c1 < this.cols; c1++) {
        const val1 = this.get(r1, c1);
        for (let r2 = 0; r2 < other.rows; r2++) {
          for (let c2 = 0; c2 < other.cols; c2++) {
            result.set(r1 * other.rows + r2, c1 * other.cols + c2, val1.mul(other.get(r2, c2)));
          }
        }
      }
    }
    return result;
  }
}
