import React from 'react';
import {Modal, StyleSheet, Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';

import {Button} from '@components/common/Button';
import {tierLabel} from '@services/paywall/entitlements';
import {colors, radius, spacing, typography} from '@theme/index';
import type {MembershipTier} from '@types/domain';

interface PaywallProps {
  visible: boolean;
  requiredTier: MembershipTier;
  onUpgrade: () => void;
  onDismiss: () => void;
}

/**
 * Paywall shown when a user without the required membership tries to access
 * premium content. The backend is always the source of truth for access; this
 * UI only adapts what is shown.
 */
export const Paywall: React.FC<PaywallProps> = ({
  visible,
  requiredTier,
  onUpgrade,
  onDismiss,
}) => {
  const {t} = useTranslation();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onDismiss}>
      <View style={styles.backdrop}>
        <View style={styles.sheet} accessibilityViewIsModal>
          <Text style={styles.emoji}>⭐️</Text>
          <Text style={styles.title}>{t('content.paywallTitle')}</Text>
          <Text style={styles.message}>
            {t('content.paywallMessage', {tier: tierLabel(requiredTier)})}
          </Text>

          <Button
            label={t('content.upgrade', {tier: tierLabel(requiredTier)})}
            onPress={onUpgrade}
            testID="paywall-upgrade"
          />
          {/* Secondary action: contrast raised per UX feedback in the demo. */}
          <Button
            label={t('common.notNow')}
            variant="secondary"
            onPress={onDismiss}
            style={styles.secondary}
            testID="paywall-dismiss"
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.md,
  },
  emoji: {fontSize: 48},
  title: {...typography.h1, textAlign: 'center'},
  message: {
    ...typography.body,
    color: colors.grey500,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  secondary: {marginTop: spacing.sm},
});
