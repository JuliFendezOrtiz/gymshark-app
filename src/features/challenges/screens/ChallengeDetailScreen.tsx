import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {useNavigation, useRoute, type RouteProp} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useTranslation} from 'react-i18next';

import {
  useGetChallengeByIdQuery,
  useJoinChallengeMutation,
} from '@api/challengesApi';
import {useLeaderboard} from '../hooks/useLeaderboard';
import {LeaderboardRow} from '../components/LeaderboardRow';
import {ProgressBar} from '@components/common/ProgressBar';
import {Button} from '@components/common/Button';
import {useAppSelector} from '@app/hooks';
import {colors, radius, spacing, typography} from '@theme/index';
import type {ChallengesStackParamList} from '@navigation/types';

type Nav = NativeStackNavigationProp<ChallengesStackParamList, 'ChallengeDetail'>;
type Route = RouteProp<ChallengesStackParamList, 'ChallengeDetail'>;

export const ChallengeDetailScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const {params} = useRoute<Route>();
  const {t} = useTranslation();
  const userId = useAppSelector(state => state.user.id);
  const {data: challenge} = useGetChallengeByIdQuery(params.challengeId);
  const [joinChallenge, {isLoading: isJoining}] = useJoinChallengeMutation();
  const {leaderboard, connection} = useLeaderboard(params.challengeId);

  if (!challenge) {
    return <View style={styles.container} />;
  }

  const ratio =
    challenge.goalValue > 0 ? challenge.myProgress / challenge.goalValue : 0;
  const completed = challenge.myProgress >= challenge.goalValue;

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={leaderboard}
      keyExtractor={item => item.userId}
      renderItem={({item}) => (
        <LeaderboardRow entry={item} isMe={item.userId === userId} />
      )}
      ListHeaderComponent={
        <View>
          <Text style={styles.title}>{challenge.title}</Text>
          <Text style={styles.description}>{challenge.description}</Text>

          <View style={styles.connectionRow}>
            <View
              style={[
                styles.dot,
                {
                  backgroundColor:
                    connection === 'connected'
                      ? colors.success
                      : connection === 'polling'
                        ? colors.warning
                        : colors.grey300,
                },
              ]}
            />
            <Text style={styles.connectionText}>
              {t(`challenges.connection.${connection}`)}
            </Text>
          </View>

          {challenge.joined ? (
            <View style={styles.progressBlock}>
              <ProgressBar progress={ratio} />
              <Text style={styles.progressText}>
                {challenge.myProgress} / {challenge.goalValue}{' '}
                {challenge.goalUnit}
              </Text>
              {completed ? (
                <Button
                  label={t('challenges.claimReward')}
                  onPress={() =>
                    navigation.navigate('ChallengeReward', {
                      challengeId: challenge.id,
                    })
                  }
                  testID="claim-reward"
                />
              ) : null}
            </View>
          ) : (
            <Button
              label={t('challenges.join')}
              loading={isJoining}
              onPress={() => joinChallenge({challengeId: challenge.id})}
              testID="join-challenge"
            />
          )}

          <Text style={styles.leaderboardTitle}>
            {t('challenges.leaderboard')}
          </Text>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  content: {padding: spacing.lg},
  title: {...typography.display},
  description: {
    ...typography.body,
    color: colors.grey500,
    marginVertical: spacing.md,
  },
  connectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  dot: {width: 8, height: 8, borderRadius: radius.pill},
  connectionText: {...typography.caption, color: colors.grey500},
  progressBlock: {marginVertical: spacing.md, gap: spacing.sm},
  progressText: {...typography.caption, color: colors.grey700},
  leaderboardTitle: {...typography.h2, marginVertical: spacing.lg},
});
