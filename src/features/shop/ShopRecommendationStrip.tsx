import React from 'react';
import {Linking, ScrollView, StyleSheet, Text, View} from 'react-native';

import {RemoteImage} from '@components/common/RemoteImage';
import {Button} from '@components/common/Button';
import {colors, radius, spacing, typography} from '@theme/index';
import {trackEvent} from '@services/observability';
import type {ShopRecommendation} from '@types/domain';

interface ShopRecommendationStripProps {
  title: string;
  recommendations: ShopRecommendation[];
}

/**
 * Horizontal strip of recommended products. Tapping a product opens the
 * Gymshark shop via deep link (native app if installed, otherwise web flow),
 * connecting the digital product with the core retail business.
 */
export const ShopRecommendationStrip: React.FC<ShopRecommendationStripProps> = ({
  title,
  recommendations,
}) => {
  const openProduct = async (item: ShopRecommendation) => {
    trackEvent('shop.recommendation_tapped', {productId: item.productId});
    const canOpen = await Linking.canOpenURL(item.deepLink);
    await Linking.openURL(
      canOpen ? item.deepLink : `https://www.gymshark.com/products/${item.productId}`,
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}>
        {recommendations.map(item => (
          <View key={item.productId} style={styles.card}>
            <RemoteImage uri={item.imageUrl} width={140} height={140} rounded />
            <Text style={styles.name} numberOfLines={2}>
              {item.name}
            </Text>
            <View style={styles.priceRow}>
              <Text style={styles.price}>
                {(item.priceCents / 100).toFixed(2)} {item.currency}
              </Text>
              {item.discountPercent ? (
                <Text style={styles.discount}>-{item.discountPercent}%</Text>
              ) : null}
            </View>
            <Button
              label="Shop"
              variant="secondary"
              onPress={() => openProduct(item)}
              testID={`shop-${item.productId}`}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {marginVertical: spacing.lg},
  title: {...typography.h2, marginBottom: spacing.md},
  scroll: {gap: spacing.md},
  card: {width: 160, gap: spacing.xs},
  name: {...typography.caption, color: colors.grey700, marginTop: spacing.xs},
  priceRow: {flexDirection: 'row', alignItems: 'center', gap: spacing.sm},
  price: {...typography.body, fontWeight: '700'},
  discount: {
    ...typography.caption,
    color: colors.error,
    fontWeight: '700',
    backgroundColor: colors.grey100,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.sm,
  },
});
