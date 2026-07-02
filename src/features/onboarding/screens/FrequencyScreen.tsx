import React from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useTranslation} from 'react-i18next';

import {useAppDispatch, useAppSelector} from '@app/hooks';
import {setDaysPerWeek} from '../onboardingSlice';
import {Button} from '@components/common/Button';
import {SelectableCard} from '../components/SelectableCard';
import {colors, spacing, typography} from '@theme/index';
import type {OnboardingStackParamList} from '../OnboardingNavigator';

type Nav = NativeStackNavigationProp<OnboardingStackParamList, 'Frequency'>;

const DAYS = [2, 3, 4, 5, 6];

export const FrequencyScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();
  const {t} = useTranslation();
  const selected = useAppSelector(state => state.onboarding.draft.daysPerWeek);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.step}>3 / 4</Text>
      <Text style={styles.title}>{t('onboarding.frequency.title')}</Text>

      <View style={styles.options}>
        {DAYS.map(days => (
          <SelectableCard
            key={days}
            testID={`frequency-${days}`}
            label={t('onboarding.frequency.option', {count: days})}
            selected={selected === days}
            onPress={() => dispatch(setDaysPerWeek(days))}
          />
        ))}
      </View>

      <Button
        label={t('common.continue')}
        disabled={!selected}
        onPress={() => navigation.navigate('Summary')}
        testID="frequency-continue"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  step: {...typography.caption, color: colors.grey500},
  title: {...typography.display, marginVertical: spacing.lg},
  options: {flex: 1},
});
