import { resolveLanguage, translate, type TranslationKey } from '../index';

describe('resolveLanguage', () => {
  it('uses French for a French device', () => {
    expect(resolveLanguage('fr')).toBe('fr');
    expect(resolveLanguage('fr-FR')).toBe('fr');
  });

  it('uses English only for an English device', () => {
    expect(resolveLanguage('en')).toBe('en');
  });

  it('falls back to French for any other or unknown language', () => {
    expect(resolveLanguage('es')).toBe('fr');
    expect(resolveLanguage('mg')).toBe('fr');
    expect(resolveLanguage(undefined)).toBe('fr');
  });
});

describe('translate', () => {
  it('returns the string of the active language', () => {
    expect(translate('fr', 'home.emptyTitle')).toBe('Aucun code enregistré');
    expect(translate('en', 'home.emptyTitle')).toBe('No saved codes');
  });

  it('interpolates parameters', () => {
    expect(translate('en', 'home.noResultDescription', { query: 'abc' })).toBe(
      'No code matches "abc".'
    );
    expect(translate('fr', 'backup.doneMerge', { added: 2, updated: 1, ignored: 3 })).toBe(
      'Ajoutés : 2\nMis à jour : 1\nIgnorés : 3'
    );
  });

  it('keeps placeholders when no parameters are provided', () => {
    expect(translate('fr', 'form.codeHint')).toContain('{NOM}');
  });

  it('falls back to the key when it does not exist', () => {
    expect(translate('en', 'unknown.key' as TranslationKey)).toBe('unknown.key');
  });
});
