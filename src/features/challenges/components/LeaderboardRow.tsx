import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {Avatar} from '@components/common/Avatar';
import {colors, radius, spacing, typography} from '@theme/index';
import type {LeaderboardEntry} from '@types/domain';

interface LeaderboardRowProps {
  entry: LeaderboardEntry;
  isMe: boolean;
}

export const LeaderboardRow: React.FC<LeaderboardRowProps> = ({entry, isMe}) => (
  <View
    accessibilityLabel={`#${entry.rank} ${entry.displayName}`}
    style={[styles.row, isMe && styles.me]}>
    <Text style={styles.rank}>#{entry.rank}</Text>
    <Avatar uri={entry.avatarUrl} name={entry.displayName} size={32} />
    <Text style={styles.name} numberOfLines={1}>
      {entry.displayName}
    </Text>
    <Text style={styles.progress}>{entry.progress}</Text>
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    borderRadius: radius.sm,
  },
  me: {backgroundColor: colors.grey100},
  rank: {...typography.body, width: 40, fontWeight: '700'},
  name: {...typography.body, flex: 1},
  progress: {...typography.body, fontWeight: '700'},
});
