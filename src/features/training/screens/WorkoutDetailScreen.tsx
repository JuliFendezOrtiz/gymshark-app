import React, {useCallback, useEffect, useRef, useState} from 'react';
import {FlatList, StyleSheet, View, type ViewToken} from 'react-native';
import {useNavigation, useRoute, type RouteProp} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useTranslation} from 'react-i18next';

import {useGetWorkoutByIdQuery} from '@api/trainingApi';
import {useActiveSession} from '../hooks/useActiveSession';
import {ExerciseCard} from '../components/ExerciseCard';
import {Button} from '@components/common/Button';
import {OfflineBanner} from '@components/common/OfflineBanner';
import {colors, spacing} from '@theme/index';
import type {TrainStackParamList} from '@navigation/types';

type Nav = NativeStackNavigationProp<TrainStackParamList, 'WorkoutDetail'>;
type Route = RouteProp<TrainStackParamList, 'WorkoutDetail'>;

const VIEWABILITY_CONFIG = {itemVisiblePercentThreshold: 60};

export const WorkoutDetailScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const {params} = useRoute<Route>();
  const {t} = useTranslation();
  const {data: workout} = useGetWorkoutByIdQuery(params.workoutId);
  const {session, begin, logSet, finish, isCompleting} = useActiveSession();

  // Track which exercise is in the viewport so its video loads lazily.
  const [visibleIds, setVisibleIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (workout && session.workoutId !== workout.id) {
      begin(`session-${workout.id}-${Date.now()}`, workout.id);
    }
  }, [workout, session.workoutId, begin]);

  const onViewableItemsChanged = useRef(
    ({viewableItems}: {viewableItems: ViewToken[]}) => {
      setVisibleIds(
        new Set(viewableItems.map(item => (item.item as {id: string}).id)),
      );
    },
  ).current;

  const handleFinish = useCallback(async () => {
    await finish();
    if (session.sessionId) {
      navigation.replace('WorkoutSummary', {sessionId: session.sessionId});
    }
  }, [finish, navigation, session.sessionId]);

  if (!workout) {
    return <View style={styles.container} />;
  }

  return (
    <View style={styles.container}>
      <OfflineBanner />
      <FlatList
        data={workout.exercises}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.content}
        viewabilityConfig={VIEWABILITY_CONFIG}
        onViewableItemsChanged={onViewableItemsChanged}
        renderItem={({item}) => (
          <ExerciseCard
            exercise={item}
            isVisible={visibleIds.has(item.id)}
            logs={session.logs[item.id] ?? []}
            onLogSet={logSet}
          />
        )}
        ListFooterComponent={
          <Button
            label={t('train.finishWorkout')}
            loading={isCompleting}
            onPress={handleFinish}
            testID="finish-workout"
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  content: {padding: spacing.lg},
});
