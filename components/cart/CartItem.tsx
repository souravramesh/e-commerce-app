import BoxView from '@/components/layout/BoxView';
import StyledText from '@/components/ui/StyledText';
import Colors from '@/constants/Colors';
import { spacing } from '@/constants/spacing';
import { useCart } from '@/context/CartContext';
import { CartItem as CartItemType } from '@/types/product';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';
import FlexView from '../layout/FlexView';

interface CartItemProps {
    item: CartItemType;
}

export const CartItem = ({ item }: CartItemProps) => {
    const { updateQuantity, removeFromCart } = useCart();
    const { product, quantity } = item;

    const handleIncrement = () => updateQuantity(product.id, quantity + 1);
    const handleDecrement = () => updateQuantity(product.id, quantity - 1);
    const handleRemove = () => removeFromCart(product.id);

    const itemTotal = product.price * quantity;

    return (
        <BoxView
            bg={Colors.surface}
            r={spacing.md}
            p={spacing.md}
            mb={spacing.md}
            fd="row"
            g={spacing.md}
            style={styles.card}
        >
            <BoxView bg={Colors.white} r={spacing.sm} p={spacing.sm}>
                <Image
                    source={{ uri: product.image }}
                    style={styles.image}
                    resizeMode="contain"
                />
            </BoxView>

            <FlexView>
                <StyledText
                    weight="600"
                    numberOfLines={2}
                    mb={spacing.xs}
                >
                    {product.title}
                </StyledText>

                <StyledText size={16} weight="700" color={Colors.price} mb={spacing.sm}>
                    ${product.price.toFixed(2)}
                </StyledText>

                <BoxView fd="row" ai="center" jc="space-between">
                    <BoxView fd="row" ai="center" g={spacing.sm}>
                        <TouchableOpacity
                            onPress={handleDecrement}
                            style={styles.quantityButton}
                        >
                            <Ionicons name="remove-circle-outline" size={24} color={Colors.primary} />
                        </TouchableOpacity>

                        <StyledText size={16} weight="700" color={Colors.text} w={30} align="center">
                            {quantity}
                        </StyledText>

                        <TouchableOpacity
                            onPress={handleIncrement}
                            style={styles.quantityButton}
                        >
                            <Ionicons name="add-circle-outline" size={24} color={Colors.primary} />
                        </TouchableOpacity>
                    </BoxView>

                    <BoxView ai="flex-end">
                        <StyledText weight="700" mb={spacing.xs}>
                            ${itemTotal.toFixed(2)}
                        </StyledText>
                        <TouchableOpacity onPress={handleRemove}>
                            <Ionicons name="trash-outline" size={20} color={Colors.error} />
                        </TouchableOpacity>
                    </BoxView>
                </BoxView>
            </FlexView>
        </BoxView>
    );
};

const styles = StyleSheet.create({
    card: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    image: {
        width: 80,
        height: 80,
    },
    quantityButton: {
        padding: spacing.xs,
    },
});
