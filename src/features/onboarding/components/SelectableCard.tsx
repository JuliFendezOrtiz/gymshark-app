import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import {colors, radius, spacing, typography} from '@theme/index';

interface SelectableCardProps {
  label: string;
  description?: string;
  selected: boolean;
  onPress: () => void;
  testID?: string;
  style?: StyleProp<ViewStyle>;
}

export const SelectableCard: React.FC<SelectableCardProps> = ({
  label,
  description,
  selected,
  onPress,
  testID,
  style,
}) => (
  <Pressable
    testID={testID}
    onPress={onPress}
    accessibilityRole="radio"
    accessibilityState={{selected}}
    accessibilityLabel={label}
    style={[styles.card, selected && styles.selected, style]}>
    <Text style={[styles.label, selected && styles.selectedLabel]}>
      {label}
    </Text>
    {description ? <Text style={styles.description}>{description}</Text> : null}
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    borderWidth: 1.5,
    borderColor: colors.grey300,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  selected: {
    borderColor: colors.brandBlack,
    backgroundColor: colors.grey100,
  },
  label: {...typography.h2, color: colors.grey700},
  selectedLabel: {color: colors.brandBlack},
  description: {
    ...typography.caption,
    color: colors.grey500,
    marginTop: spacing.xs,
  },
});
