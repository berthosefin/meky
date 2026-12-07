import { createMMKV } from 'react-native-mmkv';

import type { Language } from '../i18n';

const storage = createMMKV({ id: 'meky' });
const LANGUAGE_KEY = 'app.language';

export function getLanguage(): Language | undefined {
  const value = storage.getString(LANGUAGE_KEY);
  return value === 'fr' || value === 'en' ? value : undefined;
}

export function setLanguage(language: Language): void {
  storage.set(LANGUAGE_KEY, language);
}
