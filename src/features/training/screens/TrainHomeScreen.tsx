import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useTranslation} from 'react-i18next';

import {
  useGetTodayWorkoutQuery,
  useGetActivePlanQuery,
  useGetWeeklyProgressQuery,
} from '@api/trainingApi';
import {WeeklyProgressCard} from '../components/WeeklyProgressCard';
import {Button} from '@components/common/Button';
import {OfflineBanner} from '@components/common/OfflineBanner';
import {EmptyState} from '@components/common/EmptyState';
import {colors, radius, spacing, typography} from '@theme/index';
import type {TrainStackParamList} from '@navigation/types';

type Nav = NativeStackNavigationProp<TrainStackParamList, 'TrainHome'>;

export const TrainHomeScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const {t} = useTranslation();
  const {data: workout, isLoading} = useGetTodayWorkoutQuery();
  const {data: plan} = useGetActivePlanQuery();
  const {data: progress} = useGetWeeklyProgressQuery();

  return (
    <View style={styles.container}>
      <OfflineBanner />
      <ScrollView contentContainerStyle={styles.content}>
        {plan ? (
          <View style={styles.planCard}>
            <Text style={styles.planLabel}>{t('train.activePlan')}</Text>
            <Text style={styles.planName}>{plan.name}</Text>
          </View>
        ) : null}

        {progress ? <WeeklyProgressCard progress={progress} /> : null}

        <Text style={styles.sectionTitle}>{t('train.todayWorkout')}</Text>

        {isLoading ? (
          <Text style={styles.loading}>{t('common.loading')}</Text>
        ) : workout ? (
          <View style={styles.workoutCard}>
            <Text style={styles.workoutTitle}>{workout.title}</Text>
            <Text style={styles.workoutMeta}>
              {t('train.estMinutes', {minutes: workout.estimatedMinutes})} ·{' '}
              {t('train.exerciseCount', {count: workout.exercises.length})}
            </Text>
            <Button
              label={
                workout.status === 'completed'
                  ? t('train.completedToday')
                  : t('train.startWorkout')
              }
              disabled={workout.status === 'completed'}
              onPress={() =>
                navigation.navigate('WorkoutDetail', {workoutId: workout.id})
              }
              testID="start-workout"
            />
          </View>
        ) : (
          <EmptyState
            title={t('train.restDayTitle')}
            message={t('train.restDayMessage')}
          />
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  content: {padding: spacing.lg},
  planCard: {marginBottom: spacing.lg},
  planLabel: {...typography.caption, color: colors.grey500},
  planName: {...typography.h1},
  sectionTitle: {...typography.h2, marginBottom: spacing.md},
  loading: {...typography.body, color: colors.grey500},
  workoutCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  workoutTitle: {...typography.h1},
  workoutMeta: {
    ...typography.caption,
    color: colors.grey500,
    marginVertical: spacing.sm,
  },
});
