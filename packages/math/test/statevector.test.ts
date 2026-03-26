import { describe, it, expect } from 'vitest';
import { Statevector, Complex, Matrix } from '../src';

const H = new Matrix(2, 2, [
  [new Complex(1/Math.SQRT2, 0), new Complex(1/Math.SQRT2, 0)],
  [new Complex(1/Math.SQRT2, 0), new Complex(-1/Math.SQRT2, 0)]
]);

const CNOT = new Matrix(4, 4, [
  [Complex.ONE, Complex.ZERO, Complex.ZERO, Complex.ZERO],
  [Complex.ZERO, Complex.ONE, Complex.ZERO, Complex.ZERO],
  [Complex.ZERO, Complex.ZERO, Complex.ZERO, Complex.ONE],
  [Complex.ZERO, Complex.ZERO, Complex.ONE, Complex.ZERO]
]);

describe('Statevector Physics Correctness', () => {
  it('Hadamard preserves norm = 1', () => {
    let sv = Statevector.createZeroState(1); // |0>
    expect(sv.normSq()).toBeCloseTo(1.0);
    sv = sv.applyMatrix(H);
    expect(sv.normSq()).toBeCloseTo(1.0);
    expect(sv.data[0].r).toBeCloseTo(1/Math.SQRT2);
    expect(sv.data[1].r).toBeCloseTo(1/Math.SQRT2);
  });

  it('H + CNOT creates Bell state (norm = 1)', () => {
    let sv = Statevector.createZeroState(2); // |00>
    
    // Apply H to qubit 0: H tensor I
    const I = new Matrix(2, 2, [[Complex.ONE, Complex.ZERO], [Complex.ZERO, Complex.ONE]]);
    const H_tensor_I = H.tensorProduct(I);
    sv = sv.applyMatrix(H_tensor_I);
    expect(sv.normSq()).toBeCloseTo(1.0);
    
    // Apply CNOT (q0 control, q1 target)
    sv = sv.applyMatrix(CNOT);
    expect(sv.normSq()).toBeCloseTo(1.0);

    // Expected |00> + |11> / sqrt(2)
    // Indexes: 0 (|00>), 3 (|11>)
    expect(sv.data[0].r).toBeCloseTo(1/Math.SQRT2);
    expect(sv.data[1].magSq()).toBeCloseTo(0);
    expect(sv.data[2].magSq()).toBeCloseTo(0);
    expect(sv.data[3].r).toBeCloseTo(1/Math.SQRT2);
  });
});
