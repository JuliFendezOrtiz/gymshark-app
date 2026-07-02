import {useEffect, useRef} from 'react';
import {AppState, type AppStateStatus} from 'react-native';

import {useAppDispatch, useAppSelector} from '@app/hooks';
import {
  leaderboardSnapshot,
  leaderboardEntryUpdated,
  setConnectionState,
} from '../challengesSlice';
import {challengesApi} from '@api/challengesApi';
import {
  LeaderboardSocket,
  type LeaderboardEvent,
} from '@services/realtime/LeaderboardSocket';
import type {LeaderboardEntry} from '@types/domain';

/**
 * Subscribes to the real-time leaderboard for a challenge.
 *
 * - Opens a WebSocket via `LeaderboardSocket` (exponential backoff + polling
 *   fallback baked in).
 * - Forces an immediate reconnect + refetch when the app returns to the
 *   foreground, to guarantee fresh data.
 */
export function useLeaderboard(challengeId: string) {
  const dispatch = useAppDispatch();
  const leaderboard = useAppSelector(state => state.challenges.leaderboard);
  const connection = useAppSelector(state => state.challenges.connection);
  const socketRef = useRef<LeaderboardSocket | null>(null);

  useEffect(() => {
    const pollFallback = async () => {
      try {
        const entries = await dispatch(
          challengesApi.endpoints.getLeaderboard.initiate(challengeId, {
            forceRefetch: true,
          }),
        ).unwrap();
        dispatch(leaderboardSnapshot(entries));
      } catch {
        // ignore — will retry on next interval
      }
    };

    const handleEvent = (event: LeaderboardEvent) => {
      if (event.type === 'snapshot') {
        dispatch(leaderboardSnapshot(event.payload as LeaderboardEntry[]));
      } else if (event.type === 'entry_updated') {
        dispatch(leaderboardEntryUpdated(event.payload as LeaderboardEntry));
      }
    };

    const socket = new LeaderboardSocket(
      challengeId,
      handleEvent,
      state => dispatch(setConnectionState(state)),
      pollFallback,
    );
    socketRef.current = socket;
    socket.connect();

    const appStateSub = AppState.addEventListener(
      'change',
      (status: AppStateStatus) => {
        if (status === 'active') {
          socket.forceReconnect();
          void pollFallback();
        }
      },
    );

    return () => {
      socket.disconnect();
      appStateSub.remove();
    };
  }, [challengeId, dispatch]);

  return {leaderboard, connection};
}
