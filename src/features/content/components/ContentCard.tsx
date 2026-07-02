import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';

import {RemoteImage} from '@components/common/RemoteImage';
import {tierLabel} from '@services/paywall/entitlements';
import {colors, radius, spacing, typography} from '@theme/index';
import type {PremiumContent} from '@types/domain';

interface ContentCardProps {
  content: PremiumContent;
  locked: boolean;
  onPress: () => void;
}

export const ContentCard: React.FC<ContentCardProps> = ({
  content,
  locked,
  onPress,
}) => {
  const {t} = useTranslation();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={content.title}
      accessibilityHint={locked ? t('content.lockedHint') : undefined}
      style={styles.card}>
      <View>
        <RemoteImage
          uri={content.thumbnailUrl}
          width={120}
          height={120}
          rounded
        />
        {locked ? (
          <View style={styles.lockOverlay}>
            <Text style={styles.lockIcon}>🔒</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.info}>
        <Text style={styles.type}>{content.type.toUpperCase()}</Text>
        <Text style={styles.title} numberOfLines={2}>
          {content.title}
        </Text>
        {locked ? (
          <Text style={styles.tier}>
            {t('content.requiresTier', {
              tier: tierLabel(content.requiredTier),
            })}
          </Text>
        ) : content.durationMinutes ? (
          <Text style={styles.duration}>
            {t('content.minutes', {count: content.durationMinutes})}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
  },
  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockIcon: {fontSize: 28},
  info: {flex: 1, justifyContent: 'center'},
  type: {...typography.caption, color: colors.grey500, fontWeight: '700'},
  title: {...typography.h2, marginTop: spacing.xs},
  tier: {...typography.caption, color: colors.warning, marginTop: spacing.xs},
  duration: {...typography.caption, color: colors.grey500, marginTop: spacing.xs},
});
