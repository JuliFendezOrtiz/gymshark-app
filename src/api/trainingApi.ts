import {apiSlice} from './apiSlice';
import type {
  Workout,
  TrainingPlan,
  WeeklyProgress,
  SetLog,
} from '@types/domain';

interface CompleteSessionRequest {
  sessionId: string;
  logs: {exerciseId: string; sets: SetLog[]}[];
}

interface SyncSessionsRequest {
  pending: {
    sessionId: string;
    exerciseId: string;
    sets: SetLog[];
    clientUpdatedAt: string;
  }[];
}

export const trainingApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getTodayWorkout: builder.query<Workout, void>({
      query: () => '/training/today',
      providesTags: ['TodayWorkout'],
      keepUnusedDataFor: 300, // 5 min cache, refreshed on completeSession
    }),

    getActivePlan: builder.query<TrainingPlan, void>({
      query: () => '/training/plan/active',
      providesTags: ['TrainingPlan'],
    }),

    getWeeklyProgress: builder.query<WeeklyProgress, void>({
      query: () => '/training/progress/weekly',
      providesTags: ['TodayWorkout'],
    }),

    getWorkoutById: builder.query<Workout, string>({
      query: id => `/training/workouts/${id}`,
      providesTags: (_res, _err, id) => [{type: 'WorkoutSession', id}],
    }),

    completeSession: builder.mutation<{success: boolean}, CompleteSessionRequest>(
      {
        query: ({sessionId, logs}) => ({
          url: `/training/sessions/${sessionId}/complete`,
          method: 'POST',
          body: {logs},
        }),
        // Invalidates TodayWorkout so the home screen refreshes automatically
        invalidatesTags: ['TodayWorkout', 'TrainingPlan'],
      },
    ),

    syncSessions: builder.mutation<{synced: number}, SyncSessionsRequest>({
      query: body => ({
        url: '/training/sessions/sync',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['TodayWorkout'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetTodayWorkoutQuery,
  useGetActivePlanQuery,
  useGetWeeklyProgressQuery,
  useGetWorkoutByIdQuery,
  useCompleteSessionMutation,
  useSyncSessionsMutation,
} = trainingApi;
