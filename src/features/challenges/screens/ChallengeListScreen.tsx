import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useTranslation} from 'react-i18next';

import {useGetChallengesQuery} from '@api/challengesApi';
import {ChallengeCard} from '../components/ChallengeCard';
import {EmptyState} from '@components/common/EmptyState';
import {colors, spacing} from '@theme/index';
import type {ChallengesStackParamList} from '@navigation/types';

type Nav = NativeStackNavigationProp<ChallengesStackParamList, 'ChallengeList'>;

export const ChallengeListScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const {t} = useTranslation();
  const {data: challenges, isFetching, refetch} = useGetChallengesQuery();

  return (
    <View style={styles.container}>
      <FlatList
        data={challenges ?? []}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.content}
        refreshing={isFetching}
        onRefresh={refetch}
        renderItem={({item}) => (
          <ChallengeCard
            challenge={item}
            onPress={() =>
              navigation.navigate('ChallengeDetail', {challengeId: item.id})
            }
          />
        )}
        ListEmptyComponent={
          !isFetching ? (
            <EmptyState
              title={t('challenges.emptyTitle')}
              message={t('challenges.emptyMessage')}
            />
          ) : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  content: {padding: spacing.lg},
});
