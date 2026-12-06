import type { UssdCode } from '../../types';
import { filterCodes } from '../filterCodes';

function makeCode(partial: Partial<UssdCode> & { id: string }): UssdCode {
  return {
    name: partial.id,
    code: `#${partial.id}#`,
    variables: [],
    createdAt: 0,
    updatedAt: 0,
    ...partial,
  };
}

const codes: UssdCode[] = [
  makeCode({ id: 'a', name: 'MVola Retrait', code: '#1*4*1*{NUMERO}*{MONTANT}#' }),
  makeCode({ id: 'b', name: 'Orange Crédit', code: '#144*{NUMERO}*{MONTANT}#' }),
  makeCode({ id: 'c', name: 'Solde', code: '#100#' }),
];

describe('filterCodes', () => {
  it('returns the input unchanged when the query is empty or blank', () => {
    expect(filterCodes(codes, '')).toBe(codes);
    expect(filterCodes(codes, '   ')).toBe(codes);
  });

  it('matches a term contained in the name', () => {
    expect(filterCodes(codes, 'mvola').map((c) => c.id)).toEqual(['a']);
  });

  it('matches a fragment contained in the formula', () => {
    expect(filterCodes(codes, '144').map((c) => c.id)).toEqual(['b']);
  });

  it('ignores case', () => {
    expect(filterCodes(codes, 'SOLDE').map((c) => c.id)).toEqual(['c']);
  });

  it('ignores accents', () => {
    expect(filterCodes(codes, 'credit').map((c) => c.id)).toEqual(['b']);
  });

  it('returns an empty list when nothing matches', () => {
    expect(filterCodes(codes, 'introuvable')).toEqual([]);
  });

  it('preserves the input order', () => {
    const result = filterCodes(codes, '#');
    expect(result.map((c) => c.id)).toEqual(['a', 'b', 'c']);
  });
});
