import BoxView from '@/components/layout/BoxView';
import StyledButton from '@/components/ui/StyledButton';
import StyledText from '@/components/ui/StyledText';
import Colors from '@/constants/Colors';
import { spacing } from '@/constants/spacing';
import { useCart } from '@/context/CartContext';
import { Product } from '@/types/product';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, Modal, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

interface ProductDetailProps {
    product: Product;
}

export const ProductDetail = ({ product }: ProductDetailProps) => {
    const [quantity, setQuantity] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const { addToCart } = useCart();
    const router = useRouter();

    const handleAddToCart = () => {
        addToCart(product, quantity);
        setShowModal(true);

        setTimeout(() => {
            setShowModal(false);
            setQuantity(1);
        }, 3000);
    };

    const handleGoToCart = () => {
        setShowModal(false);
        router.push('/cart');
    };

    const incrementQuantity = () => setQuantity((prev) => prev + 1);
    const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1));

    return (
        <ScrollView showsVerticalScrollIndicator={false}>
            <BoxView p={spacing.md}>
                <BoxView bg={Colors.surface} r={spacing.md} p={spacing.lg} ai="center" mb={spacing.md}>
                    <Image
                        source={{ uri: product.image }}
                        style={styles.image}
                        resizeMode="contain"
                    />
                </BoxView>

                <StyledText size={24} weight="700" color={Colors.text} mb={spacing.sm}>
                    {product.title}
                </StyledText>

                <BoxView fd="row" ai="center" g={spacing.sm} mb={spacing.md}>
                    <BoxView bg={Colors.lightGray} px={spacing.sm} py={spacing.xs} r={spacing.xs}>
                        <StyledText size={12} weight="600" color={Colors.textSecondary}>
                            {product.category.toUpperCase()}
                        </StyledText>
                    </BoxView>

                    <BoxView fd="row" ai="center" g={spacing.xs}>
                        <Ionicons name="star" size={16} color={Colors.rating} />
                        <StyledText weight="600" color={Colors.text}>
                            {product.rating.rate.toFixed(1)}
                        </StyledText>
                        <StyledText color={Colors.textSecondary}>
                            ({product.rating.count} reviews)
                        </StyledText>
                    </BoxView>
                </BoxView>

                <StyledText size={32} weight="700" color={Colors.price} mb={spacing.md}>
                    ${product.price.toFixed(2)}
                </StyledText>

                <StyledText size={16} weight="600" color={Colors.text} mb={spacing.xs}>
                    Description
                </StyledText>
                <StyledText
                    color={Colors.textSecondary}
                    line={22}
                    mb={spacing.xl}
                >
                    {product.description}
                </StyledText>

                <BoxView fd="row" ai="center" jc="space-between" mb={spacing.md}>
                    <StyledText size={16} weight="600" color={Colors.text}>
                        Quantity
                    </StyledText>

                    <BoxView fd="row" ai="center" g={spacing.md}>
                        <StyledButton
                            title="-"
                            onPress={decrementQuantity}
                            variant="outlined"
                            style={styles.quantityButton}
                        />
                        <StyledText size={18} weight="700" color={Colors.text} w={40} align="center">
                            {quantity}
                        </StyledText>
                        <StyledButton
                            title="+"
                            onPress={incrementQuantity}
                            variant="outlined"
                            style={styles.quantityButton}
                        />
                    </BoxView>
                </BoxView>

                <StyledButton
                    title={`Add ${quantity} to Cart`}
                    onPress={handleAddToCart}
                    fullWidth
                />
            </BoxView>

            {/* Success Modal */}
            <Modal
                visible={showModal}
                transparent
                animationType="fade"
                onRequestClose={() => setShowModal(false)}
                statusBarTranslucent
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowModal(false)}
                >
                    <BoxView
                        bg={Colors.background}
                        r={spacing.md}
                        p={spacing.xl}
                        mx={spacing.xl}
                        ai="center"
                        style={styles.modalContent}
                    >
                        <BoxView
                            bg={Colors.success}
                            r={50}
                            w={60}
                            h={60}
                            jc="center"
                            ai="center"
                            mb={spacing.md}
                        >
                            <Ionicons name="checkmark" size={40} color={Colors.white} />
                        </BoxView>

                        <StyledText size={20} weight="700" mb={spacing.xs} align="center">
                            Added to Cart!
                        </StyledText>

                        <StyledText color={Colors.textSecondary} mb={spacing.lg} align="center">
                            {quantity} {quantity === 1 ? 'item' : 'items'} added successfully
                        </StyledText>

                        <BoxView fd="row" ai="center" jc="space-between">
                            <StyledButton
                                title="Go to Cart"
                                onPress={handleGoToCart}
                                fullWidth
                            />
                        </BoxView>
                    </BoxView>
                </TouchableOpacity>
            </Modal>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    image: {
        width: 250,
        height: 250,
    },
    quantityButton: {
        minHeight: 40,
        width: 40,
        padding: 0,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
});
