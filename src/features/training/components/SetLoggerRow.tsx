import React, {useState} from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import {useTranslation} from 'react-i18next';

import {Button} from '@components/common/Button';
import {colors, radius, spacing, typography} from '@theme/index';
import type {SetLog} from '@types/domain';

interface SetLoggerRowProps {
  setNumber: number;
  defaultReps: number;
  existing?: SetLog;
  onLog: (log: SetLog) => void;
}

export const SetLoggerRow: React.FC<SetLoggerRowProps> = ({
  setNumber,
  defaultReps,
  existing,
  onLog,
}) => {
  const {t} = useTranslation();
  const [weight, setWeight] = useState(
    existing ? String(existing.weightKg) : '',
  );
  const [reps, setReps] = useState(
    existing ? String(existing.reps) : String(defaultReps),
  );

  const handleLog = () => {
    const parsedWeight = Number(weight);
    const parsedReps = Number(reps);
    if (Number.isNaN(parsedWeight) || Number.isNaN(parsedReps)) {
      return;
    }
    onLog({
      setNumber,
      weightKg: parsedWeight,
      reps: parsedReps,
      completed: true,
      recordedAt: new Date().toISOString(),
    });
  };

  return (
    <View style={[styles.row, existing?.completed && styles.completedRow]}>
      <Text style={styles.setLabel}>{t('train.set', {number: setNumber})}</Text>
      <TextInput
        accessibilityLabel={t('train.weightKg')}
        style={styles.input}
        keyboardType="numeric"
        placeholder="kg"
        value={weight}
        onChangeText={setWeight}
        testID={`weight-input-${setNumber}`}
      />
      <TextInput
        accessibilityLabel={t('train.reps')}
        style={styles.input}
        keyboardType="numeric"
        placeholder="reps"
        value={reps}
        onChangeText={setReps}
        testID={`reps-input-${setNumber}`}
      />
      <Button
        label={existing?.completed ? '✓' : t('train.logSet')}
        variant={existing?.completed ? 'secondary' : 'primary'}
        onPress={handleLog}
        style={styles.logButton}
        testID={`log-set-${setNumber}`}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  completedRow: {opacity: 0.7},
  setLabel: {...typography.body, width: 56, color: colors.grey700},
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.grey300,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    ...typography.body,
  },
  logButton: {minHeight: 40, paddingHorizontal: spacing.md},
});
