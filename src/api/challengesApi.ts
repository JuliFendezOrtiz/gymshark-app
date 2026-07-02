import {apiSlice} from './apiSlice';
import type {Challenge, LeaderboardEntry} from '@types/domain';

export const challengesApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getChallenges: builder.query<Challenge[], void>({
      query: () => '/challenges',
      providesTags: ['Challenge'],
    }),

    getChallengeById: builder.query<Challenge, string>({
      query: id => `/challenges/${id}`,
      providesTags: (_res, _err, id) => [{type: 'Challenge', id}],
    }),

    getLeaderboard: builder.query<LeaderboardEntry[], string>({
      query: challengeId => `/challenges/${challengeId}/leaderboard`,
      providesTags: (_res, _err, id) => [{type: 'Leaderboard', id}],
    }),

    joinChallenge: builder.mutation<{joined: boolean}, {challengeId: string}>({
      query: ({challengeId}) => ({
        url: `/challenges/${challengeId}/join`,
        method: 'POST',
      }),
      invalidatesTags: (_res, _err, {challengeId}) => [
        'Challenge',
        {type: 'Challenge', id: challengeId},
        {type: 'Leaderboard', id: challengeId},
      ],
    }),

    claimReward: builder.mutation<
      {rewardCode: string},
      {challengeId: string}
    >({
      query: ({challengeId}) => ({
        url: `/challenges/${challengeId}/reward/claim`,
        method: 'POST',
      }),
      invalidatesTags: ['Challenge'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetChallengesQuery,
  useGetChallengeByIdQuery,
  useGetLeaderboardQuery,
  useJoinChallengeMutation,
  useClaimRewardMutation,
} = challengesApi;
