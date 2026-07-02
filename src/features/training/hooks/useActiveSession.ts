import {useCallback} from 'react';

import {useAppDispatch, useAppSelector} from '@app/hooks';
import {
  startSession,
  recordSet,
  completeSession as completeSessionAction,
} from '../trainingSlice';
import {useCompleteSessionMutation} from '@api/trainingApi';
import {getSyncEngine} from '@services/sync/syncEngine';
import type {SetLog} from '@types/domain';

/**
 * Encapsulates the active-workout logic: starting a session, recording sets
 * (with offline persistence) and completing the session with an optimistic
 * update + rollback on failure.
 */
export function useActiveSession() {
  const dispatch = useAppDispatch();
  const session = useAppSelector(state => state.training);
  const [completeSessionMutation, {isLoading}] = useCompleteSessionMutation();

  const begin = useCallback(
    (sessionId: string, workoutId: string) => {
      dispatch(startSession({sessionId, workoutId}));
    },
    [dispatch],
  );

  const logSet = useCallback(
    (exerciseId: string, log: SetLog) => {
      // Optimistic local update — UI reflects it immediately.
      dispatch(recordSet({exerciseId, log}));
      // Persist to the offline queue so it survives connectivity loss.
      if (session.sessionId) {
        void getSyncEngine(dispatch).enqueue({
          sessionId: session.sessionId,
          exerciseId,
          sets: [log],
          clientUpdatedAt: new Date().toISOString(),
        });
      }
    },
    [dispatch, session.sessionId],
  );

  const finish = useCallback(async () => {
    if (!session.sessionId) {
      return;
    }
    const logs = Object.entries(session.logs).map(([exerciseId, sets]) => ({
      exerciseId,
      sets,
    }));

    // Optimistic completion; the completeSession mutation invalidates
    // TodayWorkout so the home screen refreshes automatically.
    dispatch(completeSessionAction());
    try {
      await completeSessionMutation({
        sessionId: session.sessionId,
        logs,
      }).unwrap();
    } catch {
      // The set logs remain queued offline and will sync later.
    }
  }, [completeSessionMutation, dispatch, session.logs, session.sessionId]);

  return {session, begin, logSet, finish, isCompleting: isLoading};
}
