import type {NavigatorScreenParams} from '@react-navigation/native';

export type TrainStackParamList = {
  TrainHome: undefined;
  WorkoutDetail: {workoutId: string};
  WorkoutSummary: {sessionId: string};
};

export type CommunityStackParamList = {
  Feed: undefined;
  PostDetail: {postId: string};
  Composer: undefined;
};

export type ChallengesStackParamList = {
  ChallengeList: undefined;
  ChallengeDetail: {challengeId: string};
  ChallengeReward: {challengeId: string};
};

export type ContentStackParamList = {
  ContentLibrary: undefined;
  ContentDetail: {contentId: string};
};

export type MainTabParamList = {
  Train: NavigatorScreenParams<TrainStackParamList>;
  Community: NavigatorScreenParams<CommunityStackParamList>;
  Challenges: NavigatorScreenParams<ChallengesStackParamList>;
  Content: NavigatorScreenParams<ContentStackParamList>;
  Profile: undefined;
};

export type RootStackParamList = {
  Onboarding: undefined;
  Main: NavigatorScreenParams<MainTabParamList>;
};
