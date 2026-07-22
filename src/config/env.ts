export type DataSourceMode = 'mock' | 'http';

export function getDataSource(): DataSourceMode {
  const raw = process.env.EXPO_PUBLIC_DATA_SOURCE ?? 'mock';
  return raw === 'http' ? 'http' : 'mock';
}

export function getApiBaseUrl(): string {
  return process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';
}
