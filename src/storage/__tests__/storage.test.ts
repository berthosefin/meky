jest.mock('react-native-mmkv', () => {
  const store = new Map<string, string>();
  return {
    createMMKV: () => ({
      getString: (key: string) => store.get(key),
      set: (key: string, value: string) => {
        store.set(key, value);
      },
    }),
  };
});

import type { UssdCode } from '../../types';
import { deleteCode, listCodes, mergeCodes, replaceAllCodes, saveCode, togglePinned } from '../storage';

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

beforeEach(() => {
  for (const code of listCodes()) {
    deleteCode(code.id);
  }
});

describe('listCodes', () => {
  it('lists pinned codes first, then the rest by creation date', () => {
    saveCode(makeCode({ id: 'old', createdAt: 1 }));
    saveCode(makeCode({ id: 'pinned', createdAt: 3, pinned: true }));
    saveCode(makeCode({ id: 'recent', createdAt: 2 }));

    expect(listCodes().map((code) => code.id)).toEqual(['pinned', 'old', 'recent']);
  });

  it('treats a code without a pinned field as not pinned', () => {
    saveCode(makeCode({ id: 'legacy', createdAt: 2 }));
    saveCode(makeCode({ id: 'pinned', createdAt: 1, pinned: true }));

    const [first, second] = listCodes();
    expect(first.id).toBe('pinned');
    expect(second.id).toBe('legacy');
    expect(second.pinned).toBeUndefined();
  });
});

describe('replaceAllCodes', () => {
  it('replaces the whole notebook', () => {
    saveCode(makeCode({ id: 'old' }));
    const incoming = [makeCode({ id: 'new', pinned: true })];

    replaceAllCodes(incoming);

    expect(listCodes().map((code) => code.id)).toEqual(['new']);
    expect(listCodes()[0].pinned).toBe(true);
  });
});

describe('mergeCodes', () => {
  it('merges incoming codes and preserves favorites', () => {
    saveCode(makeCode({ id: 'a', updatedAt: 10 }));
    const incoming = [makeCode({ id: 'a', updatedAt: 20, pinned: true }), makeCode({ id: 'b' })];

    const result = mergeCodes(incoming);

    expect(result.added).toBe(1);
    expect(result.updated).toBe(1);
    expect(listCodes().map((code) => code.id)).toEqual(['a', 'b']);
    expect(listCodes()[0].pinned).toBe(true);
  });
});

describe('togglePinned', () => {
  it('pins and unpins a code while preserving updatedAt', () => {
    saveCode(makeCode({ id: 'a', createdAt: 1, updatedAt: 42 }));

    const pinned = togglePinned('a');
    expect(pinned?.pinned).toBe(true);
    expect(listCodes()[0].pinned).toBe(true);
    expect(listCodes()[0].updatedAt).toBe(42);

    const unpinned = togglePinned('a');
    expect(unpinned?.pinned).toBe(false);
    expect(listCodes()[0].pinned).toBe(false);
  });

  it('returns undefined for an unknown id', () => {
    expect(togglePinned('missing')).toBeUndefined();
  });
});
