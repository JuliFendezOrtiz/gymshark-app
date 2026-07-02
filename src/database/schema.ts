import {appSchema, tableSchema} from '@nozbe/watermelondb';

/**
 * WatermelonDB schema for offline-first persistence.
 *
 * - `workout_sessions`: locally cached active session data.
 * - `set_logs`: individual set entries recorded during a workout.
 * - `pending_sync`: queue of mutations awaiting upload to the backend.
 */
export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'workout_sessions',
      columns: [
        {name: 'workout_id', type: 'string', isIndexed: true},
        {name: 'title', type: 'string'},
        {name: 'status', type: 'string'},
        {name: 'started_at', type: 'string', isOptional: true},
        {name: 'completed_at', type: 'string', isOptional: true},
        {name: 'synced', type: 'boolean'},
      ],
    }),
    tableSchema({
      name: 'set_logs',
      columns: [
        {name: 'session_id', type: 'string', isIndexed: true},
        {name: 'exercise_id', type: 'string', isIndexed: true},
        {name: 'set_number', type: 'number'},
        {name: 'weight_kg', type: 'number'},
        {name: 'reps', type: 'number'},
        {name: 'completed', type: 'boolean'},
        {name: 'recorded_at', type: 'string'},
      ],
    }),
    tableSchema({
      name: 'pending_sync',
      columns: [
        {name: 'session_id', type: 'string', isIndexed: true},
        {name: 'exercise_id', type: 'string'},
        {name: 'payload', type: 'string'},
        {name: 'client_updated_at', type: 'string'},
      ],
    }),
  ],
});
