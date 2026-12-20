import React from 'react';
import { Box, Flex, Grid, Heading, Text } from '@chakra-ui/react';
import { LuDumbbell } from 'react-icons/lu';
import PhonePreview from '../landing/PhonePreview';

// מבנה משותף להתחברות ולהרשמה: טופס מימין, ובמסך רחב תצוגת האזור האישי משמאל
export default function AuthLayout({ title, subtitle, children, footer, wide = false }) {
    return (
        <Grid
            templateColumns={{ base: 'minmax(0, 1fr)', lg: 'minmax(0, 1fr) minmax(0, 0.9fr)' }}
            minH="calc(100vh - 89px)"
            bg="dark.bg"
        >
            <Flex align="center" justify="center" px={{ base: 5, md: 10 }} py={{ base: 10, md: 16 }}>
                <Box w="full" maxW={wide ? '620px' : '440px'}>
                    <Flex
                        aria-hidden="true"
                        w="48px"
                        h="48px"
                        borderRadius="14px"
                        bg="brand.500"
                        color="#08210f"
                        align="center"
                        justify="center"
                        fontSize="26px"
                        mb={6}
                    >
                        <LuDumbbell />
                    </Flex>
                    <Heading as="h1" fontWeight="800" fontSize={{ base: '30px', md: '36px' }} lineHeight="1.15" letterSpacing="-0.5px" color="gf.text" mb={2}>
                        {title}
                    </Heading>
                    {subtitle && <Text color="gf.muted" fontSize="lg" mb={8}>{subtitle}</Text>}
                    <Box bg="dark.card" border="1px solid" borderColor="gf.line" borderRadius="20px" p={{ base: 6, md: 8 }} mt={subtitle ? 0 : 8}>
                        {children}
                    </Box>
                    {footer && <Box mt={6} textAlign="center">{footer}</Box>}
                </Box>
            </Flex>

            <Flex
                display={{ base: 'none', lg: 'flex' }}
                position="relative"
                overflow="hidden"
                bg="gf.panel"
                borderTopRightRadius="56px"
                align="center"
                justify="center"
                aria-hidden="true"
                _before={{
                    content: '""',
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: "url('/images/cyril-saulnier-TsVN31Dzyv4-unsplash.jpg')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    opacity: 0.07,
                    filter: 'grayscale(1)',
                }}
            >
                <Flex position="absolute" top="48px" insetInlineStart="48px" gap="12px">
                    <Box w="140px" h="10px" borderRadius="full" bg="brand.500" />
                    <Box w="48px" h="10px" borderRadius="full" bg="#2f3739" />
                </Flex>
                <Box position="relative">
                    <PhonePreview />
                </Box>
            </Flex>
        </Grid>
    );
}
