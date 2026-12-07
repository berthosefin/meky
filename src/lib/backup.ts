import type { UssdCode, Variable } from '../types';

export const BACKUP_FORMAT = 'meky.codes';
export const BACKUP_VERSION = 1;

export interface BackupFile {
  format: string;
  version: number;
  exportedAt: string;
  appVersion: string;
  codes: UssdCode[];
}

export interface MergeResult {
  codes: UssdCode[];
  added: number;
  updated: number;
  ignored: number;
}

export type BackupErrorReason = 'invalid' | 'unsupported-version';

export class BackupError extends Error {
  constructor(
    public readonly reason: BackupErrorReason,
    message: string
  ) {
    super(message);
    this.name = 'BackupError';
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isValidVariable(value: unknown): value is Variable {
  return (
    isRecord(value) &&
    isNonEmptyString(value.name) &&
    (value.type === 'phone' || value.type === 'amount' || value.type === 'text') &&
    typeof value.placeholder === 'string'
  );
}

function isValidCode(value: unknown): value is UssdCode {
  return (
    isRecord(value) &&
    isNonEmptyString(value.id) &&
    isNonEmptyString(value.name) &&
    isNonEmptyString(value.code) &&
    Array.isArray(value.variables) &&
    value.variables.every(isValidVariable) &&
    typeof value.createdAt === 'number' &&
    typeof value.updatedAt === 'number' &&
    (value.pinned === undefined || typeof value.pinned === 'boolean')
  );
}

export function serializeBackup(
  codes: UssdCode[],
  appVersion: string,
  exportedAt: string = new Date().toISOString()
): BackupFile {
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt,
    appVersion,
    codes,
  };
}

export function parseBackup(raw: string): BackupFile {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new BackupError('invalid', 'Le fichier n’est pas un JSON valide.');
  }

  if (!isRecord(parsed)) {
    throw new BackupError('invalid', 'Le fichier n’est pas une sauvegarde Meky.');
  }
  if (parsed.format !== BACKUP_FORMAT || !Array.isArray(parsed.codes)) {
    throw new BackupError('invalid', 'Le fichier n’est pas une sauvegarde Meky.');
  }
  if (parsed.version !== BACKUP_VERSION) {
    throw new BackupError('unsupported-version', 'Cette version de sauvegarde n’est pas prise en charge.');
  }
  if (typeof parsed.exportedAt !== 'string' || typeof parsed.appVersion !== 'string') {
    throw new BackupError('invalid', 'La sauvegarde est incomplète.');
  }
  if (!parsed.codes.every(isValidCode)) {
    throw new BackupError('invalid', 'La sauvegarde contient un code invalide.');
  }

  const codes = parsed.codes as UssdCode[];
  const ids = new Set<string>();
  for (const code of codes) {
    if (ids.has(code.id)) {
      throw new BackupError('invalid', 'La sauvegarde contient des codes en double.');
    }
    ids.add(code.id);
  }

  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: parsed.exportedAt,
    appVersion: parsed.appVersion,
    codes,
  };
}

export function mergeCodes(existing: UssdCode[], incoming: UssdCode[]): MergeResult {
  const merged = [...existing];
  const indexById = new Map(existing.map((code, index) => [code.id, index]));

  let added = 0;
  let updated = 0;
  let ignored = 0;

  for (const code of incoming) {
    const index = indexById.get(code.id);
    if (index === undefined) {
      indexById.set(code.id, merged.length);
      merged.push(code);
      added += 1;
    } else if (code.updatedAt > merged[index].updatedAt) {
      merged[index] = code;
      updated += 1;
    } else {
      ignored += 1;
    }
  }

  return { codes: merged, added, updated, ignored };
}
