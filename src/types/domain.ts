/** Shared domain types for the Gymshark Training & Community App. */

export type FitnessGoal = 'build_muscle' | 'lose_fat' | 'improve_endurance';
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';
export type MembershipTier = 'free' | 'premium' | 'premium_plus';
export type Locale = 'en' | 'es' | 'de';

export interface OnboardingProfile {
  goal: FitnessGoal;
  experience: ExperienceLevel;
  daysPerWeek: number;
  completed: boolean;
  skipped: boolean;
}

export interface User {
  id: string;
  displayName: string;
  handle: string;
  avatarUrl?: string;
  membership: MembershipTier;
  locale: Locale;
  followersCount: number;
  followingCount: number;
}

export interface Exercise {
  id: string;
  name: string;
  videoId: string; // Cloudflare Stream id
  thumbnailUrl: string;
  sets: number;
  reps: number;
  restSeconds: number;
  targetMuscle: string;
}

export interface SetLog {
  setNumber: number;
  weightKg: number;
  reps: number;
  completed: boolean;
  recordedAt: string; // ISO timestamp
}

export interface ExerciseProgress {
  exerciseId: string;
  logs: SetLog[];
}

export type SessionStatus = 'not_started' | 'in_progress' | 'completed';

export interface Workout {
  id: string;
  title: string;
  estimatedMinutes: number;
  exercises: Exercise[];
  status: SessionStatus;
  scheduledFor: string; // ISO date
}

export interface TrainingPlan {
  id: string;
  name: string;
  goal: FitnessGoal;
  level: ExperienceLevel;
  weeks: number;
  workoutsPerWeek: number;
  isActive: boolean;
}

export interface WeeklyProgress {
  completedSessions: number;
  plannedSessions: number;
  streakDays: number;
}

export interface PostAuthor {
  id: string;
  displayName: string;
  handle: string;
  avatarUrl?: string;
  isVerified: boolean;
}

export interface FeedPost {
  id: string;
  author: PostAuthor;
  text: string;
  imageUrls: string[];
  blurhashes: string[];
  linkedWorkoutId?: string;
  likeCount: number;
  commentCount: number;
  likedByMe: boolean;
  createdAt: string;
}

export interface FeedPage {
  posts: FeedPost[];
  nextCursor: string | null;
}

export type ChallengeType = 'individual' | 'collective';

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: ChallengeType;
  goalValue: number;
  goalUnit: string; // e.g. 'days', 'km'
  startDate: string;
  endDate: string;
  participantCount: number;
  joined: boolean;
  myProgress: number;
  rewardDescription: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  avatarUrl?: string;
  progress: number;
}

export interface PremiumContent {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'article' | 'recipe' | 'plan';
  thumbnailUrl: string;
  requiredTier: MembershipTier;
  durationMinutes?: number;
}

export interface ShopRecommendation {
  productId: string;
  name: string;
  imageUrl: string;
  priceCents: number;
  currency: string;
  discountPercent?: number;
  deepLink: string;
}
