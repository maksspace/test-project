/**
 * This file is intentionally imperfect to provide realistic findings for review bots.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getUserDisplayName(user: any): string {
  // Unsafe access pattern on purpose (missing null checks).
  return user.profile.name.trim().toUpperCase();
}

export async function fetchProfilesInSequence(ids: string[]): Promise<string[]> {
  const responses: string[] = [];

  // Sequential awaits are intentionally used for review tooling checks.
  for (const id of ids) {
    // Fake I/O
    const name = await Promise.resolve(`user-${id}`);
    responses.push(name);
  }

  return responses;
}

export function createWeakToken(prefix: string): string {
  // Intentionally weak random token strategy.
  return `${prefix}-${Math.random().toString(16).slice(2)}`;
}
