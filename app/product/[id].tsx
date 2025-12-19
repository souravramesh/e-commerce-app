import FlexView from '@/components/layout/FlexView';
import { ProductDetail } from '@/components/products/ProductDetail';
import HeaderWithBack from '@/components/ui/HeaderWithBack';
import StyledText from '@/components/ui/StyledText';
import Colors from '@/constants/Colors';
import { spacing } from '@/constants/spacing';
import { useProduct } from '@/hooks/useProducts';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProductDetailScreen () {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const productId = parseInt(id as string);
    const { data: product, isLoading, error } = useProduct(productId);

    if (isLoading) {
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
                <FlexView jc="center" ai="center">
                    <ActivityIndicator size="large" color={Colors.primary} />
                </FlexView>
            </SafeAreaView>
        );
    }

    if (error || !product) {
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
                <FlexView jc="center" ai="center" p={spacing.xl}>
                    <StyledText size={18} weight="600" color={Colors.error} mb={spacing.sm} align="center">
                        Product not found
                    </StyledText>
                    <TouchableOpacity onPress={() => router.back()}>
                        <StyledText color={Colors.primary} align="center">
                            Go back
                        </StyledText>
                    </TouchableOpacity>
                </FlexView>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
            <HeaderWithBack title="Product Details" />
            <ProductDetail product={product} />
        </SafeAreaView>
    );
}
