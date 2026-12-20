import React from 'react';
import { Box, Flex } from '@chakra-ui/react';

// בורר לשוניות קטן (למשל סינון לפי סוג). options: [{ value, label }]
export default function SegmentedTabs({ options, value, onChange, label }) {
    return (
        <Flex role="tablist" aria-label={label} gap={1} bg="gf.surface" border="1px solid" borderColor="gf.line" borderRadius="14px" p={1} w="fit-content" maxW="full" overflowX="auto">
            {options.map((opt) => {
                const active = opt.value === value;
                return (
                    <Box
                        as="button"
                        type="button"
                        role="tab"
                        aria-selected={active}
                        key={opt.value}
                        onClick={() => onChange(opt.value)}
                        h="38px"
                        px={4}
                        borderRadius="10px"
                        bg={active ? 'brand.500' : 'transparent'}
                        color={active ? '#08210f' : 'gf.muted'}
                        fontSize="sm"
                        fontWeight="700"
                        whiteSpace="nowrap"
                        cursor="pointer"
                        transition="background 0.2s, color 0.2s"
                        _hover={{ bg: active ? 'brand.500' : '#262d2f', color: active ? '#08210f' : 'gf.text' }}
                        _focusVisible={{ outline: '2px solid', outlineColor: 'brand.400', outlineOffset: '2px' }}
                    >
                        {opt.label}
                    </Box>
                );
            })}
        </Flex>
    );
}
