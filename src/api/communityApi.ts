import {apiSlice} from './apiSlice';
import type {FeedPage, FeedPost} from '@types/domain';

interface FeedQueryArg {
  cursor?: string | null;
}

interface CreatePostRequest {
  text: string;
  imageUrls: string[];
  linkedWorkoutId?: string;
}

export const communityApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getFeed: builder.query<FeedPage, FeedQueryArg>({
      query: ({cursor}) =>
        cursor
          ? `/community/feed?cursor=${encodeURIComponent(cursor)}`
          : '/community/feed',
      // Cursor-based pagination: merge incoming pages into the cache
      serializeQueryArgs: ({endpointName}) => endpointName,
      merge: (currentCache, newItems, {arg}) => {
        if (!arg.cursor) {
          currentCache.posts = newItems.posts;
        } else {
          const existingIds = new Set(currentCache.posts.map(p => p.id));
          const deduped = newItems.posts.filter(p => !existingIds.has(p.id));
          currentCache.posts.push(...deduped);
        }
        currentCache.nextCursor = newItems.nextCursor;
      },
      forceRefetch: ({currentArg, previousArg}) =>
        currentArg?.cursor !== previousArg?.cursor,
      providesTags: ['Feed'],
    }),

    createPost: builder.mutation<FeedPost, CreatePostRequest>({
      query: body => ({
        url: '/community/posts',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Feed'],
    }),

    toggleLike: builder.mutation<
      {likedByMe: boolean; likeCount: number},
      {postId: string; like: boolean}
    >({
      query: ({postId, like}) => ({
        url: `/community/posts/${postId}/like`,
        method: like ? 'POST' : 'DELETE',
      }),
      // Optimistic update for instant feedback
      async onQueryStarted({postId, like}, {dispatch, queryFulfilled}) {
        const patch = dispatch(
          communityApi.util.updateQueryData('getFeed', {}, draft => {
            const post = draft.posts.find(p => p.id === postId);
            if (post) {
              post.likedByMe = like;
              post.likeCount += like ? 1 : -1;
            }
          }),
        );
        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetFeedQuery,
  useCreatePostMutation,
  useToggleLikeMutation,
} = communityApi;
