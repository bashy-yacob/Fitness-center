import React from 'react';
import { Box, Flex, Text, Button } from '@chakra-ui/react';
import { LuCheck } from 'react-icons/lu';
import { primaryButton, outlineButton } from './buttonStyles';

// כרטיס מנוי אחיד לדף הבית ולעמוד רכישת המנוי
export default function PricingCard({ subscription, highlighted = false, buttonLabel, onSelect }) {
    const features = (subscription.description || '').split('\n').filter(Boolean);

    return (
        <Flex
            direction="column"
            bg="dark.card"
            border="1px solid"
            borderColor={highlighted ? 'brand.500' : '#343b3d'}
            borderRadius="20px"
            p={{ base: 6, md: 8 }}
            transition="transform 0.2s, border-color 0.2s"
            _hover={{ transform: 'translateY(-4px)', borderColor: 'brand.400' }}
        >
            <Text as="h3" fontFamily="body" textShadow="none" letterSpacing="normal" fontSize="xl" fontWeight="700" color="#f3f5f4" m={0}>
                {subscription.name}
            </Text>
            <Flex align="baseline" gap={2} mt={4} mb={6}>
                <Text fontSize="44px" fontWeight="800" lineHeight="1" color="brand.500">
                    ₪{parseFloat(subscription.price).toFixed(0)}
                </Text>
                <Text fontSize="md" color="#98a29e">/ {subscription.duration_days} ימים</Text>
            </Flex>
            <Box as="ul" listStyleType="none" m={0} p={0} flex="1" mb={8}>
                {features.map((feature, idx) => (
                    <Flex as="li" key={idx} gap={3} align="flex-start" color="#c4cbc8" mb={3} lineHeight="1.6">
                        <Flex flexShrink={0} mt="3px" w="20px" h="20px" borderRadius="full" bg="#1d3324" color="brand.400" align="center" justify="center">
                            <LuCheck size={13} strokeWidth={3} aria-hidden="true" />
                        </Flex>
                        {feature}
                    </Flex>
                ))}
            </Box>
            <Button {...(highlighted ? primaryButton : outlineButton)} h="50px" onClick={() => onSelect(subscription.id)}>
                {buttonLabel}
            </Button>
        </Flex>
    );
}
