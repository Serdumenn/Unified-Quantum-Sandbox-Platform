import { Complex } from './complex';

export class Fourier {
  /**
   * In-place Radix-2 Cooley-Tukey FFT
   * Array length MUST be a power of 2.
   * @param x Array of complex numbers
   * @param inverse If true, computes IFFT instead
   */
  static transformInPlace(x: Complex[], inverse: boolean = false): void {
    const N = x.length;
    if ((N & (N - 1)) !== 0) {
      throw new Error("FFT array length must be a power of 2");
    }

    // Bit-reversal permutation
    let j = 0;
    for (let i = 0; i < N - 1; i++) {
        if (i < j) {
            const temp = x[i];
            x[i] = x[j];
            x[j] = temp;
        }
        let m = N >> 1;
        while (j >= m) {
            j -= m;
            m >>= 1;
        }
        j += m;
    }

    // Cooley-Tukey decimation in time
    for (let size = 2; size <= N; size *= 2) {
        const halfSize = size / 2;
        const angle = (inverse ? 2 : -2) * Math.PI / size;
        const wLen = new Complex(Math.cos(angle), Math.sin(angle));

        for (let i = 0; i < N; i += size) {
            let w = Complex.ONE;
            for (let k = 0; k < halfSize; k++) {
                const u = x[i + k];
                const v = x[i + k + halfSize].mul(w);
                x[i + k] = u.add(v);
                x[i + k + halfSize] = u.sub(v);
                w = w.mul(wLen);
            }
        }
    }

    if (inverse) {
      const scale = 1 / N;
      for (let i = 0; i < N; i++) {
          x[i] = x[i].scale(scale);
      }
    }
  }

  static fft1d(array: Complex[]): Complex[] {
    const copy = array.map(c => c.clone());
    this.transformInPlace(copy, false);
    return copy;
  }

  static ifft1d(array: Complex[]): Complex[] {
    const copy = array.map(c => c.clone());
    this.transformInPlace(copy, true);
    return copy;
  }
}
