import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useTranslation} from 'react-i18next';

import {TrainHomeScreen} from './screens/TrainHomeScreen';
import {WorkoutDetailScreen} from './screens/WorkoutDetailScreen';
import {WorkoutSummaryScreen} from './screens/WorkoutSummaryScreen';
import type {TrainStackParamList} from '@navigation/types';

const Stack = createNativeStackNavigator<TrainStackParamList>();

export const TrainNavigator: React.FC = () => {
  const {t} = useTranslation();
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="TrainHome"
        component={TrainHomeScreen}
        options={{title: t('train.title')}}
      />
      <Stack.Screen
        name="WorkoutDetail"
        component={WorkoutDetailScreen}
        options={{title: t('train.workout')}}
      />
      <Stack.Screen
        name="WorkoutSummary"
        component={WorkoutSummaryScreen}
        options={{title: t('train.summary'), presentation: 'modal'}}
      />
    </Stack.Navigator>
  );
};
