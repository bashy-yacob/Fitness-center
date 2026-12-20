import React from 'react';
import { Box, Heading, Text } from '@chakra-ui/react';

// כותרת אחידה למקטעי דף הבית: קפסולה ירוקה קטנה, כותרת ומשפט משנה אופציונלי
export default function SectionHeader({ id, title, subtitle, align = 'start' }) {
    const centered = align === 'center';
    return (
        <Box mb={{ base: 8, md: 12 }} textAlign={centered ? 'center' : 'start'}>
            <Box
                aria-hidden="true"
                w="36px"
                h="6px"
                borderRadius="full"
                bg="brand.500"
                mb={4}
                mx={centered ? 'auto' : 0}
            />
            <Heading
                as="h2"
                id={id}
                fontFamily="body"
                fontWeight="800"
                fontSize={{ base: '30px', md: '40px' }}
                lineHeight="1.15"
                letterSpacing="-0.5px"
                textShadow="none"
                textTransform="none"
                color="#f3f5f4"
                m={0}
            >
                {title}
            </Heading>
            {subtitle && (
                <Text mt={3} fontSize={{ base: 'md', md: 'lg' }} color="#a9b2ae">
                    {subtitle}
                </Text>
            )}
        </Box>
    );
}
