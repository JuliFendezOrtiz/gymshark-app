import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';

import {ProgressBar} from '@components/common/ProgressBar';
import {colors, radius, spacing, typography} from '@theme/index';
import type {Challenge} from '@types/domain';

interface ChallengeCardProps {
  challenge: Challenge;
  onPress: () => void;
}

export const ChallengeCard: React.FC<ChallengeCardProps> = ({
  challenge,
  onPress,
}) => {
  const {t} = useTranslation();
  const ratio =
    challenge.goalValue > 0 ? challenge.myProgress / challenge.goalValue : 0;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={challenge.title}
      style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{challenge.title}</Text>
        {challenge.joined ? (
          <Text style={styles.joinedBadge}>{t('challenges.joined')}</Text>
        ) : null}
      </View>
      <Text style={styles.description} numberOfLines={2}>
        {challenge.description}
      </Text>

      {challenge.joined ? (
        <View style={styles.progress}>
          <ProgressBar progress={ratio} />
          <Text style={styles.progressText}>
            {challenge.myProgress} / {challenge.goalValue} {challenge.goalUnit}
          </Text>
        </View>
      ) : (
        <Text style={styles.participants}>
          {t('challenges.participants', {count: challenge.participantCount})}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {...typography.h2, flex: 1},
  joinedBadge: {
    ...typography.caption,
    color: colors.success,
    fontWeight: '700',
  },
  description: {
    ...typography.caption,
    color: colors.grey500,
    marginTop: spacing.xs,
  },
  progress: {marginTop: spacing.md},
  progressText: {
    ...typography.caption,
    color: colors.grey700,
    marginTop: spacing.xs,
  },
  participants: {
    ...typography.caption,
    color: colors.grey500,
    marginTop: spacing.md,
  },
});
