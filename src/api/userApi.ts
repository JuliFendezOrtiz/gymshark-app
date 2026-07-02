import {apiSlice} from './apiSlice';
import type {OnboardingProfile, User, TrainingPlan} from '@types/domain';

interface OnboardingRequest {
  goal: OnboardingProfile['goal'];
  experience: OnboardingProfile['experience'];
  daysPerWeek: number;
}

interface OnboardingResponse {
  profile: OnboardingProfile;
  recommendedPlan: TrainingPlan;
}

export const userApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getCurrentUser: builder.query<User, void>({
      query: () => '/users/me',
      providesTags: ['User'],
    }),

    submitOnboarding: builder.mutation<OnboardingResponse, OnboardingRequest>({
      query: body => ({
        url: '/users/onboarding',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User', 'TrainingPlan', 'TodayWorkout'],
    }),

    followUser: builder.mutation<{following: boolean}, {userId: string}>({
      query: ({userId}) => ({
        url: `/users/${userId}/follow`,
        method: 'POST',
      }),
      invalidatesTags: ['User'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetCurrentUserQuery,
  useSubmitOnboardingMutation,
  useFollowUserMutation,
} = userApi;
