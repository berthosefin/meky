jest.mock('react-native-mmkv', () => {
  const store = new Map<string, string>();
  return {
    __store: store,
    createMMKV: () => ({
      getString: (key: string) => store.get(key),
      set: (key: string, value: string) => {
        store.set(key, value);
      },
    }),
  };
});

import { getLanguage, setLanguage } from '../preferences';

const store = jest.requireMock('react-native-mmkv').__store as Map<string, string>;

describe('language preference', () => {
  beforeEach(() => {
    store.clear();
  });

  it('persists a valid language', () => {
    setLanguage('en');
    expect(getLanguage()).toBe('en');
    setLanguage('fr');
    expect(getLanguage()).toBe('fr');
  });

  it('returns undefined when nothing is stored', () => {
    expect(getLanguage()).toBeUndefined();
  });

  it('ignores an unknown stored value', () => {
    store.set('app.language', 'es');
    expect(getLanguage()).toBeUndefined();
  });
});
