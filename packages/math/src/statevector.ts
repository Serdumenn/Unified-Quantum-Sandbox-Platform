import { Complex } from './complex';
import { Matrix } from './matrix';

export class Statevector {
  constructor(public data: Complex[]) {}

  /** Create a base |0...0> state for N qubits */
  static createZeroState(numQubits: number): Statevector {
    const size = 1 << numQubits; // 2^N
    const data = Array.from({ length: size }, () => Complex.ZERO);
    data[0] = Complex.ONE; 
    return new Statevector(data);
  }

  get length(): number {
    return this.data.length;
  }

  applyMatrix(mat: Matrix): Statevector {
    if (mat.cols !== this.length) throw new Error("Matrix and Statevector dimension mismatch");
    const newData = Array.from({ length: this.length }, () => Complex.ZERO);
    
    for (let r = 0; r < mat.rows; r++) {
      let sum = Complex.ZERO;
      for (let c = 0; c < mat.cols; c++) {
        sum = sum.add(mat.get(r, c).mul(this.data[c]));
      }
      newData[r] = sum;
    }
    return new Statevector(newData);
  }

  probability(index: number): number {
    return this.data[index].magSq();
  }

  normSq(): number {
    return this.data.reduce((sum, c) => sum + c.magSq(), 0);
  }

  normalize(): void {
    const norm = Math.sqrt(this.normSq());
    if (norm > 0) {
      this.data = this.data.map(c => c.scale(1 / norm));
    }
  }

  clone(): Statevector {
    return new Statevector(this.data.map(c => c.clone()));
  }
}
