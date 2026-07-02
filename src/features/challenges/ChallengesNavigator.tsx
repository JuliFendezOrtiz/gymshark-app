import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useTranslation} from 'react-i18next';

import {ChallengeListScreen} from './screens/ChallengeListScreen';
import {ChallengeDetailScreen} from './screens/ChallengeDetailScreen';
import {ChallengeRewardScreen} from './screens/ChallengeRewardScreen';
import type {ChallengesStackParamList} from '@navigation/types';

const Stack = createNativeStackNavigator<ChallengesStackParamList>();

export const ChallengesNavigator: React.FC = () => {
  const {t} = useTranslation();
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ChallengeList"
        component={ChallengeListScreen}
        options={{title: t('challenges.title')}}
      />
      <Stack.Screen
        name="ChallengeDetail"
        component={ChallengeDetailScreen}
        options={{title: t('challenges.detail')}}
      />
      <Stack.Screen
        name="ChallengeReward"
        component={ChallengeRewardScreen}
        options={{title: t('challenges.reward'), presentation: 'modal'}}
      />
    </Stack.Navigator>
  );
};
