import { describe, it, expect } from 'vitest';
import { Complex, Fourier } from '../src';

describe('1D Fast Fourier Transform (FFT)', () => {
  it('Should transform and inverse transform recovering original array (Parseval)', () => {
    // 4 length array
    const original = [
      new Complex(1, 0),
      new Complex(2, 0),
      new Complex(3, 0),
      new Complex(4, 0)
    ];

    const kSpace = Fourier.fft1d(original);
    const recovered = Fourier.ifft1d(kSpace);

    for(let i=0; i<original.length; i++) {
      expect(recovered[i].r).toBeCloseTo(original[i].r);
      expect(recovered[i].i).toBeCloseTo(original[i].i);
    }
  });

  it('Should throw error if array length is not power of 2', () => {
    const invalidArray = [Complex.ONE, Complex.I, Complex.ZERO];
    expect(() => Fourier.fft1d(invalidArray)).toThrow(/power of 2/);
  });
});
