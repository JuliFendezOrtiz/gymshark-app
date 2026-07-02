import React, {memo} from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {useTranslation} from 'react-i18next';

import {Avatar} from '@components/common/Avatar';
import {RemoteImage} from '@components/common/RemoteImage';
import {colors, radius, spacing, typography} from '@theme/index';
import type {FeedPost} from '@types/domain';

interface PostCardProps {
  post: FeedPost;
  onToggleLike: (postId: string, like: boolean) => void;
  onOpen: (postId: string) => void;
}

const PostCardComponent: React.FC<PostCardProps> = ({
  post,
  onToggleLike,
  onOpen,
}) => {
  const {t} = useTranslation();
  const {width} = useWindowDimensions();
  const imageSize = width - spacing.lg * 2;

  return (
    <Pressable
      style={styles.card}
      accessibilityRole="button"
      onPress={() => onOpen(post.id)}>
      <View style={styles.header}>
        <Avatar uri={post.author.avatarUrl} name={post.author.displayName} />
        <View style={styles.authorInfo}>
          <Text style={styles.authorName}>
            {post.author.displayName}
            {post.author.isVerified ? ' ✔︎' : ''}
          </Text>
          <Text style={styles.handle}>@{post.author.handle}</Text>
        </View>
      </View>

      {post.text ? <Text style={styles.text}>{post.text}</Text> : null}

      {post.imageUrls[0] ? (
        <RemoteImage
          uri={post.imageUrls[0]}
          blurhash={post.blurhashes[0]}
          width={imageSize}
          height={imageSize}
          rounded
          style={styles.image}
          accessibilityLabel={t('community.postImage')}
        />
      ) : null}

      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            post.likedByMe ? t('community.unlike') : t('community.like')
          }
          onPress={() => onToggleLike(post.id, !post.likedByMe)}
          testID={`like-${post.id}`}>
          <Text style={styles.action}>
            {post.likedByMe ? '♥' : '♡'} {post.likeCount}
          </Text>
        </Pressable>
        <Text style={styles.action}>💬 {post.commentCount}</Text>
      </View>
    </Pressable>
  );
};

export const PostCard = memo(PostCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background,
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.grey100,
  },
  header: {flexDirection: 'row', alignItems: 'center', gap: spacing.sm},
  authorInfo: {marginLeft: spacing.sm},
  authorName: {...typography.body, fontWeight: '700'},
  handle: {...typography.caption, color: colors.grey500},
  text: {...typography.body, marginTop: spacing.md},
  image: {marginTop: spacing.md, borderRadius: radius.md},
  actions: {flexDirection: 'row', gap: spacing.lg, marginTop: spacing.md},
  action: {...typography.body, color: colors.grey700},
});
