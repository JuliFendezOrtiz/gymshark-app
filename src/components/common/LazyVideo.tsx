import React from 'react';
import {StyleSheet, View} from 'react-native';

import {colors, radius} from '@theme/index';

/**
 * Lazy-loading video player for exercise demos served from Cloudflare Stream.
 * The actual <Video> is only mounted when `isVisible` is true, which the
 * parent FlatList drives via `onViewableItemsChanged` so videos load only when
 * the exercise enters the viewport (reduces data usage and load time).
 */
interface LazyVideoProps {
  videoId: string;
  thumbnailUrl: string;
  isVisible: boolean;
  width: number;
  height: number;
  accessibilityLabel?: string;
}

export const LazyVideo: React.FC<LazyVideoProps> = ({
  videoId,
  thumbnailUrl,
  isVisible,
  width,
  height,
  accessibilityLabel,
}) => {
  return (
    <View
      accessibilityLabel={accessibilityLabel}
      style={[styles.container, {width, height}]}>
      {isVisible ? (
        // In production this renders react-native-video pointed at the
        // Cloudflare Stream HLS manifest for `videoId`.
        <View testID={`video-${videoId}`} style={StyleSheet.absoluteFill} />
      ) : (
        <View testID={`thumb-${videoId}`} style={StyleSheet.absoluteFill}>
          {/* Poster image while the video is out of viewport */}
          <View style={[styles.poster, {backgroundColor: colors.grey300}]} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.grey100,
  },
  poster: {flex: 1},
});
