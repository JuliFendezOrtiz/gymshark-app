import React from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useTranslation} from 'react-i18next';

import {useAppDispatch, useAppSelector} from '@app/hooks';
import {setGoal, skipOnboarding} from '../onboardingSlice';
import {Button} from '@components/common/Button';
import {SelectableCard} from '../components/SelectableCard';
import {colors, spacing, typography} from '@theme/index';
import type {FitnessGoal} from '@types/domain';
import type {OnboardingStackParamList} from '../OnboardingNavigator';

type Nav = NativeStackNavigationProp<OnboardingStackParamList, 'Goal'>;

const GOALS: FitnessGoal[] = ['build_muscle', 'lose_fat', 'improve_endurance'];

export const GoalScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();
  const {t} = useTranslation();
  const selected = useAppSelector(state => state.onboarding.draft.goal);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.step}>1 / 4</Text>
        <Button
          label={t('onboarding.skip')}
          variant="ghost"
          onPress={() => dispatch(skipOnboarding())}
          testID="onboarding-skip"
        />
      </View>

      <Text style={styles.title}>{t('onboarding.goal.title')}</Text>

      <View style={styles.options}>
        {GOALS.map(goal => (
          <SelectableCard
            key={goal}
            testID={`goal-${goal}`}
            label={t(`onboarding.goal.options.${goal}`)}
            selected={selected === goal}
            onPress={() => dispatch(setGoal(goal))}
          />
        ))}
      </View>

      <Button
        label={t('common.continue')}
        disabled={!selected}
        onPress={() => navigation.navigate('Experience')}
        testID="goal-continue"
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  step: {...typography.caption, color: colors.grey500},
  title: {...typography.display, marginVertical: spacing.lg},
  options: {flex: 1},
});
