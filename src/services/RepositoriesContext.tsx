import React, { createContext, useContext, useMemo } from 'react';
import type { Repositories } from '../data/repositories/types';
import { createRepositories } from './createRepositories';

const RepositoriesContext = createContext<Repositories | null>(null);

export function RepositoriesProvider({ children }: { children: React.ReactNode }) {
  const repos = useMemo(() => createRepositories(), []);
  return (
    <RepositoriesContext.Provider value={repos}>{children}</RepositoriesContext.Provider>
  );
}

export function useRepositories(): Repositories {
  const ctx = useContext(RepositoriesContext);
  if (!ctx) throw new Error('useRepositories must be used within RepositoriesProvider');
  return ctx;
}
