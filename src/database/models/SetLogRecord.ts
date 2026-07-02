import {Model} from '@nozbe/watermelondb';
import {field, relation} from '@nozbe/watermelondb/decorators';

export class SetLogRecord extends Model {
  static table = 'set_logs';
  static associations = {
    workout_sessions: {type: 'belongs_to' as const, key: 'session_id'},
  };

  @field('session_id') sessionId!: string;
  @field('exercise_id') exerciseId!: string;
  @field('set_number') setNumber!: number;
  @field('weight_kg') weightKg!: number;
  @field('reps') reps!: number;
  @field('completed') completed!: boolean;
  @field('recorded_at') recordedAt!: string;

  @relation('workout_sessions', 'session_id') session!: unknown;
}
