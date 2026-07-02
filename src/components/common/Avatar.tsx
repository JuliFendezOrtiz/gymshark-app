import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import FastImage from 'react-native-fast-image';

import {colors, typography} from '@theme/index';

interface AvatarProps {
  uri?: string;
  name: string;
  size?: number;
}

export const Avatar: React.FC<AvatarProps> = ({uri, name, size = 40}) => {
  const initials = name
    .split(' ')
    .map(part => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  if (uri) {
    return (
      <FastImage
        accessibilityLabel={name}
        style={{width: size, height: size, borderRadius: size / 2}}
        source={{uri, priority: FastImage.priority.low}}
      />
    );
  }

  return (
    <View
      accessibilityLabel={name}
      style={[
        styles.fallback,
        {width: size, height: size, borderRadius: size / 2},
      ]}>
      <Text style={[styles.initials, {fontSize: size * 0.4}]}>{initials}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  fallback: {
    backgroundColor: colors.grey300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    ...typography.button,
    color: colors.brandWhite,
  },
});
