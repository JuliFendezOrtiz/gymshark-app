import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';

import {useGetCurrentUserQuery} from '@api/userApi';
import {useAppDispatch} from '@app/hooks';
import {localeChanged, signedOut} from './userSlice';
import {Avatar} from '@components/common/Avatar';
import {Button} from '@components/common/Button';
import {tierLabel} from '@services/paywall/entitlements';
import {colors, radius, spacing, typography} from '@theme/index';
import type {Locale} from '@types/domain';

const LOCALES: Locale[] = ['en', 'es', 'de'];

export const ProfileScreen: React.FC = () => {
  const {t, i18n} = useTranslation();
  const dispatch = useAppDispatch();
  const {data: user} = useGetCurrentUserQuery();

  const changeLocale = (locale: Locale) => {
    void i18n.changeLanguage(locale);
    dispatch(localeChanged(locale));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Avatar uri={user?.avatarUrl} name={user?.displayName ?? '?'} size={72} />
        <Text style={styles.name}>{user?.displayName}</Text>
        <Text style={styles.handle}>@{user?.handle}</Text>
        {user ? (
          <Text style={styles.tier}>{tierLabel(user.membership)}</Text>
        ) : null}
      </View>

      <View style={styles.statsRow}>
        <Stat label={t('profile.followers')} value={user?.followersCount ?? 0} />
        <Stat label={t('profile.following')} value={user?.followingCount ?? 0} />
      </View>

      <Text style={styles.sectionTitle}>{t('profile.language')}</Text>
      <View style={styles.localeRow}>
        {LOCALES.map(locale => (
          <Button
            key={locale}
            label={locale.toUpperCase()}
            variant={i18n.language === locale ? 'primary' : 'secondary'}
            onPress={() => changeLocale(locale)}
            style={styles.localeButton}
            testID={`locale-${locale}`}
          />
        ))}
      </View>

      <Button
        label={t('profile.signOut')}
        variant="ghost"
        onPress={() => dispatch(signedOut())}
        style={styles.signOut}
        testID="sign-out"
      />
    </ScrollView>
  );
};

const Stat: React.FC<{label: string; value: number}> = ({label, value}) => (
  <View style={styles.stat}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  content: {padding: spacing.lg},
  header: {alignItems: 'center', marginVertical: spacing.lg},
  name: {...typography.h1, marginTop: spacing.md},
  handle: {...typography.caption, color: colors.grey500},
  tier: {
    ...typography.caption,
    color: colors.brandWhite,
    backgroundColor: colors.brandBlack,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    marginTop: spacing.sm,
    overflow: 'hidden',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: spacing.lg,
  },
  stat: {alignItems: 'center'},
  statValue: {...typography.h1},
  statLabel: {...typography.caption, color: colors.grey500},
  sectionTitle: {...typography.h2, marginTop: spacing.lg, marginBottom: spacing.md},
  localeRow: {flexDirection: 'row', gap: spacing.sm},
  localeButton: {flex: 1},
  signOut: {marginTop: spacing.xxl},
});
