/**
 * App secrets.
 * BUG: hardcoded API key committed to source control.
 */

// BUG (Hardcoded Secret): never commit real secrets to the repo.
export const API_KEY = 'fake-secret-123';

export const config = {
  apiKey: API_KEY,
  baseUrl: 'https://api.example.com',
};
