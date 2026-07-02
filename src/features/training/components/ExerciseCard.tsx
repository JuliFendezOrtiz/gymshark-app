import React from 'react';
import {StyleSheet, Text, View, useWindowDimensions} from 'react-native';
import {useTranslation} from 'react-i18next';

import {LazyVideo} from '@components/common/LazyVideo';
import {SetLoggerRow} from './SetLoggerRow';
import {colors, radius, spacing, typography} from '@theme/index';
import type {Exercise, SetLog} from '@types/domain';

interface ExerciseCardProps {
  exercise: Exercise;
  isVisible: boolean;
  logs: SetLog[];
  onLogSet: (exerciseId: string, log: SetLog) => void;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  isVisible,
  logs,
  onLogSet,
}) => {
  const {t} = useTranslation();
  const {width} = useWindowDimensions();
  const videoWidth = width - spacing.lg * 2;

  return (
    <View style={styles.card}>
      <LazyVideo
        videoId={exercise.videoId}
        thumbnailUrl={exercise.thumbnailUrl}
        isVisible={isVisible}
        width={videoWidth}
        height={videoWidth * 0.56}
        accessibilityLabel={t('train.exerciseVideo', {name: exercise.name})}
      />

      <Text style={styles.name}>{exercise.name}</Text>
      <Text style={styles.meta}>
        {t('train.setsReps', {sets: exercise.sets, reps: exercise.reps})} ·{' '}
        {t('train.rest', {seconds: exercise.restSeconds})}
      </Text>

      <View style={styles.sets}>
        {Array.from({length: exercise.sets}).map((_, index) => {
          const setNumber = index + 1;
          const existing = logs.find(l => l.setNumber === setNumber);
          return (
            <SetLoggerRow
              key={setNumber}
              setNumber={setNumber}
              defaultReps={exercise.reps}
              existing={existing}
              onLog={log => onLogSet(exercise.id, log)}
            />
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.grey100,
  },
  name: {...typography.h1, marginTop: spacing.md},
  meta: {...typography.caption, color: colors.grey500, marginTop: spacing.xs},
  sets: {marginTop: spacing.md},
});
