import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
const SESSION_KEY = 'teamchat_auth_session';
export async function saveSession(session) {
    try {
        await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
    }
    catch {
        await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
}
export async function loadSession() {
    try {
        const raw = await SecureStore.getItemAsync(SESSION_KEY);
        if (raw)
            return JSON.parse(raw);
    }
    catch {
        // Fallback for web or environments without SecureStore
    }
    const fallback = await AsyncStorage.getItem(SESSION_KEY);
    return fallback ? JSON.parse(fallback) : null;
}
export async function clearSession() {
    try {
        await SecureStore.deleteItemAsync(SESSION_KEY);
    }
    catch {
        // ignore
    }
    await AsyncStorage.removeItem(SESSION_KEY);
}
export async function getCachedJson(key) {
    const raw = await AsyncStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
}
export async function setCachedJson(key, value) {
    await AsyncStorage.setItem(key, JSON.stringify(value));
}
