import reducer, {
  setActiveChallenge,
  leaderboardSnapshot,
  leaderboardEntryUpdated,
  setConnectionState,
} from '@features/challenges/challengesSlice';
import type {LeaderboardEntry} from '@types/domain';

const entry = (
  userId: string,
  progress: number,
  rank = 0,
): LeaderboardEntry => ({
  rank,
  userId,
  displayName: userId,
  progress,
});

describe('challengesSlice', () => {
  it('sets a snapshot of the leaderboard', () => {
    const state = reducer(
      undefined,
      leaderboardSnapshot([entry('a', 10, 1), entry('b', 5, 2)]),
    );
    expect(state.leaderboard).toHaveLength(2);
  });

  it('re-sorts and re-ranks when an entry is updated', () => {
    let state = reducer(
      undefined,
      leaderboardSnapshot([entry('a', 10, 1), entry('b', 5, 2)]),
    );
    // b overtakes a
    state = reducer(state, leaderboardEntryUpdated(entry('b', 20)));

    expect(state.leaderboard[0].userId).toBe('b');
    expect(state.leaderboard[0].rank).toBe(1);
    expect(state.leaderboard[1].userId).toBe('a');
    expect(state.leaderboard[1].rank).toBe(2);
  });

  it('adds a brand new entry from a real-time event', () => {
    let state = reducer(undefined, leaderboardSnapshot([entry('a', 10, 1)]));
    state = reducer(state, leaderboardEntryUpdated(entry('c', 15)));

    expect(state.leaderboard.map(e => e.userId)).toContain('c');
    expect(state.leaderboard[0].userId).toBe('c');
  });

  it('resets the leaderboard when the active challenge changes', () => {
    let state = reducer(undefined, leaderboardSnapshot([entry('a', 10, 1)]));
    state = reducer(state, setActiveChallenge('challenge-2'));

    expect(state.activeChallengeId).toBe('challenge-2');
    expect(state.leaderboard).toHaveLength(0);
  });

  it('tracks the connection state', () => {
    const state = reducer(undefined, setConnectionState('polling'));
    expect(state.connection).toBe('polling');
  });
});
