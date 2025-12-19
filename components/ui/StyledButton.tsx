import Colors from '@/constants/Colors';
import { spacing } from '@/constants/spacing';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';

export type ButtonVariant = 'default' | 'outlined' | 'red';

export interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: ButtonVariant;
    disabled?: boolean;
    loading?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
    fullWidth?: boolean;
}

export const StyledButton: React.FC<ButtonProps> = ({
    title,
    onPress,
    variant = 'default',
    disabled = false,
    loading = false,
    style,
    textStyle,
    fullWidth = false,
}) => {
    const getButtonStyle = (): ViewStyle => {
        const baseStyle: ViewStyle = {
            ...styles.button,
            ...(fullWidth && styles.fullWidth),
        };

        if (disabled) {
            return {
                ...baseStyle,
                backgroundColor: Colors.gray,
                borderColor: Colors.gray,
            };
        }

        switch (variant) {
            case 'outlined':
                return {
                    ...baseStyle,
                    backgroundColor: Colors.background,
                    borderWidth: 1,
                    borderColor: Colors.border,
                };
            case 'red':
                return {
                    ...baseStyle,
                    backgroundColor: Colors.error,
                };
            case 'default':
            default:
                return {
                    ...baseStyle,
                    backgroundColor: Colors.button,
                };
        }
    };

    const getTextStyle = (): TextStyle => {
        const baseTextStyle: TextStyle = styles.text;

        if (disabled) {
            return {
                ...baseTextStyle,
                color: Colors.lightGray,
            };
        }

        if (variant === 'outlined') {
            return {
                ...baseTextStyle,
                color: Colors.text,
            };
        }

        return {
            ...baseTextStyle,
            color: Colors.white,
        };
    };

    return (
        <TouchableOpacity
            style={[getButtonStyle(), style]}
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.7}
        >
            {loading ? (
                <ActivityIndicator color={variant === 'outlined' ? Colors.button : Colors.white} />
            ) : (
                <Text style={[getTextStyle(), textStyle]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        padding: spacing.md,
        borderRadius: spacing.sm,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 48,
    },
    fullWidth: {
        width: '100%',
    },
    text: {
        fontSize: 16,
    },
});

export default StyledButton;
