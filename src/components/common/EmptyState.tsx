import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {colors, spacing, typography} from '@theme/index';

interface EmptyStateProps {
  title: string;
  message?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({title, message}) => (
  <View style={styles.container} accessibilityRole="summary">
    <Text style={styles.title}>{title}</Text>
    {message ? <Text style={styles.message}>{message}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  title: {...typography.h2, color: colors.grey700, textAlign: 'center'},
  message: {
    ...typography.body,
    color: colors.grey500,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
