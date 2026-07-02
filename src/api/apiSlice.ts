import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';

import {env} from '../config/env';
import {getAccessToken, refreshAccessToken} from '@services/auth/tokenManager';
import type {RootState} from '@app/store';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: `${env.apiBaseUrl}/api/v1`,
  prepareHeaders: async (headers, {getState}) => {
    const token =
      (getState() as RootState).user.accessToken ?? (await getAccessToken());
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    headers.set('Accept', 'application/json');
    return headers;
  },
});

/**
 * Base query with transparent token refresh on 401.
 * If a request fails with 401 we attempt a single refresh and retry once.
 */
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      result = await rawBaseQuery(args, api, extraOptions);
    }
  }

  return result;
};

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  keepUnusedDataFor: 300, // 5 min default cache, as described in the demo
  tagTypes: [
    'TodayWorkout',
    'TrainingPlan',
    'WorkoutSession',
    'Feed',
    'Post',
    'Challenge',
    'Leaderboard',
    'PremiumContent',
    'User',
    'ShopRecommendation',
  ],
  endpoints: () => ({}),
});
