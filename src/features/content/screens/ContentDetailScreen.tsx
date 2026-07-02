import React from 'react';
import {ScrollView, StyleSheet, Text, View, useWindowDimensions} from 'react-native';
import {useRoute, type RouteProp} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';

import {
  useGetContentPlaybackQuery,
  useGetPremiumContentQuery,
} from '@api/contentApi';
import {LazyVideo} from '@components/common/LazyVideo';
import {EmptyState} from '@components/common/EmptyState';
import {colors, spacing, typography} from '@theme/index';
import type {ContentStackParamList} from '@navigation/types';

type Route = RouteProp<ContentStackParamList, 'ContentDetail'>;

export const ContentDetailScreen: React.FC = () => {
  const {params} = useRoute<Route>();
  const {t} = useTranslation();
  const {width} = useWindowDimensions();
  const {content} = useGetPremiumContentQuery(undefined, {
    selectFromResult: ({data}) => ({
      content: data?.find(c => c.id === params.contentId),
    }),
  });
  // The backend validates entitlement again here and only returns a playback
  // url if the membership grants access.
  const {data: playback, isError} = useGetContentPlaybackQuery(
    params.contentId,
  );

  if (!content) {
    return <EmptyState title={t('content.notFound')} />;
  }

  if (isError) {
    return <EmptyState title={t('content.accessDenied')} />;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {content.type === 'video' && playback ? (
        <LazyVideo
          videoId={content.id}
          thumbnailUrl={content.thumbnailUrl}
          isVisible
          width={width - spacing.lg * 2}
          height={(width - spacing.lg * 2) * 0.56}
          accessibilityLabel={content.title}
        />
      ) : null}
      <Text style={styles.title}>{content.title}</Text>
      <Text style={styles.description}>{content.description}</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  content: {padding: spacing.lg},
  title: {...typography.display, marginTop: spacing.lg},
  description: {
    ...typography.body,
    color: colors.grey700,
    marginTop: spacing.md,
  },
});
