import React from 'react';
import {StyleSheet, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {useConnectivity} from '@services/ConnectivityProvider';
import {colors, spacing, typography} from '@theme/index';
import {Text} from 'react-native';
import {useTranslation} from 'react-i18next';

/**
 * Banner shown when the device is offline. Reassures the user that their
 * workout data is saved locally and will sync automatically.
 */
export const OfflineBanner: React.FC = () => {
  const {isConnected} = useConnectivity();
  const insets = useSafeAreaInsets();
  const {t} = useTranslation();

  if (isConnected) {
    return null;
  }

  return (
    <View
      accessibilityLiveRegion="polite"
      style={[styles.banner, {paddingTop: insets.top + spacing.xs}]}>
      <Text style={styles.text}>{t('common.offlineBanner')}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    backgroundColor: colors.warning,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xs,
  },
  text: {
    ...typography.caption,
    color: colors.brandBlack,
    textAlign: 'center',
  },
});
