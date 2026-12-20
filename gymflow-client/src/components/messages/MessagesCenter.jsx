import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Box, Flex, Grid, Text, Input, Button, Spinner } from '@chakra-ui/react';
import { LuSquarePen, LuSearch, LuMailOpen, LuMegaphone, LuUsers, LuMail } from 'react-icons/lu';
import PageHeader from '../ui/PageHeader';
import { primaryButton } from '../ui/buttonStyles';
import { fieldStyles } from '../ui/fieldStyles';
import { formatMessageDate } from './normalizeMessages';

const kindBadges = {
    broadcast: { label: 'הודעה כללית', icon: LuMegaphone },
    class: { label: 'הודעה לחוג', icon: LuUsers },
    private: { label: 'הודעה פרטית', icon: LuMail },
};

function KindBadge({ kind }) {
    const badge = kindBadges[kind] || kindBadges.private;
    const IconEl = React.createElement(badge.icon, { 'aria-hidden': true, size: 13 });
    return (
        <Flex as="span" align="center" gap={1} w="fit-content" fontSize="xs" fontWeight="700" color="brand.400" bg="#1d3324" borderRadius="full" px={2} py="2px">
            {IconEl}
            {badge.label}
        </Flex>
    );
}

const panelStyle = {
    bg: 'dark.card',
    border: '1px solid #343b3d',
    borderRadius: '20px',
};

// מסך הודעות אחיד לכל התפקידים: לשוניות, חיפוש ורשימה בצד אחד, וקריאת ההודעה שנבחרה בצד השני.
// tabs: [{ key, label, messages, emptyText }], renderActions(message): כפתורים נוספות להודעה שנבחרה
export default function MessagesCenter({ title, subtitle, tabs, loading, error, onCompose, renderActions }) {
    const [activeTab, setActiveTab] = useState(tabs[0]?.key);
    const [search, setSearch] = useState('');
    const [selectedKey, setSelectedKey] = useState(null);
    const readerRef = useRef(null);

    const currentTab = tabs.find((t) => t.key === activeTab) || tabs[0];

    const visibleMessages = useMemo(() => {
        const term = search.trim().toLowerCase();
        const list = currentTab?.messages || [];
        if (!term) return list;
        return list.filter((m) =>
            [m.title, m.counterpart, m.body].join(' ').toLowerCase().includes(term)
        );
    }, [currentTab, search]);

    const selected = visibleMessages.find((m) => m.key === selectedKey) || null;

    // כשמחליפים לשונית או שהרשימה משתנה, בוחרים אוטומטית את ההודעה הראשונה
    useEffect(() => {
        if (!visibleMessages.some((m) => m.key === selectedKey)) {
            setSelectedKey(visibleMessages[0]?.key ?? null);
        }
    }, [visibleMessages, selectedKey]);

    const selectMessage = (key) => {
        setSelectedKey(key);
        // בטלפון הקריאה מופיעה מתחת לרשימה, אז גוללים אליה
        if (window.matchMedia('(max-width: 991px)').matches) {
            readerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <Box bg="dark.bg" minH="100vh" py={{ base: 8, md: 12 }}>
            <Box maxW="1200px" mx="auto" px={{ base: 5, md: 10 }}>
                <PageHeader
                    title={title}
                    subtitle={subtitle}
                    aside={
                        onCompose && (
                            <Button {...primaryButton} onClick={onCompose}>
                                <LuSquarePen aria-hidden="true" />
                                הודעה חדשה
                            </Button>
                        )
                    }
                />

                {error && (
                    <Text color="red.300" mb={4}>{error}</Text>
                )}

                <Grid templateColumns={{ base: 'minmax(0, 1fr)', lg: '400px minmax(0, 1fr)' }} gap={5} alignItems="start">
                    {/* רשימת ההודעות */}
                    <Box {...panelStyle} p={4}>
                        <Flex role="tablist" aria-label="סוגי הודעות" gap={1} bg="#1a1f20" borderRadius="14px" p={1} mb={4}>
                            {tabs.map((tab) => {
                                const active = tab.key === currentTab?.key;
                                return (
                                    <Box
                                        as="button"
                                        type="button"
                                        role="tab"
                                        aria-selected={active}
                                        key={tab.key}
                                        onClick={() => setActiveTab(tab.key)}
                                        flex="1"
                                        h="40px"
                                        px={2}
                                        borderRadius="10px"
                                        border="none"
                                        bg={active ? 'brand.500' : 'transparent'}
                                        color={active ? '#08210f' : '#a9b2ae'}
                                        fontSize="sm"
                                        fontWeight="700"
                                        letterSpacing="normal"
                                        boxShadow="none"
                                        cursor="pointer"
                                        transition="background 0.2s, color 0.2s"
                                        _hover={{ bg: active ? 'brand.500' : '#262d2f', color: active ? '#08210f' : '#f3f5f4' }}
                                        _focusVisible={{ outline: '2px solid', outlineColor: 'brand.400', outlineOffset: '2px' }}
                                    >
                                        {tab.label}
                                        <Box as="span" ms={1} fontWeight="500" color={active ? '#08210f' : '#6f7a76'}>
                                            ({tab.messages.length})
                                        </Box>
                                    </Box>
                                );
                            })}
                        </Flex>

                        <Box position="relative" mb={3}>
                            <Box position="absolute" insetInlineStart="14px" top="50%" transform="translateY(-50%)" color="#6f7a76" pointerEvents="none" zIndex={1}>
                                <LuSearch aria-hidden="true" />
                            </Box>
                            <Input
                                type="text"
                                aria-label="חיפוש בהודעות"
                                placeholder="חיפוש לפי שם או תוכן..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                {...fieldStyles}
                                h="44px"
                                style={{ paddingInlineStart: '42px' }}
                            />
                        </Box>

                        {loading ? (
                            <Flex justify="center" align="center" gap={3} py={10}>
                                <Spinner color="brand.500" />
                                <Text color="#c4cbc8">טוען הודעות...</Text>
                            </Flex>
                        ) : visibleMessages.length === 0 ? (
                            <Text color="#6f7a76" textAlign="center" py={10}>
                                {search ? 'לא נמצאו הודעות שמתאימות לחיפוש.' : currentTab?.emptyText || 'לא נמצאו הודעות.'}
                            </Text>
                        ) : (
                            <Flex as="ul" direction="column" gap={2} listStyleType="none" m={0} p={0} maxH={{ lg: '560px' }} overflowY="auto">
                                {visibleMessages.map((m) => {
                                    const active = m.key === selected?.key;
                                    return (
                                        <Box as="li" key={m.key}>
                                            <Box
                                                as="button"
                                                type="button"
                                                onClick={() => selectMessage(m.key)}
                                                aria-current={active ? 'true' : undefined}
                                                w="full"
                                                textAlign="start"
                                                p={3}
                                                borderRadius="14px"
                                                border="1px solid"
                                                borderColor={active ? 'brand.500' : 'transparent'}
                                                bg={active ? '#1f2a23' : '#1a1f20'}
                                                color="#f3f5f4"
                                                fontSize="sm"
                                                fontWeight="400"
                                                letterSpacing="normal"
                                                boxShadow="none"
                                                cursor="pointer"
                                                transition="border-color 0.2s, background 0.2s"
                                                _hover={{ borderColor: active ? 'brand.500' : '#3a4547', bg: active ? '#1f2a23' : '#1e2426', color: '#f3f5f4' }}
                                                _focusVisible={{ outline: '2px solid', outlineColor: 'brand.400', outlineOffset: '2px' }}
                                            >
                                                <Flex justify="space-between" align="baseline" gap={3}>
                                                    <Text as="span" fontWeight="700" color="#f3f5f4" truncate>{m.title}</Text>
                                                    <Text as="span" fontSize="xs" color="#8a9591" flexShrink={0}>{formatMessageDate(m.date)}</Text>
                                                </Flex>
                                                <Text as="span" display="block" mt={1} color="#a9b2ae" truncate>
                                                    {m.body || '(ללא תוכן)'}
                                                </Text>
                                                {m.kind === 'class' && <Box mt={2}><KindBadge kind="class" /></Box>}
                                            </Box>
                                        </Box>
                                    );
                                })}
                            </Flex>
                        )}
                    </Box>

                    {/* קריאת ההודעה */}
                    <Box ref={readerRef} {...panelStyle} p={{ base: 6, md: 8 }} minH={{ lg: '420px' }} scrollMarginTop="100px" aria-live="polite">
                        {selected ? (
                            <Flex direction="column" gap={5}>
                                <Flex justify="space-between" align="flex-start" gap={4} wrap="wrap">
                                    <Box>
                                        <KindBadge kind={selected.kind} />
                                        <Text as="h2" fontFamily="body" textShadow="none" letterSpacing="normal" fontSize={{ base: 'xl', md: '2xl' }} fontWeight="800" color="#f3f5f4" m={0} mt={3}>
                                            {selected.title}
                                        </Text>
                                    </Box>
                                    {renderActions && <Flex gap={2}>{renderActions(selected)}</Flex>}
                                </Flex>

                                <Flex gap={6} wrap="wrap" fontSize="sm" pb={5} borderBottom="1px solid #343b3d">
                                    <Flex gap={2}>
                                        <Text color="#8a9591">{selected.counterpartLabel}:</Text>
                                        <Text color="#f3f5f4" fontWeight="700">{selected.counterpart}</Text>
                                    </Flex>
                                    <Flex gap={2}>
                                        <Text color="#8a9591">נשלחה:</Text>
                                        <Text color="#f3f5f4">{formatMessageDate(selected.date)}</Text>
                                    </Flex>
                                </Flex>

                                <Text color="#d7dcda" fontSize="lg" lineHeight="1.8" whiteSpace="pre-wrap">
                                    {selected.body || '(ללא תוכן)'}
                                </Text>
                            </Flex>
                        ) : (
                            <Flex direction="column" align="center" justify="center" gap={3} minH="300px" color="#6f7a76" textAlign="center">
                                <Box fontSize="40px"><LuMailOpen aria-hidden="true" /></Box>
                                <Text color="#8a9591">בחרו הודעה מהרשימה כדי לקרוא אותה</Text>
                            </Flex>
                        )}
                    </Box>
                </Grid>
            </Box>
        </Box>
    );
}
