import AsyncStorage from "@react-native-async-storage/async-storage";
import { DFMSession } from "../types/dfm";

/**
 * Get all stored DFM sessions
 * 
 */
const STORAGE_KEY = "@dfm_sessions";

export async function getSessions(): Promise<DFMSession[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const sessions: DFMSession[] = JSON.parse(raw);

    // Sort by most recent first
    return sessions.sort(
      (a, b) =>
        new Date(b.completedAt).getTime() -
        new Date(a.completedAt).getTime()
    );
  } catch (error) {
    console.error("Failed to load sessions", error);
    return [];
  }
}

/**
 * Save a new DFM session
 */
export async function saveSession(session: DFMSession): Promise<void> {
  try {
    const existing = await getSessions();
    const updated = [session, ...existing];

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error("Failed to save session", error);
  }
}
