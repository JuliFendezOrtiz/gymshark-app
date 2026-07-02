import reducer, {
  startSession,
  recordSet,
  completeSession,
  clearPendingSync,
  resetSession,
} from '@features/training/trainingSlice';
import type {SetLog} from '@types/domain';

const aLog = (setNumber: number, weightKg = 60): SetLog => ({
  setNumber,
  weightKg,
  reps: 10,
  completed: true,
  recordedAt: '2026-06-25T10:00:00.000Z',
});

describe('trainingSlice', () => {
  it('starts a session and marks it in progress', () => {
    const state = reducer(
      undefined,
      startSession({sessionId: 's1', workoutId: 'w1'}),
    );
    expect(state.sessionId).toBe('s1');
    expect(state.workoutId).toBe('w1');
    expect(state.status).toBe('in_progress');
  });

  it('records a set and queues it for sync', () => {
    let state = reducer(
      undefined,
      startSession({sessionId: 's1', workoutId: 'w1'}),
    );
    state = reducer(state, recordSet({exerciseId: 'e1', log: aLog(1)}));

    expect(state.logs.e1).toHaveLength(1);
    expect(state.logs.e1[0].weightKg).toBe(60);
    expect(state.pendingSync).toContain('s1');
  });

  it('overwrites a set log with the same set number', () => {
    let state = reducer(
      undefined,
      startSession({sessionId: 's1', workoutId: 'w1'}),
    );
    state = reducer(state, recordSet({exerciseId: 'e1', log: aLog(1, 60)}));
    state = reducer(state, recordSet({exerciseId: 'e1', log: aLog(1, 65)}));

    expect(state.logs.e1).toHaveLength(1);
    expect(state.logs.e1[0].weightKg).toBe(65);
  });

  it('clears a pending sync entry', () => {
    let state = reducer(
      undefined,
      startSession({sessionId: 's1', workoutId: 'w1'}),
    );
    state = reducer(state, recordSet({exerciseId: 'e1', log: aLog(1)}));
    state = reducer(state, clearPendingSync('s1'));

    expect(state.pendingSync).not.toContain('s1');
  });

  it('marks the session as completed', () => {
    let state = reducer(
      undefined,
      startSession({sessionId: 's1', workoutId: 'w1'}),
    );
    state = reducer(state, completeSession());
    expect(state.status).toBe('completed');
  });

  it('resets back to the initial state', () => {
    let state = reducer(
      undefined,
      startSession({sessionId: 's1', workoutId: 'w1'}),
    );
    state = reducer(state, resetSession());
    expect(state.sessionId).toBeNull();
    expect(state.status).toBe('not_started');
  });
});
