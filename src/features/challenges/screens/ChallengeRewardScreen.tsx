import React from 'react';
import {ActivityIndicator, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {useNavigation, useRoute, type RouteProp} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';

import {
  useClaimRewardMutation,
  useGetChallengeByIdQuery,
} from '@api/challengesApi';
import {useGetRecommendationsQuery} from '@api/shopApi';
import {ShopRecommendationStrip} from '@features/shop/ShopRecommendationStrip';
import {Button} from '@components/common/Button';
import {colors, spacing, typography} from '@theme/index';
import type {ChallengesStackParamList} from '@navigation/types';

type Route = RouteProp<ChallengesStackParamList, 'ChallengeReward'>;

export const ChallengeRewardScreen: React.FC = () => {
  const navigation = useNavigation();
  const {params} = useRoute<Route>();
  const {t} = useTranslation();
  const {data: challenge} = useGetChallengeByIdQuery(params.challengeId);
  const [claimReward, {data: reward, isLoading}] = useClaimRewardMutation();
  // Contextual cross-sell after completing a challenge.
  const {data: recommendations} = useGetRecommendationsQuery({
    context: 'challenge_completed',
    contextId: params.challengeId,
  });

  React.useEffect(() => {
    void claimReward({challengeId: params.challengeId});
  }, [claimReward, params.challengeId]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.emoji}>🏆</Text>
        <Text style={styles.title}>{t('challenges.rewardUnlocked')}</Text>
        {challenge ? (
          <Text style={styles.reward}>{challenge.rewardDescription}</Text>
        ) : null}
        {isLoading ? (
          <ActivityIndicator color={colors.brandBlack} />
        ) : reward ? (
          <Text style={styles.code}>{reward.rewardCode}</Text>
        ) : null}
      </View>

      {recommendations && recommendations.length > 0 ? (
        <ShopRecommendationStrip
          title={t('shop.spendYourReward')}
          recommendations={recommendations}
        />
      ) : null}

      <Button
        label={t('common.done')}
        onPress={() => navigation.goBack()}
        testID="reward-done"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  hero: {alignItems: 'center', marginVertical: spacing.xl},
  emoji: {fontSize: 64},
  title: {...typography.display, marginTop: spacing.md, textAlign: 'center'},
  reward: {
    ...typography.body,
    color: colors.grey500,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  code: {
    ...typography.h1,
    marginTop: spacing.lg,
    letterSpacing: 2,
  },
});
