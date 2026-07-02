import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useTranslation} from 'react-i18next';

import {useGetPremiumContentQuery} from '@api/contentApi';
import {useAppDispatch, useAppSelector} from '@app/hooks';
import {showPaywall, hidePaywall} from '../contentSlice';
import {canAccessContent} from '@services/paywall/entitlements';
import {ContentCard} from '../components/ContentCard';
import {Paywall} from '../components/Paywall';
import {EmptyState} from '@components/common/EmptyState';
import {colors, spacing} from '@theme/index';
import type {ContentStackParamList} from '@navigation/types';
import type {PremiumContent} from '@types/domain';

type Nav = NativeStackNavigationProp<ContentStackParamList, 'ContentLibrary'>;

export const ContentLibraryScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const {t} = useTranslation();
  const dispatch = useAppDispatch();
  const membership = useAppSelector(state => state.user.membership);
  const paywall = useAppSelector(state => state.content);
  const {data: content, isFetching} = useGetPremiumContentQuery();

  const requiredTier =
    content?.find(c => c.id === paywall.paywallContentId)?.requiredTier ??
    'premium';

  const handlePress = (item: PremiumContent) => {
    if (canAccessContent(membership, item)) {
      navigation.navigate('ContentDetail', {contentId: item.id});
    } else {
      dispatch(showPaywall(item.id));
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={content ?? []}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.content}
        renderItem={({item}) => (
          <ContentCard
            content={item}
            locked={!canAccessContent(membership, item)}
            onPress={() => handlePress(item)}
          />
        )}
        ListEmptyComponent={
          !isFetching ? <EmptyState title={t('content.emptyTitle')} /> : null
        }
      />

      <Paywall
        visible={paywall.paywallVisible}
        requiredTier={requiredTier}
        onUpgrade={() => dispatch(hidePaywall())}
        onDismiss={() => dispatch(hidePaywall())}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  content: {padding: spacing.lg},
});
