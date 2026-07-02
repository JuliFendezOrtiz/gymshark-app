import React from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useTranslation} from 'react-i18next';

import {useGetRecommendationsQuery} from '@api/shopApi';
import {ShopRecommendationStrip} from '@features/shop/ShopRecommendationStrip';
import {Button} from '@components/common/Button';
import {colors, spacing, typography} from '@theme/index';
import type {TrainStackParamList} from '@navigation/types';

type Nav = NativeStackNavigationProp<TrainStackParamList, 'WorkoutSummary'>;

export const WorkoutSummaryScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const {t} = useTranslation();
  // Contextual cross-sell after completing a workout.
  const {data: recommendations} = useGetRecommendationsQuery({
    context: 'workout_completed',
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.emoji}>💪</Text>
        <Text style={styles.title}>{t('train.summaryTitle')}</Text>
        <Text style={styles.subtitle}>{t('train.summarySubtitle')}</Text>
      </View>

      {recommendations && recommendations.length > 0 ? (
        <ShopRecommendationStrip
          title={t('shop.recommendedForYou')}
          recommendations={recommendations}
        />
      ) : null}

      <Button
        label={t('common.done')}
        onPress={() => navigation.navigate('TrainHome')}
        testID="summary-done"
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
  hero: {alignItems: 'center', marginVertical: spacing.xxl},
  emoji: {fontSize: 64},
  title: {...typography.display, marginTop: spacing.md},
  subtitle: {
    ...typography.body,
    color: colors.grey500,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
});
