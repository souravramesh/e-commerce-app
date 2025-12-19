import Colors from '@/constants/Colors'
import { spacing } from '@/constants/spacing'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import React from 'react'
import { TouchableOpacity } from 'react-native'
import BoxView from '../layout/BoxView'
import StyledText from './StyledText'

export default function HeaderWithBack ({ title }: { title: string }) {
    const router = useRouter();
    return (
        <BoxView
            fd="row"
            ai="center"
            px={spacing.md}
            py={spacing.md}
            bg={Colors.background}
            bw={1}
            bco={Colors.border}
        >
            <TouchableOpacity onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={24} color={Colors.text} />
            </TouchableOpacity>
            <StyledText size={18} weight="600" color={Colors.text} ml={spacing.md}>
                {title}
            </StyledText>
        </BoxView>
    )
}