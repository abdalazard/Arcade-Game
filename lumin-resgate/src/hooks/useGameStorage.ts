// src/hooks/useGameStorage.ts
import { useState, useEffect, useCallback } from 'react';

// No futuro, a gente pode trocar essa interface para usar os endpoints do Supabase
interface GameStorage {
  getItem: (key: string) => any;
  setItem: <T>(key: string, value: T) => void;
}

// Implementação com localStorage
const localStorageAdapter: GameStorage = {
  getItem: (key) => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error reading from localStorage for key "${key}":`, error);
      return null;
    }
  },
  setItem: (key, value) => {
    try {
      const valueToStore = JSON.stringify(value);
      window.localStorage.setItem(key, valueToStore);
    } catch (error) {
      console.error(`Error writing to localStorage for key "${key}":`, error);
    }
  },
};

// O Hook que os componentes vão usar
export const useGameStorage = () => {
  // Por enquanto, usamos o adapter do localStorage diretamente.
  // No futuro, podemos adicionar lógica aqui para escolher entre localStorage e Supabase.
  const storage = localStorageAdapter;

  // Exemplo de função que poderíamos adicionar no futuro:
  const savePlayerProgress = useCallback((level: number, score: number) => {
    console.log(`Saving progress for level ${level} with score ${score}`);
    storage.setItem('playerProgress', { level, score });
  }, [storage]);

  const loadPlayerProgress = useCallback(() => {
    console.log('Loading player progress...');
    return storage.getItem('playerProgress');
  }, [storage]);

  return { savePlayerProgress, loadPlayerProgress };
};