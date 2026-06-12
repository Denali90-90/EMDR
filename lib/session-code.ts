import { customAlphabet } from 'nanoid';

// 6-character alphanumeric codes, excluding ambiguous characters (0/O, 1/I/l)
const nanoid = customAlphabet('23456789ABCDEFGHJKLMNPQRSTUVWXYZ', 6);

export function generateSessionCode(): string {
  return nanoid();
}
