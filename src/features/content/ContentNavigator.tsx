import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useTranslation} from 'react-i18next';

import {ContentLibraryScreen} from './screens/ContentLibraryScreen';
import {ContentDetailScreen} from './screens/ContentDetailScreen';
import type {ContentStackParamList} from '@navigation/types';

const Stack = createNativeStackNavigator<ContentStackParamList>();

export const ContentNavigator: React.FC = () => {
  const {t} = useTranslation();
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ContentLibrary"
        component={ContentLibraryScreen}
        options={{title: t('content.title')}}
      />
      <Stack.Screen
        name="ContentDetail"
        component={ContentDetailScreen}
        options={{title: t('content.detail')}}
      />
    </Stack.Navigator>
  );
};
