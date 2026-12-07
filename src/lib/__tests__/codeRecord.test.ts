import type { UssdCode } from '../../types';
import { buildCodeRecord } from '../codeRecord';

function makeCode(partial: Partial<UssdCode> & { id: string }): UssdCode {
  return {
    name: partial.id,
    code: `#${partial.id}#`,
    variables: [],
    createdAt: 100,
    updatedAt: 100,
    ...partial,
  };
}

describe('buildCodeRecord', () => {
  it('keeps the pinned state when editing an existing code', () => {
    const initial = makeCode({ id: 'a', pinned: true });
    const result = buildCodeRecord(initial, 'a', 'Renamed', '#200#', [], 500);

    expect(result.pinned).toBe(true);
    expect(result.id).toBe('a');
    expect(result.createdAt).toBe(100);
    expect(result.updatedAt).toBe(500);
  });

  it('keeps the unpinned state of an existing code', () => {
    const initial = makeCode({ id: 'a', pinned: false });
    expect(buildCodeRecord(initial, 'a', 'Rename', '#200#', [], 500).pinned).toBe(false);
  });

  it('creates a new code without pinned state', () => {
    const result = buildCodeRecord(undefined, 'new', 'New', '#100#', [], 500);

    expect(result.pinned).toBeUndefined();
    expect(result.createdAt).toBe(500);
    expect(result.updatedAt).toBe(500);
  });

  it('replaces the variables with the ones detected from the new formula', () => {
    const initial = makeCode({
      id: 'a',
      variables: [{ name: 'OLD', type: 'text', placeholder: 'old' }],
    });
    const variables = [{ name: 'NEW', type: 'amount' as const, placeholder: 'new' }];

    expect(buildCodeRecord(initial, 'a', 'A', '#1*{NEW}#', variables, 500).variables).toEqual(
      variables
    );
  });
});
