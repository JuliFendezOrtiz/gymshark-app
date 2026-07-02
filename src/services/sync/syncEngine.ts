import NetInfo from '@react-native-community/netinfo';

import {database} from '@database/index';
import {trainingApi} from '@api/trainingApi';
import type {AppDispatch} from '@app/store';
import type {SetLog} from '@types/domain';
import {captureError, trackEvent} from '../observability';

interface PendingSession {
  sessionId: string;
  exerciseId: string;
  sets: SetLog[];
  clientUpdatedAt: string;
}

/**
 * Offline-first sync engine for training sessions.
 *
 * Set logs recorded during a workout are persisted locally (WatermelonDB) in a
 * pending queue. When connectivity is available we flush the queue to the
 * backend. Conflict policy: the client always wins, because the local data
 * reflects what the user actually did at the gym.
 */
export class SyncEngine {
  private flushing = false;

  constructor(private readonly dispatch: AppDispatch) {}

  /** Subscribe to connectivity changes and flush when we come back online. */
  bootstrap(): () => void {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected) {
        void this.flush();
      }
    });
    // Attempt an initial flush in case there are leftovers from a previous run.
    void this.flush();
    return unsubscribe;
  }

  async enqueue(session: PendingSession): Promise<void> {
    await database.write(async () => {
      const collection = database.get('pending_sync');
      await collection.create((record: any) => {
        record.sessionId = session.sessionId;
        record.exerciseId = session.exerciseId;
        record.payload = JSON.stringify(session.sets);
        record.clientUpdatedAt = session.clientUpdatedAt;
      });
    });
    void this.flush();
  }

  async flush(): Promise<void> {
    if (this.flushing) {
      return;
    }
    const netState = await NetInfo.fetch();
    if (!netState.isConnected) {
      return;
    }

    this.flushing = true;
    try {
      const collection = database.get('pending_sync');
      const pending = await collection.query().fetch();
      if (pending.length === 0) {
        return;
      }

      const batch: PendingSession[] = pending.map((record: any) => ({
        sessionId: record.sessionId,
        exerciseId: record.exerciseId,
        sets: JSON.parse(record.payload) as SetLog[],
        clientUpdatedAt: record.clientUpdatedAt,
      }));

      const result = await this.dispatch(
        trainingApi.endpoints.syncSessions.initiate({pending: batch}),
      ).unwrap();

      // On success, clear the queued records.
      await database.write(async () => {
        await Promise.all(pending.map((record: any) => record.destroyPermanently()));
      });

      trackEvent('sync.flush_success', {count: result.synced});
    } catch (error) {
      // Keep the queue intact; we'll retry on the next connectivity event.
      captureError(error, {scope: 'SyncEngine.flush'});
    } finally {
      this.flushing = false;
    }
  }
}

let engine: SyncEngine | null = null;

export function getSyncEngine(dispatch: AppDispatch): SyncEngine {
  if (!engine) {
    engine = new SyncEngine(dispatch);
  }
  return engine;
}
