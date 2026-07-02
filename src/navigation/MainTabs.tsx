import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useTranslation} from 'react-i18next';

import {colors} from '@theme/index';
import type {MainTabParamList} from './types';
import {TrainNavigator} from '@features/training/TrainNavigator';
import {CommunityNavigator} from '@features/community/CommunityNavigator';
import {ChallengesNavigator} from '@features/challenges/ChallengesNavigator';
import {ContentNavigator} from '@features/content/ContentNavigator';
import {ProfileScreen} from '@features/user/ProfileScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainTabs: React.FC = () => {
  const {t} = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.brandBlack,
        tabBarInactiveTintColor: colors.grey500,
      }}>
      <Tab.Screen
        name="Train"
        component={TrainNavigator}
        options={{tabBarLabel: t('tabs.train')}}
      />
      <Tab.Screen
        name="Community"
        component={CommunityNavigator}
        options={{tabBarLabel: t('tabs.community')}}
      />
      <Tab.Screen
        name="Challenges"
        component={ChallengesNavigator}
        options={{tabBarLabel: t('tabs.challenges')}}
      />
      <Tab.Screen
        name="Content"
        component={ContentNavigator}
        options={{tabBarLabel: t('tabs.content')}}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{tabBarLabel: t('tabs.profile')}}
      />
    </Tab.Navigator>
  );
};
