import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';

import {ProgressBar} from '@components/common/ProgressBar';
import {colors, radius, spacing, typography} from '@theme/index';
import type {WeeklyProgress} from '@types/domain';

interface WeeklyProgressCardProps {
  progress: WeeklyProgress;
}

export const WeeklyProgressCard: React.FC<WeeklyProgressCardProps> = ({
  progress,
}) => {
  const {t} = useTranslation();
  const ratio =
    progress.plannedSessions > 0
      ? progress.completedSessions / progress.plannedSessions
      : 0;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{t('train.weeklyProgress')}</Text>
      <Text style={styles.count}>
        {progress.completedSessions} / {progress.plannedSessions}
      </Text>
      <ProgressBar
        progress={ratio}
        accessibilityLabel={t('train.weeklyProgress')}
      />
      <Text style={styles.streak}>
        {t('train.streak', {count: progress.streakDays})}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  title: {...typography.caption, color: colors.grey500},
  count: {...typography.display, marginVertical: spacing.xs},
  streak: {...typography.caption, color: colors.grey500, marginTop: spacing.sm},
});
