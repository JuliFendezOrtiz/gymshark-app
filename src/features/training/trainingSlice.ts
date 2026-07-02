import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import type {SetLog, SessionStatus} from '@types/domain';

interface ActiveSessionState {
  sessionId: string | null;
  workoutId: string | null;
  status: SessionStatus;
  startedAt: string | null;
  // exerciseId -> set logs (kept in memory + mirrored to WatermelonDB)
  logs: Record<string, SetLog[]>;
  // Pending mutations queued while offline
  pendingSync: string[];
}

const initialState: ActiveSessionState = {
  sessionId: null,
  workoutId: null,
  status: 'not_started',
  startedAt: null,
  logs: {},
  pendingSync: [],
};

const trainingSlice = createSlice({
  name: 'training',
  initialState,
  reducers: {
    startSession(
      state,
      action: PayloadAction<{sessionId: string; workoutId: string}>,
    ) {
      state.sessionId = action.payload.sessionId;
      state.workoutId = action.payload.workoutId;
      state.status = 'in_progress';
      state.startedAt = new Date().toISOString();
      state.logs = {};
    },
    recordSet(
      state,
      action: PayloadAction<{exerciseId: string; log: SetLog}>,
    ) {
      const {exerciseId, log} = action.payload;
      if (!state.logs[exerciseId]) {
        state.logs[exerciseId] = [];
      }
      const existing = state.logs[exerciseId].findIndex(
        l => l.setNumber === log.setNumber,
      );
      if (existing >= 0) {
        state.logs[exerciseId][existing] = log;
      } else {
        state.logs[exerciseId].push(log);
      }
      if (state.sessionId && !state.pendingSync.includes(state.sessionId)) {
        state.pendingSync.push(state.sessionId);
      }
    },
    completeSession(state) {
      state.status = 'completed';
    },
    clearPendingSync(state, action: PayloadAction<string>) {
      state.pendingSync = state.pendingSync.filter(
        id => id !== action.payload,
      );
    },
    resetSession() {
      return initialState;
    },
  },
});

export const {
  startSession,
  recordSet,
  completeSession,
  clearPendingSync,
  resetSession,
} = trainingSlice.actions;

export default trainingSlice.reducer;
