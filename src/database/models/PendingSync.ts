import {Model} from '@nozbe/watermelondb';
import {field} from '@nozbe/watermelondb/decorators';

/** A queued mutation awaiting upload to the backend sync endpoint. */
export class PendingSync extends Model {
  static table = 'pending_sync';

  @field('session_id') sessionId!: string;
  @field('exercise_id') exerciseId!: string;
  @field('payload') payload!: string;
  @field('client_updated_at') clientUpdatedAt!: string;
}
