import React from 'react';
import { Box, Table, Text } from '@chakra-ui/react';

// טבלה אחידה: כרטיס עם גלילה אופקית בטלפון, כותרות שקטות ושורות עם קו דק.
// columns: [{ key, label, render?(row), width?, align? }]
export default function DataTable({ columns, rows, rowKey = 'id', emptyText = 'אין נתונים להצגה.', caption }) {
    return (
        <Box bg="dark.card" border="1px solid" borderColor="gf.line" borderRadius="20px" overflow="hidden">
            <Box overflowX="auto">
                <Table.Root size="md" bg="transparent" minW="640px">
                    {caption && <Table.Caption srOnly>{caption}</Table.Caption>}
                    <Table.Header>
                        <Table.Row bg="gf.surface" borderBottom="1px solid" borderColor="gf.line">
                            {columns.map((col) => (
                                <Table.ColumnHeader
                                    key={col.key}
                                    color="gf.subtle"
                                    fontSize="sm"
                                    fontWeight="700"
                                    py={4}
                                    px={5}
                                    w={col.width}
                                    textAlign={col.align || 'start'}
                                    borderColor="gf.line"
                                >
                                    {col.label}
                                </Table.ColumnHeader>
                            ))}
                        </Table.Row>
                    </Table.Header>
                    <Table.Body>
                        {rows.length === 0 ? (
                            <Table.Row bg="transparent">
                                <Table.Cell colSpan={columns.length} py={10} textAlign="center" borderColor="gf.line">
                                    <Text color="gf.subtle">{emptyText}</Text>
                                </Table.Cell>
                            </Table.Row>
                        ) : (
                            rows.map((row, idx) => (
                                <Table.Row
                                    key={row[rowKey] ?? idx}
                                    bg="transparent"
                                    borderBottom={idx < rows.length - 1 ? '1px solid' : 'none'}
                                    borderColor="gf.line"
                                    _hover={{ bg: 'rgba(255,255,255,0.02)' }}
                                >
                                    {columns.map((col) => (
                                        <Table.Cell
                                            key={col.key}
                                            color="gf.soft"
                                            py={4}
                                            px={5}
                                            textAlign={col.align || 'start'}
                                            borderColor="gf.line"
                                            verticalAlign="middle"
                                        >
                                            {col.render ? col.render(row) : row[col.key]}
                                        </Table.Cell>
                                    ))}
                                </Table.Row>
                            ))
                        )}
                    </Table.Body>
                </Table.Root>
            </Box>
        </Box>
    );
}

const badgeTones = {
    success: { bg: 'gf.mint', color: 'brand.400' },
    danger: { bg: 'rgba(239, 68, 68, 0.12)', color: 'red.300' },
    warning: { bg: 'rgba(234, 179, 8, 0.12)', color: 'yellow.300' },
    neutral: { bg: '#2f3739', color: 'gf.soft' },
};

// תווית סטטוס קטנה
export function StatusBadge({ tone = 'neutral', children }) {
    const t = badgeTones[tone] || badgeTones.neutral;
    return (
        <Text as="span" display="inline-block" fontSize="sm" fontWeight="700" px={3} py="3px" borderRadius="full" bg={t.bg} color={t.color} whiteSpace="nowrap">
            {children}
        </Text>
    );
}
