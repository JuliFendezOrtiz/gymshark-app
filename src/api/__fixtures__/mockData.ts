import type {
  Workout,
  TrainingPlan,
  WeeklyProgress,
  FeedPage,
  Challenge,
  LeaderboardEntry,
  PremiumContent,
  ShopRecommendation,
  User,
} from '@types/domain';

/**
 * Mock fixtures used by the local mock server (MSW) and tests.
 * These mirror the shapes returned by the production backend.
 */

export const mockUser: User = {
  id: 'user-1',
  displayName: 'Alex Carter',
  handle: 'alexlifts',
  membership: 'premium',
  locale: 'en',
  followersCount: 1280,
  followingCount: 312,
};

export const mockPlan: TrainingPlan = {
  id: 'plan-1',
  name: 'Hypertrophy 4-Day Split',
  goal: 'build_muscle',
  level: 'intermediate',
  weeks: 8,
  workoutsPerWeek: 4,
  isActive: true,
};

export const mockWeeklyProgress: WeeklyProgress = {
  completedSessions: 2,
  plannedSessions: 4,
  streakDays: 6,
};

export const mockTodayWorkout: Workout = {
  id: 'workout-1',
  title: 'Push Day — Chest & Triceps',
  estimatedMinutes: 55,
  status: 'not_started',
  scheduledFor: '2026-06-25',
  exercises: [
    {
      id: 'ex-1',
      name: 'Barbell Bench Press',
      videoId: 'cf-stream-bench',
      thumbnailUrl: 'https://cdn.gymshark-app.com/ex/bench.jpg',
      sets: 4,
      reps: 8,
      restSeconds: 90,
      targetMuscle: 'Chest',
    },
    {
      id: 'ex-2',
      name: 'Incline Dumbbell Press',
      videoId: 'cf-stream-incline',
      thumbnailUrl: 'https://cdn.gymshark-app.com/ex/incline.jpg',
      sets: 3,
      reps: 10,
      restSeconds: 75,
      targetMuscle: 'Upper Chest',
    },
    {
      id: 'ex-3',
      name: 'Cable Triceps Pushdown',
      videoId: 'cf-stream-pushdown',
      thumbnailUrl: 'https://cdn.gymshark-app.com/ex/pushdown.jpg',
      sets: 3,
      reps: 12,
      restSeconds: 60,
      targetMuscle: 'Triceps',
    },
  ],
};

export const mockFeed: FeedPage = {
  nextCursor: 'cursor-page-2',
  posts: [
    {
      id: 'post-1',
      author: {
        id: 'user-2',
        displayName: 'Maya Stone',
        handle: 'mayastrong',
        isVerified: true,
      },
      text: 'Smashed a new bench PR today! 💪 100kg x5',
      imageUrls: ['https://cdn.gymshark-app.com/feed/post1.jpg'],
      blurhashes: ['LKO2?U%2Tw=w]~RBVZRi};RPxuwH'],
      linkedWorkoutId: 'workout-1',
      likeCount: 248,
      commentCount: 31,
      likedByMe: false,
      createdAt: '2026-06-25T08:30:00.000Z',
    },
    {
      id: 'post-2',
      author: {
        id: 'user-3',
        displayName: 'Leo Park',
        handle: 'leoruns',
        isVerified: false,
      },
      text: 'Day 18 of the 30 day streak challenge. Who else is in?',
      imageUrls: [],
      blurhashes: [],
      likeCount: 87,
      commentCount: 12,
      likedByMe: true,
      createdAt: '2026-06-25T07:10:00.000Z',
    },
  ],
};

export const mockChallenges: Challenge[] = [
  {
    id: 'challenge-1',
    title: '30 Day Streak',
    description: 'Train every day for 30 days straight.',
    type: 'individual',
    goalValue: 30,
    goalUnit: 'days',
    startDate: '2026-06-01',
    endDate: '2026-06-30',
    participantCount: 5421,
    joined: true,
    myProgress: 18,
    rewardDescription: '15% off your next Gymshark order + exclusive badge',
  },
  {
    id: 'challenge-2',
    title: 'Run 50km in June',
    description: 'Collective challenge: log 50km of running this month.',
    type: 'collective',
    goalValue: 50,
    goalUnit: 'km',
    startDate: '2026-06-01',
    endDate: '2026-06-30',
    participantCount: 12890,
    joined: false,
    myProgress: 0,
    rewardDescription: 'Limited edition running tee',
  },
];

export const mockLeaderboard: LeaderboardEntry[] = [
  {rank: 1, userId: 'user-9', displayName: 'Sara Vidal', progress: 28},
  {rank: 2, userId: 'user-1', displayName: 'Alex Carter', progress: 18},
  {rank: 3, userId: 'user-7', displayName: 'Tom Reed', progress: 17},
];

export const mockPremiumContent: PremiumContent[] = [
  {
    id: 'content-1',
    title: 'Mobility routine with coach Nia',
    description: 'A 20-minute mobility flow to improve your squat depth.',
    type: 'video',
    thumbnailUrl: 'https://cdn.gymshark-app.com/content/mobility.jpg',
    requiredTier: 'premium',
    durationMinutes: 20,
  },
  {
    id: 'content-2',
    title: 'High-protein meal prep guide',
    description: '5 recipes hitting 40g protein each.',
    type: 'recipe',
    thumbnailUrl: 'https://cdn.gymshark-app.com/content/mealprep.jpg',
    requiredTier: 'premium_plus',
  },
];

export const mockRecommendations: ShopRecommendation[] = [
  {
    productId: 'sku-001',
    name: 'Apex Training Shorts',
    imageUrl: 'https://cdn.gymshark-app.com/shop/shorts.jpg',
    priceCents: 3500,
    currency: 'GBP',
    discountPercent: 15,
    deepLink: 'gymshark://products/sku-001',
  },
  {
    productId: 'sku-002',
    name: 'Vital Seamless Tee',
    imageUrl: 'https://cdn.gymshark-app.com/shop/tee.jpg',
    priceCents: 2800,
    currency: 'GBP',
    deepLink: 'gymshark://products/sku-002',
  },
];
