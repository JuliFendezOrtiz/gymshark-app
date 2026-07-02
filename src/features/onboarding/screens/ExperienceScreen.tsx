import React from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useTranslation} from 'react-i18next';

import {useAppDispatch, useAppSelector} from '@app/hooks';
import {setExperience} from '../onboardingSlice';
import {Button} from '@components/common/Button';
import {SelectableCard} from '../components/SelectableCard';
import {colors, spacing, typography} from '@theme/index';
import type {ExperienceLevel} from '@types/domain';
import type {OnboardingStackParamList} from '../OnboardingNavigator';

type Nav = NativeStackNavigationProp<OnboardingStackParamList, 'Experience'>;

const LEVELS: ExperienceLevel[] = ['beginner', 'intermediate', 'advanced'];

export const ExperienceScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();
  const {t} = useTranslation();
  const selected = useAppSelector(state => state.onboarding.draft.experience);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.step}>2 / 4</Text>
      <Text style={styles.title}>{t('onboarding.experience.title')}</Text>

      <View style={styles.options}>
        {LEVELS.map(level => (
          <SelectableCard
            key={level}
            testID={`experience-${level}`}
            label={t(`onboarding.experience.options.${level}`)}
            selected={selected === level}
            onPress={() => dispatch(setExperience(level))}
          />
        ))}
      </View>

      <Button
        label={t('common.continue')}
        disabled={!selected}
        onPress={() => navigation.navigate('Frequency')}
        testID="experience-continue"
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
