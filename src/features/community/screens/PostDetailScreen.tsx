import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useRoute, type RouteProp} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';

import {useGetFeedQuery} from '@api/communityApi';
import {EmptyState} from '@components/common/EmptyState';
import {colors, spacing, typography} from '@theme/index';
import type {CommunityStackParamList} from '@navigation/types';

type Route = RouteProp<CommunityStackParamList, 'PostDetail'>;

export const PostDetailScreen: React.FC = () => {
  const {params} = useRoute<Route>();
  const {t} = useTranslation();
  const {post} = useGetFeedQuery(
    {},
    {
      selectFromResult: ({data}) => ({
        post: data?.posts.find(p => p.id === params.postId),
      }),
    },
  );

  if (!post) {
    return <EmptyState title={t('community.postNotFound')} />;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.author}>{post.author.displayName}</Text>
      <Text style={styles.text}>{post.text}</Text>
      <View style={styles.stats}>
        <Text style={styles.stat}>♥ {post.likeCount}</Text>
        <Text style={styles.stat}>💬 {post.commentCount}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  content: {padding: spacing.lg},
  author: {...typography.h1},
  text: {...typography.body, marginTop: spacing.md},
  stats: {flexDirection: 'row', gap: spacing.lg, marginTop: spacing.lg},
  stat: {...typography.body, color: colors.grey700},
});
