import {Model} from '@nozbe/watermelondb';
import {field, date, children} from '@nozbe/watermelondb/decorators';

export class WorkoutSession extends Model {
  static table = 'workout_sessions';
  static associations = {
    set_logs: {type: 'has_many' as const, foreignKey: 'session_id'},
  };

  @field('workout_id') workoutId!: string;
  @field('title') title!: string;
  @field('status') status!: string;
  @field('started_at') startedAt?: string;
  @field('completed_at') completedAt?: string;
  @field('synced') synced!: boolean;

  @children('set_logs') setLogs!: unknown;
}
