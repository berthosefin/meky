import type { UssdCode } from '../../types';
import { BackupError, mergeCodes, parseBackup, serializeBackup } from '../backup';

function makeCode(partial: Partial<UssdCode> & { id: string }): UssdCode {
  return {
    name: partial.id,
    code: `#${partial.id}#`,
    variables: [],
    createdAt: 1,
    updatedAt: 1,
    ...partial,
  };
}

describe('serializeBackup', () => {
  it('produces a versioned backup containing every code', () => {
    const code = makeCode({
      id: 'a',
      name: 'MVola Retrait',
      code: '#1*4*{NUMERO}*{MONTANT}#',
      variables: [
        { name: 'NUMERO', type: 'phone', placeholder: 'Ex: 0340000000' },
        { name: 'MONTANT', type: 'amount', placeholder: 'Ex: 5000' },
      ],
      pinned: true,
    });

    const backup = serializeBackup([code], '1.1.0', '2026-12-07T10:00:00.000Z');

    expect(backup).toEqual({
      format: 'meky.codes',
      version: 1,
      exportedAt: '2026-12-07T10:00:00.000Z',
      appVersion: '1.1.0',
      codes: [code],
    });
    expect(backup.codes[0].pinned).toBe(true);
    expect(backup.codes[0].variables).toEqual(code.variables);
  });
});

describe('parseBackup', () => {
  it('reads a valid backup', () => {
    const code = makeCode({ id: 'a', pinned: true });
    const raw = JSON.stringify(serializeBackup([code], '1.1.0'));

    expect(parseBackup(raw).codes).toEqual([code]);
  });

  it('rejects invalid JSON', () => {
    expect(() => parseBackup('{ invalid')).toThrow(BackupError);
    try {
      parseBackup('{ invalid');
    } catch (error) {
      expect((error as BackupError).reason).toBe('invalid');
    }
  });

  it('rejects a file with the wrong format', () => {
    const raw = JSON.stringify({ format: 'other', version: 1, codes: [] });
    expect(() => parseBackup(raw)).toThrow(BackupError);
  });

  it('rejects an unknown backup version', () => {
    const raw = JSON.stringify({
      format: 'meky.codes',
      version: 99,
      exportedAt: '2026-12-07T10:00:00.000Z',
      appVersion: '1.1.0',
      codes: [],
    });
    try {
      parseBackup(raw);
      throw new Error('should have thrown');
    } catch (error) {
      expect((error as BackupError).reason).toBe('unsupported-version');
    }
  });

  it('rejects a backup containing an invalid code', () => {
    const raw = JSON.stringify({
      format: 'meky.codes',
      version: 1,
      exportedAt: '2026-12-07T10:00:00.000Z',
      appVersion: '1.1.0',
      codes: [{ id: 'a', name: '', code: '#100#', variables: [], createdAt: 1, updatedAt: 1 }],
    });
    expect(() => parseBackup(raw)).toThrow(BackupError);
  });

  it('rejects duplicate ids', () => {
    const code = makeCode({ id: 'a' });
    const raw = JSON.stringify(serializeBackup([code, code], '1.1.0'));
    expect(() => parseBackup(raw)).toThrow(BackupError);
  });
});

describe('mergeCodes', () => {
  it('adds missing codes, updates newer ones and ignores older ones', () => {
    const existing = [makeCode({ id: 'a', updatedAt: 10 })];
    const incoming = [
      makeCode({ id: 'a', name: 'newer', updatedAt: 20 }),
      makeCode({ id: 'b', updatedAt: 5 }),
      makeCode({ id: 'c', updatedAt: 30 }),
    ];

    const result = mergeCodes(existing, incoming);

    expect(result.added).toBe(2);
    expect(result.updated).toBe(1);
    expect(result.ignored).toBe(0);
    expect(result.codes.map((code) => code.id)).toEqual(['a', 'b', 'c']);
    expect(result.codes[0].name).toBe('newer');
  });

  it('preserves pinned fields and variables', () => {
    const existing = [makeCode({ id: 'a', pinned: true })];
    const incoming = [
      makeCode({
        id: 'b',
        pinned: true,
        variables: [{ name: 'X', type: 'text', placeholder: 'x' }],
      }),
    ];

    const result = mergeCodes(existing, incoming);

    expect(result.codes[0].pinned).toBe(true);
    expect(result.codes[1].pinned).toBe(true);
    expect(result.codes[1].variables).toEqual(incoming[0].variables);
  });

  it('is idempotent when importing the same backup twice', () => {
    const existing = [makeCode({ id: 'a', updatedAt: 10 })];
    const incoming = [makeCode({ id: 'a', updatedAt: 10 }), makeCode({ id: 'b', updatedAt: 5 })];

    const first = mergeCodes(existing, incoming);
    const second = mergeCodes(first.codes, incoming);

    expect(second.added).toBe(0);
    expect(second.updated).toBe(0);
    expect(second.ignored).toBe(2);
    expect(second.codes).toHaveLength(2);
  });

  it('ignores an older version of an existing code', () => {
    const existing = [makeCode({ id: 'a', name: 'current', updatedAt: 20 })];
    const incoming = [makeCode({ id: 'a', name: 'old', updatedAt: 10 })];

    const result = mergeCodes(existing, incoming);

    expect(result.ignored).toBe(1);
    expect(result.updated).toBe(0);
    expect(result.codes[0].name).toBe('current');
  });
});
