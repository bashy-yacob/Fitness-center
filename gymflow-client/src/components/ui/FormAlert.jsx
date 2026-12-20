import React from 'react';
import { Flex, Text, Box } from '@chakra-ui/react';
import { LuCircleAlert, LuCircleCheck } from 'react-icons/lu';

// הודעת שגיאה או הצלחה בתוך טופס
export default function FormAlert({ status = 'error', children }) {
    const isError = status === 'error';
    const Icon = isError ? LuCircleAlert : LuCircleCheck;
    return (
        <Flex
            role={isError ? 'alert' : 'status'}
            gap={3}
            align="flex-start"
            bg={isError ? 'rgba(239, 68, 68, 0.1)' : 'gf.mint'}
            border="1px solid"
            borderColor={isError ? 'red.400' : 'brand.500'}
            borderRadius="12px"
            p={3}
        >
            <Box color={isError ? 'red.300' : 'brand.400'} mt="2px" flexShrink={0}>
                <Icon aria-hidden="true" size={18} />
            </Box>
            <Text color={isError ? 'red.200' : 'brand.300'} whiteSpace="pre-line" fontSize="sm" lineHeight="1.6">
                {children}
            </Text>
        </Flex>
    );
}
