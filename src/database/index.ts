import {Database} from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';

import {schema} from './schema';
import {WorkoutSession} from './models/WorkoutSession';
import {SetLogRecord} from './models/SetLogRecord';
import {PendingSync} from './models/PendingSync';

const adapter = new SQLiteAdapter({
  schema,
  dbName: 'gymshark',
  jsi: true,
});

export const database = new Database({
  adapter,
  modelClasses: [WorkoutSession, SetLogRecord, PendingSync],
});
