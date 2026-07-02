import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {GoalScreen} from './screens/GoalScreen';
import {ExperienceScreen} from './screens/ExperienceScreen';
import {FrequencyScreen} from './screens/FrequencyScreen';
import {SummaryScreen} from './screens/SummaryScreen';

export type OnboardingStackParamList = {
  Goal: undefined;
  Experience: undefined;
  Frequency: undefined;
  Summary: undefined;
};

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export const OnboardingNavigator: React.FC = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      gestureEnabled: true,
    }}>
    <Stack.Screen name="Goal" component={GoalScreen} />
    <Stack.Screen name="Experience" component={ExperienceScreen} />
    <Stack.Screen name="Frequency" component={FrequencyScreen} />
    <Stack.Screen name="Summary" component={SummaryScreen} />
  </Stack.Navigator>
);
