import {apiSlice} from './apiSlice';
import type {ShopRecommendation} from '@types/domain';

interface RecommendationArg {
  context: 'challenge_completed' | 'workout_completed' | 'home';
  contextId?: string;
}

export const shopApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    // Contextual cross-sell: the backend returns relevant products based on
    // the provided context (e.g. a completed challenge).
    getRecommendations: builder.query<ShopRecommendation[], RecommendationArg>({
      query: ({context, contextId}) => {
        const params = new URLSearchParams({context});
        if (contextId) {
          params.append('contextId', contextId);
        }
        return `/shop/recommendations?${params.toString()}`;
      },
      providesTags: ['ShopRecommendation'],
    }),
  }),
  overrideExisting: false,
});

export const {useGetRecommendationsQuery} = shopApi;
