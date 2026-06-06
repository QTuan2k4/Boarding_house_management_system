export const parseSearchTokens = (query: string): string[] => {
  if (!query || !query.trim()) return [];
  return query.trim().replace(/\s+/g, ' ').toLowerCase().split(' ').filter(Boolean);
};

export const matchesAllTokens = (target: string, tokens: string[]): boolean => {
  if (tokens.length === 0) return true;
  const lowerTarget = target.toLowerCase();
  return tokens.every((token) => lowerTarget.includes(token));
};
