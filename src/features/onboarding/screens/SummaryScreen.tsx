import React from 'react';
import {ActivityIndicator, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {useTranslation} from 'react-i18next';

import {useAppDispatch, useAppSelector} from '@app/hooks';
import {finishOnboarding} from '../onboardingSlice';
import {useSubmitOnboardingMutation} from '@api/userApi';
import {Button} from '@components/common/Button';
import {colors, spacing, typography} from '@theme/index';

export const SummaryScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const {t} = useTranslation();
  const draft = useAppSelector(state => state.onboarding.draft);
  const [submitOnboarding, {isLoading}] = useSubmitOnboardingMutation();

  const handleFinish = async () => {
    if (!draft.goal || !draft.experience || !draft.daysPerWeek) {
      return;
    }
    try {
      await submitOnboarding({
        goal: draft.goal,
        experience: draft.experience,
        daysPerWeek: draft.daysPerWeek,
      }).unwrap();
    } finally {
      // Even if the request fails we let the user in with a default plan;
      // onboarding state is also cached locally to avoid blocking on network.
      dispatch(finishOnboarding());
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.step}>4 / 4</Text>
      <Text style={styles.title}>{t('onboarding.summary.title')}</Text>

      <View style={styles.recap}>
        <Recap label={t('onboarding.goal.title')} value={t(`onboarding.goal.options.${draft.goal}`)} />
        <Recap
          label={t('onboarding.experience.title')}
          value={t(`onboarding.experience.options.${draft.experience}`)}
        />
        <Recap
          label={t('onboarding.frequency.title')}
          value={t('onboarding.frequency.option', {count: draft.daysPerWeek ?? 0})}
        />
      </View>

      {isLoading ? <ActivityIndicator color={colors.brandBlack} /> : null}

      <Button
        label={t('onboarding.summary.cta')}
        loading={isLoading}
        onPress={handleFinish}
        testID="summary-finish"
      />
    </SafeAreaView>
  );
};

const Recap: React.FC<{label: string; value: string}> = ({label, value}) => (
  <View style={styles.recapRow}>
    <Text style={styles.recapLabel}>{label}</Text>
    <Text style={styles.recapValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  step: {...typography.caption, color: colors.grey500},
  title: {...typography.display, marginVertical: spacing.lg},
  recap: {flex: 1},
  recapRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.grey100,
  },
  recapLabel: {...typography.body, color: colors.grey500},
  recapValue: {...typography.body, color: colors.brandBlack, fontWeight: '600'},
});
