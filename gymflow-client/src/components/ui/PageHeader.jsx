import React from 'react';
import { Box, Flex, Heading, Text } from '@chakra-ui/react';

// כותרת אחידה לעמודים הפנימיים: קפסולה ירוקה, כותרת h1, משפט משנה ותוכן אופציונלי בצד (למשל תאריך)
export default function PageHeader({ title, subtitle, aside }) {
    return (
        <Flex
            mb={{ base: 8, md: 10 }}
            align={{ base: 'flex-start', md: 'flex-end' }}
            justify="space-between"
            direction={{ base: 'column', md: 'row' }}
            gap={4}
        >
            <Box>
                <Box aria-hidden="true" w="36px" h="6px" borderRadius="full" bg="brand.500" mb={4} />
                <Heading
                    as="h1"
                    fontFamily="body"
                    fontWeight="800"
                    fontSize={{ base: '30px', md: '38px' }}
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
                    <Text mt={2} fontSize={{ base: 'md', md: 'lg' }} color="#a9b2ae">
                        {subtitle}
                    </Text>
                )}
            </Box>
            {aside}
        </Flex>
    );
}
