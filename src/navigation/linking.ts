import type {LinkingOptions} from '@react-navigation/native';

import type {RootStackParamList} from './types';
import {env} from '../config/env';

/**
 * Deep linking configuration. Supports the app's own scheme as well as
 * universal links, enabling navigation to challenges, posts and content from
 * notifications or from the main Gymshark shop app.
 */
export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [env.shopDeepLinkScheme, 'https://app.gymshark.com'],
  config: {
    screens: {
      Main: {
        screens: {
          Train: {
            screens: {
              TrainHome: 'train',
              WorkoutDetail: 'train/workout/:workoutId',
            },
          },
          Community: {
            screens: {
              Feed: 'community',
              PostDetail: 'community/post/:postId',
            },
          },
          Challenges: {
            screens: {
              ChallengeList: 'challenges',
              ChallengeDetail: 'challenges/:challengeId',
            },
          },
          Content: {
            screens: {
              ContentLibrary: 'content',
              ContentDetail: 'content/:contentId',
            },
          },
          Profile: 'profile',
        },
      },
    },
  },
};
