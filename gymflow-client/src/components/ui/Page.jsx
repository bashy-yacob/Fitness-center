import React from 'react';
import { Box, Flex, Spinner, Text, Heading } from '@chakra-ui/react';
import { LuArrowLeft, LuCircleAlert, LuInbox } from 'react-icons/lu';
import PageHeader from './PageHeader';

// מסגרת אחידה לעמוד פנימי: רקע, רוחב מרבי וכותרת
export function PageShell({ title, subtitle, aside, maxW = '1200px', children }) {
    return (
        <Box bg="dark.bg" minH="calc(100vh - 89px)" py={{ base: 8, md: 12 }}>
            <Box maxW={maxW} mx="auto" px={{ base: 5, md: 10 }}>
                {title && <PageHeader title={title} subtitle={subtitle} aside={aside} />}
                {children}
            </Box>
        </Box>
    );
}

export function LoadingState({ text = 'טוען נתונים...' }) {
    return (
        <Flex justify="center" align="center" minH="50vh" gap={4} role="status">
            <Spinner size="xl" color="brand.500" />
            <Text color="gf.soft">{text}</Text>
        </Flex>
    );
}

export function ErrorState({ children }) {
    return (
        <Flex role="alert" align="center" gap={3} bg="rgba(239, 68, 68, 0.1)" border="1px solid" borderColor="red.400" borderRadius="14px" p={4}>
            <Box color="red.300"><LuCircleAlert aria-hidden="true" size={20} /></Box>
            <Text color="red.200">{children}</Text>
        </Flex>
    );
}

export function EmptyState({ icon: IconComp = LuInbox, children }) {
    return (
        <Flex direction="column" align="center" justify="center" gap={3} py={12} color="gf.faint" textAlign="center">
            {React.createElement(IconComp, { 'aria-hidden': true, size: 36 })}
            <Text color="gf.subtle">{children}</Text>
        </Flex>
    );
}

// כרטיס בסיסי
export function Panel({ children, ...props }) {
    return (
        <Box bg="dark.card" border="1px solid" borderColor="gf.line" borderRadius="20px" p={{ base: 5, md: 6 }} {...props}>
            {children}
        </Box>
    );
}

export function PanelTitle({ children, aside, as = 'h2' }) {
    return (
        <Flex justify="space-between" align="center" gap={3} mb={5}>
            <Heading as={as} fontSize="lg" fontWeight="700" color="gf.text" m={0}>{children}</Heading>
            {aside}
        </Flex>
    );
}

// כרטיס נתון: אייקון, תווית וערך
export function StatCard({ icon, label, value, note }) {
    return (
        <Panel display="flex" alignItems="center" gap={4}>
            <Flex w="52px" h="52px" flexShrink={0} borderRadius="14px" bg="gf.mint" color="brand.400" align="center" justify="center" fontSize="24px">
                {React.createElement(icon, { 'aria-hidden': true })}
            </Flex>
            <Box minW={0}>
                <Text fontSize="sm" color="gf.subtle">{label}</Text>
                <Text fontSize="28px" fontWeight="800" lineHeight="1.2" color="gf.text">{value}</Text>
                {note && <Text fontSize="sm" color="gf.muted" mt={1}>{note}</Text>}
            </Box>
        </Panel>
    );
}

// כרטיס פעולה מהירה שמוביל לעמוד אחר
export function ActionCard({ icon, label, onClick }) {
    return (
        <Box
            as="button"
            type="button"
            onClick={onClick}
            display="flex"
            alignItems="center"
            gap={3}
            w="full"
            p={5}
            bg="dark.card"
            border="1px solid"
            borderColor="gf.line"
            borderRadius="20px"
            color="gf.text"
            fontSize="md"
            fontWeight="700"
            textAlign="start"
            cursor="pointer"
            transition="border-color 0.2s, transform 0.2s"
            _hover={{ borderColor: 'brand.400', transform: 'translateY(-2px)' }}
            _focusVisible={{ outline: '2px solid', outlineColor: 'brand.400', outlineOffset: '2px' }}
        >
            <Flex w="40px" h="40px" flexShrink={0} borderRadius="12px" bg="gf.mint" color="brand.400" align="center" justify="center" fontSize="20px">
                {React.createElement(icon, { 'aria-hidden': true })}
            </Flex>
            <Box as="span" flex="1">{label}</Box>
            <Box as="span" color="brand.400" aria-hidden="true"><LuArrowLeft /></Box>
        </Box>
    );
}
