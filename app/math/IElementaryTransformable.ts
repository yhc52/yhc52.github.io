import type { Fraction } from './Fraction';

export interface IElementaryTransformable<TSelf extends IElementaryTransformable<TSelf>> {
  clone(): TSelf;

  toLatex(): string;

  swapRow(a: number, b: number): TSelf;
  swapColumn(a: number, b: number): TSelf;

  rowMulK(row: number, k: Fraction): TSelf;
  columnMulK(column: number, k: Fraction): TSelf;

  rowAddKRow(a: number, k: Fraction, b: number): TSelf;
  columnAddKColumn(a: number, k: Fraction, b: number): TSelf;
}
