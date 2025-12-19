import BoxView from '@/components/layout/BoxView';
import StyledText from '@/components/ui/StyledText';
import Colors from '@/constants/Colors';
import { spacing } from '@/constants/spacing';
import { useCart } from '@/context/CartContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

export const Header = () => {
    const router = useRouter();
    const { cart } = useCart();

    return (
        <BoxView
            fd="row"
            jc="space-between"
            ai="center"
            px={spacing.md}
            py={spacing.md}
            bg={Colors.background}
            bw={1}
            bco={Colors.border}
        >
            <StyledText size={24} weight="700" color={Colors.primary}>
                ShopHub
            </StyledText>

            <TouchableOpacity
                onPress={() => router.push('/cart')}
                style={styles.cartButton}
            >
                <Ionicons name="cart-outline" size={28} color={Colors.text} />
                {cart.totalItems > 0 && (
                    <BoxView
                        po="absolute"
                        to={-4}
                        ri={-4}
                        bg={Colors.success}
                        r={10}
                        w={20}
                        h={20}
                        jc="center"
                        ai="center"
                    >
                        <StyledText size={10} weight="700" color={Colors.white}>
                            {cart.totalItems > 99 ? '99+' : cart.totalItems}
                        </StyledText>
                    </BoxView>
                )}
            </TouchableOpacity>
        </BoxView>
    );
};

const styles = StyleSheet.create({
    cartButton: {
        position: 'relative',
        padding: spacing.xs,
    },
});
