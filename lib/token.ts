const LP1_TOKEN_TTL_MS = 72 * 60 * 60 * 1000;

export function isLp1TokenExpired(createdAt: string): boolean {
  const created = new Date(createdAt).getTime();
  return Date.now() - created > LP1_TOKEN_TTL_MS;
}
