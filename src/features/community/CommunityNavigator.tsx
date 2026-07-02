import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useTranslation} from 'react-i18next';

import {FeedScreen} from './screens/FeedScreen';
import {PostDetailScreen} from './screens/PostDetailScreen';
import {ComposerScreen} from './screens/ComposerScreen';
import type {CommunityStackParamList} from '@navigation/types';

const Stack = createNativeStackNavigator<CommunityStackParamList>();

export const CommunityNavigator: React.FC = () => {
  const {t} = useTranslation();
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Feed"
        component={FeedScreen}
        options={{title: t('community.title')}}
      />
      <Stack.Screen
        name="PostDetail"
        component={PostDetailScreen}
        options={{title: t('community.post')}}
      />
      <Stack.Screen
        name="Composer"
        component={ComposerScreen}
        options={{title: t('community.newPost'), presentation: 'modal'}}
      />
    </Stack.Navigator>
  );
};
