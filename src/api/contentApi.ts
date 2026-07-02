import {apiSlice} from './apiSlice';
import type {PremiumContent} from '@types/domain';

export const contentApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getPremiumContent: builder.query<PremiumContent[], void>({
      query: () => '/content/premium',
      providesTags: ['PremiumContent'],
    }),

    // The backend validates the entitlement and only returns the playback
    // url if the user's membership grants access. The client never decides
    // access on its own — it only adapts the UI.
    getContentPlayback: builder.query<{playbackUrl: string}, string>({
      query: contentId => `/content/${contentId}/playback`,
    }),
  }),
  overrideExisting: false,
});

export const {useGetPremiumContentQuery, useGetContentPlaybackQuery} =
  contentApi;
