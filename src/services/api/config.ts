export const API_CONFIG = {
  DELAY_MS: 500,
} as const;

export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
