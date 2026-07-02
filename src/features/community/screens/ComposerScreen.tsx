import React from 'react';
import {SafeAreaView, StyleSheet, TextInput, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';

import {useAppDispatch, useAppSelector} from '@app/hooks';
import {setDraftText, closeComposer} from '../communitySlice';
import {useCreatePostMutation} from '@api/communityApi';
import {Button} from '@components/common/Button';
import {colors, radius, spacing, typography} from '@theme/index';

export const ComposerScreen: React.FC = () => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const {t} = useTranslation();
  const draft = useAppSelector(state => state.community);
  const [createPost, {isLoading}] = useCreatePostMutation();

  const handlePublish = async () => {
    if (!draft.draftText.trim()) {
      return;
    }
    await createPost({
      text: draft.draftText,
      imageUrls: draft.draftImageUris,
      linkedWorkoutId: draft.linkedWorkoutId ?? undefined,
    }).unwrap();
    dispatch(closeComposer());
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        accessibilityLabel={t('community.composerPlaceholder')}
        style={styles.input}
        multiline
        autoFocus
        placeholder={t('community.composerPlaceholder')}
        value={draft.draftText}
        onChangeText={text => dispatch(setDraftText(text))}
        testID="composer-input"
      />
      <View style={styles.actions}>
        <Button
          label={t('common.cancel')}
          variant="ghost"
          onPress={() => {
            dispatch(closeComposer());
            navigation.goBack();
          }}
        />
        <Button
          label={t('community.publish')}
          loading={isLoading}
          disabled={!draft.draftText.trim()}
          onPress={handlePublish}
          testID="composer-publish"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  input: {
    flex: 1,
    ...typography.body,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: colors.grey300,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
  },
});
