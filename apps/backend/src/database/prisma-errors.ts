import { Prisma } from '../generated/prisma/client.js';

export const RECORD_NOT_FOUND = 'P2025';
export const FOREIGN_KEY_VIOLATION = 'P2003';

/** Resolves to `null` when the query fails with the given Prisma error code; rethrows the rest. */
export async function nullOnPrismaError<T>(query: Promise<T>, code: string): Promise<T | null> {
  try {
    return await query;
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === code) {
      return null;
    }
    throw error;
  }
}
