import React from 'react';
import {StyleSheet, View} from 'react-native';

import {colors, radius} from '@theme/index';

interface ProgressBarProps {
  progress: number; // 0..1
  height?: number;
  trackColor?: string;
  fillColor?: string;
  accessibilityLabel?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  height = 8,
  trackColor = colors.grey100,
  fillColor = colors.brandBlack,
  accessibilityLabel,
}) => {
  const clamped = Math.max(0, Math.min(1, progress));

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{min: 0, max: 100, now: Math.round(clamped * 100)}}
      style={[styles.track, {height, backgroundColor: trackColor}]}>
      <View
        style={[
          styles.fill,
          {width: `${clamped * 100}%`, backgroundColor: fillColor},
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    width: '100%',
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radius.pill,
  },
});
