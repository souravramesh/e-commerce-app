import FlexView from '@/components/layout/FlexView';
import { ProductCard } from '@/components/products/ProductCard';
import { Header } from '@/components/ui/Header';
import StyledText from '@/components/ui/StyledText';
import Colors from '@/constants/Colors';
import { spacing } from '@/constants/spacing';
import { useProducts } from '@/hooks/useProducts';
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Index () {
  const { data: products, isLoading, error, refetch } = useProducts();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  if (isLoading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
        <Header />
        <FlexView jc="center" ai="center">
          <ActivityIndicator size="large" color={Colors.primary} />
          <StyledText size={16} color={Colors.textSecondary} mt={spacing.md}>
            Loading products...
          </StyledText>
        </FlexView>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
        <Header />
        <FlexView jc="center" ai="center" p={spacing.xl}>
          <StyledText size={18} weight="600" color={Colors.error} mb={spacing.sm} align="center">
            Error loading products
          </StyledText>
          <StyledText size={14} color={Colors.textSecondary} align="center">
            Please check your internet connection and try again.
          </StyledText>
        </FlexView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
      <Header />
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[Colors.primary]}
            tintColor={Colors.primary}
          />
        }
        renderItem={({ item }) => (
          <FlexView style={{ maxWidth: '50%' }}>
            <ProductCard product={item} />
          </FlexView>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    padding: spacing.md,
  },
  columnWrapper: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
});
