import { Complex, Matrix } from '@uqsp/math';

export const GATES = {
  I: new Matrix(2, 2, [[Complex.ONE, Complex.ZERO], [Complex.ZERO, Complex.ONE]]),
  X: new Matrix(2, 2, [[Complex.ZERO, Complex.ONE], [Complex.ONE, Complex.ZERO]]),
  Y: new Matrix(2, 2, [[Complex.ZERO, new Complex(0, -1)], [Complex.I, Complex.ZERO]]),
  Z: new Matrix(2, 2, [[Complex.ONE, Complex.ZERO], [Complex.ZERO, new Complex(-1, 0)]]),
  H: new Matrix(2, 2, [
    [new Complex(1/Math.SQRT2, 0), new Complex(1/Math.SQRT2, 0)],
    [new Complex(1/Math.SQRT2, 0), new Complex(-1/Math.SQRT2, 0)]
  ])
};

// CNOT is a 4x4 matrix
export const CNOT = new Matrix(4, 4, [
  [Complex.ONE, Complex.ZERO, Complex.ZERO, Complex.ZERO],
  [Complex.ZERO, Complex.ONE, Complex.ZERO, Complex.ZERO],
  [Complex.ZERO, Complex.ZERO, Complex.ZERO, Complex.ONE],
  [Complex.ZERO, Complex.ZERO, Complex.ONE, Complex.ZERO]
]);
