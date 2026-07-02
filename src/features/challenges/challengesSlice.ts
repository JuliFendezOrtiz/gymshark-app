import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import type {LeaderboardEntry} from '@types/domain';

type ConnectionState = 'connecting' | 'connected' | 'reconnecting' | 'polling';

interface ChallengesState {
  activeChallengeId: string | null;
  // Real-time leaderboard kept up to date via WebSocket
  leaderboard: LeaderboardEntry[];
  connection: ConnectionState;
}

const initialState: ChallengesState = {
  activeChallengeId: null,
  leaderboard: [],
  connection: 'connecting',
};

const challengesSlice = createSlice({
  name: 'challenges',
  initialState,
  reducers: {
    setActiveChallenge(state, action: PayloadAction<string | null>) {
      state.activeChallengeId = action.payload;
      state.leaderboard = [];
    },
    leaderboardSnapshot(state, action: PayloadAction<LeaderboardEntry[]>) {
      state.leaderboard = action.payload;
    },
    leaderboardEntryUpdated(state, action: PayloadAction<LeaderboardEntry>) {
      const idx = state.leaderboard.findIndex(
        e => e.userId === action.payload.userId,
      );
      if (idx >= 0) {
        state.leaderboard[idx] = action.payload;
      } else {
        state.leaderboard.push(action.payload);
      }
      state.leaderboard.sort((a, b) => b.progress - a.progress);
      state.leaderboard.forEach((entry, i) => {
        entry.rank = i + 1;
      });
    },
    setConnectionState(state, action: PayloadAction<ConnectionState>) {
      state.connection = action.payload;
    },
  },
});

export const {
  setActiveChallenge,
  leaderboardSnapshot,
  leaderboardEntryUpdated,
  setConnectionState,
} = challengesSlice.actions;

export default challengesSlice.reducer;
