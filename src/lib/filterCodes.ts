import type { UssdCode } from '../types';

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function filterCodes(codes: UssdCode[], query: string): UssdCode[] {
  const needle = normalize(query.trim());
  if (!needle) return codes;
  return codes.filter(
    (code) => normalize(code.name).includes(needle) || normalize(code.code).includes(needle)
  );
}
