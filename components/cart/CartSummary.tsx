import BoxView from '@/components/layout/BoxView';
import StyledText from '@/components/ui/StyledText';
import Colors from '@/constants/Colors';
import { spacing } from '@/constants/spacing';
import { useCart } from '@/context/CartContext';
import React from 'react';
import { StyleSheet } from 'react-native';
import Divider from '../layout/Divider';

export const CartSummary = () => {
    const { cart } = useCart();

    return (
        <BoxView bg={Colors.surface} r={spacing.md} p={spacing.md} style={styles.summary}>
            <StyledText size={18} weight="700" mb={spacing.md}>
                Order Summary
            </StyledText>

            <BoxView fd="row" jc="space-between" mb={spacing.sm}>
                <StyledText color={Colors.textSecondary}>
                    Items ({cart.totalItems})
                </StyledText>
                <StyledText weight="600">
                    ${cart.subtotal.toFixed(2)}
                </StyledText>
            </BoxView>

            <BoxView fd="row" jc="space-between" mb={spacing.sm}>
                <StyledText color={Colors.textSecondary}>
                    Shipping
                </StyledText>
                <StyledText weight="600" color={Colors.success}>
                    FREE
                </StyledText>
            </BoxView>

            <Divider my={spacing.sm} />

            <BoxView fd="row" jc="space-between" mb={spacing.md}>
                <StyledText size={18} weight="700" color={Colors.text}>
                    Total
                </StyledText>
                <StyledText size={20} weight="700" color={Colors.price}>
                    ${cart.subtotal.toFixed(2)}
                </StyledText>
            </BoxView>
        </BoxView>
    );
};

const styles = StyleSheet.create({
    summary: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
});
