import { CartItem } from '@/components/cart/CartItem';
import { CartSummary } from '@/components/cart/CartSummary';
import BoxView from '@/components/layout/BoxView';
import FlexView from '@/components/layout/FlexView';
import HeaderWithBack from '@/components/ui/HeaderWithBack';
import StyledButton from '@/components/ui/StyledButton';
import StyledText from '@/components/ui/StyledText';
import Colors from '@/constants/Colors';
import { spacing } from '@/constants/spacing';
import { useCart } from '@/context/CartContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CartScreen () {
    const router = useRouter();
    const { cart } = useCart();

    if (cart.items.length === 0) {
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
                <HeaderWithBack title="Shopping Cart" />
                <FlexView jc="center" ai="center" p={spacing.xl}>
                    <Ionicons name="cart-outline" size={80} color={Colors.placeholder} />
                    <StyledText
                        size={20}
                        weight="600"
                        color={Colors.text}
                        mt={spacing.lg}
                        mb={spacing.sm}
                        align="center"
                    >
                        Your cart is empty
                    </StyledText>
                    <StyledText
                        color={Colors.textSecondary}
                        mb={spacing.xl}
                        align="center"
                    >
                        Add some products to get started!
                    </StyledText>
                    <StyledButton
                        title="Continue Shopping"
                        onPress={() => router.push('/')}
                    />
                </FlexView>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
            <HeaderWithBack title="Shopping Cart" />
            <FlatList
                data={cart.items}
                keyExtractor={(item) => item.product.id.toString()}
                contentContainerStyle={{ padding: spacing.md }}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => <CartItem item={item} />}
            />
            <BoxView mt={spacing.md} g={spacing.md} px={spacing.md}>
                <CartSummary />
                <StyledButton
                    title="Proceed to Checkout"
                    onPress={() => {
                        alert('Checkout functionality coming soon!');
                    }}
                    fullWidth
                />
            </BoxView>
        </SafeAreaView>
    );
}
