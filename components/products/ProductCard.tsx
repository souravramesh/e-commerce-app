import BoxView from '@/components/layout/BoxView';
import StyledText from '@/components/ui/StyledText';
import Colors from '@/constants/Colors';
import { spacing } from '@/constants/spacing';
import { useCart } from '@/context/CartContext';
import { Product } from '@/types/product';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';
import Toast from 'react-native-toast-message';

interface ProductCardProps {
    product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
    const router = useRouter();
    const { addToCart } = useCart();

    const handleAddToCart = (e: any) => {
        e.stopPropagation();
        addToCart(product, 1);

        Toast.show({
            type: 'success',
            text1: 'Added to Cart',
            text2: `${product.title}`,
            position: 'bottom',
            visibilityTime: 2000,
        });
    };

    return (
        <TouchableOpacity
            onPress={() => router.push(`/product/${product.id}`)}
            activeOpacity={0.7}
        >
            <BoxView
                bg={Colors.surface}
                r={spacing.md}
                p={spacing.md}
                style={styles.card}
            >
                <BoxView ai="center" mb={spacing.sm}>
                    <Image
                        source={{ uri: product.image }}
                        style={styles.image}
                        resizeMode="contain"
                    />
                </BoxView>

                <StyledText
                    weight="600"
                    numberOfLines={2}
                    mb={spacing.xs}
                >
                    {product.title}
                </StyledText>

                <BoxView fd="row" ai="center" g={spacing.xs} mb={spacing.xs}>
                    <Ionicons name="star" size={14} color={Colors.rating} />
                    <StyledText size={12} weight="500" color={Colors.textSecondary}>
                        {product.rating.rate.toFixed(1)}
                    </StyledText>
                    <StyledText size={12} color={Colors.placeholder}>
                        ({product.rating.count})
                    </StyledText>
                </BoxView>

                <BoxView fd="row" jc="space-between" ai="center" mt={spacing.xs}>
                    <StyledText size={20} weight="700" color={Colors.price}>
                        ${product.price.toFixed(2)}
                    </StyledText>

                    <TouchableOpacity
                        onPress={handleAddToCart}
                        style={styles.addButton}
                    >
                        <Ionicons name="add-circle" size={32} color={Colors.success} />
                    </TouchableOpacity>
                </BoxView>
            </BoxView>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    image: {
        width: 120,
        height: 120,
    },
    addButton: {
        padding: spacing.xs,
    },
});
