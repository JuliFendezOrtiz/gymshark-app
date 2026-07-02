import React, {useCallback} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useTranslation} from 'react-i18next';

import {communityApi, useGetFeedQuery, useToggleLikeMutation} from '@api/communityApi';
import {useAppDispatch} from '@app/hooks';
import {PostCard} from '../components/PostCard';
import {EmptyState} from '@components/common/EmptyState';
import {Button} from '@components/common/Button';
import {colors, spacing} from '@theme/index';
import type {CommunityStackParamList} from '@navigation/types';

type Nav = NativeStackNavigationProp<CommunityStackParamList, 'Feed'>;

const ITEM_ESTIMATED_HEIGHT = 480;

export const FeedScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();
  const {t} = useTranslation();
  const {data, isFetching, refetch} = useGetFeedQuery({});
  const [toggleLike] = useToggleLikeMutation();

  // Cursor-based infinite scroll: fetch the next page when reaching the end.
  // The cache `merge` in communityApi appends the deduped page automatically.
  const handleEndReached = useCallback(() => {
    if (data?.nextCursor && !isFetching) {
      void dispatch(
        communityApi.endpoints.getFeed.initiate({cursor: data.nextCursor}),
      );
    }
  }, [data?.nextCursor, dispatch, isFetching]);

  return (
    <View style={styles.container}>
      <FlatList
        data={data?.posts ?? []}
        keyExtractor={item => item.id}
        getItemLayout={(_, index) => ({
          length: ITEM_ESTIMATED_HEIGHT,
          offset: ITEM_ESTIMATED_HEIGHT * index,
          index,
        })}
        renderItem={({item}) => (
          <PostCard
            post={item}
            onToggleLike={(postId, like) => toggleLike({postId, like})}
            onOpen={postId => navigation.navigate('PostDetail', {postId})}
          />
        )}
        onEndReachedThreshold={0.5}
        onEndReached={handleEndReached}
        refreshing={isFetching}
        onRefresh={refetch}
        ListEmptyComponent={
          !isFetching ? (
            <EmptyState
              title={t('community.emptyTitle')}
              message={t('community.emptyMessage')}
            />
          ) : null
        }
      />
      <View style={styles.fab}>
        <Button
          label={t('community.newPost')}
          onPress={() => navigation.navigate('Composer')}
          testID="open-composer"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  fab: {position: 'absolute', bottom: spacing.lg, left: spacing.lg, right: spacing.lg},
});
