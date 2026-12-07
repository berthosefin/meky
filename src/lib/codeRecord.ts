import type { UssdCode, Variable } from '../types';

export function buildCodeRecord(
  initial: UssdCode | undefined,
  id: string,
  name: string,
  code: string,
  variables: Variable[],
  now: number
): UssdCode {
  return {
    id,
    name,
    code,
    variables,
    createdAt: initial?.createdAt ?? now,
    updatedAt: now,
    pinned: initial?.pinned,
  };
}
