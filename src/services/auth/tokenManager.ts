import AsyncStorage from '@react-native-async-storage/async-storage';

import {env} from '../../config/env';

const ACCESS_TOKEN_KEY = '@gymshark/access_token';
const REFRESH_TOKEN_KEY = '@gymshark/refresh_token';

let inMemoryAccessToken: string | null = null;

export async function getAccessToken(): Promise<string | null> {
  if (inMemoryAccessToken) {
    return inMemoryAccessToken;
  }
  inMemoryAccessToken = await AsyncStorage.getItem(ACCESS_TOKEN_KEY);
  return inMemoryAccessToken;
}

export async function setTokens(
  accessToken: string,
  refreshToken: string,
): Promise<void> {
  inMemoryAccessToken = accessToken;
  await AsyncStorage.multiSet([
    [ACCESS_TOKEN_KEY, accessToken],
    [REFRESH_TOKEN_KEY, refreshToken],
  ]);
}

export async function clearTokens(): Promise<void> {
  inMemoryAccessToken = null;
  await AsyncStorage.multiRemove([ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY]);
}

/**
 * Attempts to refresh the access token using the stored refresh token.
 * Returns true on success. Used by the RTK Query base query on 401.
 */
export async function refreshAccessToken(): Promise<boolean> {
  const refreshToken = await AsyncStorage.getItem(REFRESH_TOKEN_KEY);
  if (!refreshToken) {
    return false;
  }
  try {
    const response = await fetch(`${env.apiBaseUrl}/api/v1/auth/refresh`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({refreshToken}),
    });
    if (!response.ok) {
      return false;
    }
    const data = (await response.json()) as {
      accessToken: string;
      refreshToken: string;
    };
    await setTokens(data.accessToken, data.refreshToken);
    return true;
  } catch {
    return false;
  }
}
