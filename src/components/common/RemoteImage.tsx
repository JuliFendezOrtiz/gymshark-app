import React, {useState} from 'react';
import {StyleSheet, View, type StyleProp, type ViewStyle} from 'react-native';
import FastImage, {type ResizeMode} from 'react-native-fast-image';
import {Blurhash} from 'react-native-blurhash';

import {colors, radius} from '@theme/index';

interface RemoteImageProps {
  uri: string;
  blurhash?: string;
  width: number;
  height: number;
  resizeMode?: ResizeMode;
  rounded?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/**
 * Image component that serves responsive images from the CDN with disk/memory
 * caching (FastImage) and renders a blurhash placeholder while the real image
 * loads, providing a smooth transition (as described in the demo).
 */
export const RemoteImage: React.FC<RemoteImageProps> = ({
  uri,
  blurhash,
  width,
  height,
  resizeMode = FastImage.resizeMode.cover,
  rounded = false,
  style,
  accessibilityLabel,
}) => {
  const [loaded, setLoaded] = useState(false);
  const borderRadius = rounded ? radius.md : 0;

  return (
    <View style={[{width, height, borderRadius}, styles.container, style]}>
      {!loaded && blurhash ? (
        <Blurhash
          blurhash={blurhash}
          style={[StyleSheet.absoluteFill, {borderRadius}]}
        />
      ) : null}
      <FastImage
        accessibilityLabel={accessibilityLabel}
        accessible={Boolean(accessibilityLabel)}
        style={{width, height, borderRadius}}
        source={{uri, priority: FastImage.priority.normal}}
        resizeMode={resizeMode}
        onLoadEnd={() => setLoaded(true)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: colors.grey100,
  },
});
