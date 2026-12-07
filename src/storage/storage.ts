import { createMMKV } from 'react-native-mmkv';

import { mergeCodes as mergeCodeLists, type MergeResult } from '../lib/backup';
import type { UssdCode } from '../types';

const storage = createMMKV({ id: 'meky' });
const CODES_KEY = 'ussd.codes';

function readAll(): UssdCode[] {
  const raw = storage.getString(CODES_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(codes: UssdCode[]): void {
  storage.set(CODES_KEY, JSON.stringify(codes));
}

export function listCodes(): UssdCode[] {
  return readAll().sort(
    (a, b) => Number(b.pinned === true) - Number(a.pinned === true) || a.createdAt - b.createdAt
  );
}

export function getCode(id: string): UssdCode | undefined {
  return readAll().find((code) => code.id === id);
}

export function saveCode(code: UssdCode): void {
  const codes = readAll();
  const index = codes.findIndex((item) => item.id === code.id);
  if (index >= 0) {
    codes[index] = code;
  } else {
    codes.push(code);
  }
  writeAll(codes);
}

export function replaceAllCodes(codes: UssdCode[]): void {
  writeAll(codes);
}

export function mergeCodes(incoming: UssdCode[]): MergeResult {
  const result = mergeCodeLists(readAll(), incoming);
  writeAll(result.codes);
  return result;
}

export function togglePinned(id: string): UssdCode | undefined {
  const codes = readAll();
  const code = codes.find((item) => item.id === id);
  if (!code) return undefined;
  code.pinned = code.pinned !== true;
  writeAll(codes);
  return code;
}

export function deleteCode(id: string): void {
  writeAll(readAll().filter((code) => code.id !== id));
}

export function generateId(): string {
  let id: string;
  do {
    id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  } while (getCode(id));
  return id;
}