import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthSession } from '../types/models';

const SESSION_KEY = 'teamchat_auth_session';

export async function saveSession(session: AuthSession): Promise<void> {
  try {
    await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
  } catch {
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
}

export async function loadSession(): Promise<AuthSession | null> {
  try {
    const raw = await SecureStore.getItemAsync(SESSION_KEY);
    if (raw) return JSON.parse(raw) as AuthSession;
  } catch {
    // Fallback for web or environments without SecureStore
  }
  const fallback = await AsyncStorage.getItem(SESSION_KEY);
  return fallback ? (JSON.parse(fallback) as AuthSession) : null;
}

export async function clearSession(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(SESSION_KEY);
  } catch {
    // ignore
  }
  await AsyncStorage.removeItem(SESSION_KEY);
}

export async function getCachedJson<T>(key: string): Promise<T | null> {
  const raw = await AsyncStorage.getItem(key);
  return raw ? (JSON.parse(raw) as T) : null;
}

export async function setCachedJson<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}
