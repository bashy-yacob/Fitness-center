import React from 'react';
import { Box, Flex, Grid, Text } from '@chakra-ui/react';
import { LuLayoutDashboard, LuUsers, LuCalendarDays, LuLayers, LuCreditCard, LuMessageSquare } from 'react-icons/lu';

// תצוגה סטטית של דשבורד ההנהלה, לדף הפתיחה בלבד (נתוני דוגמה)
const navItems = [
    { icon: LuLayoutDashboard, label: 'לוח בקרה', active: true },
    { icon: LuUsers, label: 'משתמשים' },
    { icon: LuCalendarDays, label: 'שיעורים' },
    { icon: LuLayers, label: 'חבילות' },
    { icon: LuCreditCard, label: 'תשלומים' },
    { icon: LuMessageSquare, label: 'הודעות' },
];

const stats = [
    { label: 'מתאמנים פעילים', value: '412', note: '+18 החודש', up: true },
    { label: 'הכנסות החודש', value: '₪86,450', note: '+6.2% מהחודש הקודם', up: true },
    { label: 'תשלומים פתוחים', value: '7', note: 'סה״כ ₪2,150' },
];

const todayClasses = [
    { name: 'יוגה זורמת', meta: '08:00 · סטודיו B', count: '12/15', fill: 80 },
    { name: 'פילאטיס מזרן', meta: '17:00 · סטודיו B', full: true, fill: 100 },
    { name: 'אימון מחזורי', meta: '18:30 · סטודיו A', count: '17/20', fill: 85 },
    { name: 'ספינינג', meta: '20:00 · סטודיו A', count: '9/20', fill: 45 },
];

const months = ['יול', 'אוג', 'ספט', 'אוק', 'נוב', 'דצמ'];
const bars = [92, 104, 98, 116, 121, 130];

const card = { bg: '#2a3133', borderRadius: '11px' };

export default function DashboardPreview() {
    const today = new Date().toLocaleDateString('he-IL', { weekday: 'long', day: 'numeric', month: 'long' });

    return (
        <Box
            aria-hidden="true"
            bg="dark.card"
            border="1px solid #343b3d"
            borderRadius="16px"
            overflow="hidden"
            boxShadow="0 40px 80px rgba(0,0,0,0.45), 0 8px 20px rgba(0,0,0,0.3)"
            h="486px"
            display="flex"
            flexDirection="column"
            color="#eef1ef"
            fontFamily="body"
        >
            {/* סרגל החלון */}
            <Flex h="40px" flexShrink={0} bg="#1c2123" borderBottom="1px solid #2f3537" align="center" justify="space-between" px={4}>
                <Flex gap="7px" dir="ltr">
                    {[0, 1, 2].map((i) => <Box key={i} w="11px" h="11px" borderRadius="full" bg="#3a4244" />)}
                </Flex>
                <Text dir="ltr" fontSize="12px" color="#7f8a86" bg="#262c2e" borderRadius="8px" px={10} py="3px">
                    gymflow / admin / dashboard
                </Text>
                <Box w="47px" />
            </Flex>

            <Flex flex="1" minH={0}>
                {/* תפריט צד */}
                <Flex direction="column" gap={1} w="156px" flexShrink={0} bg="#1e2426" borderInlineEnd="1px solid #2f3537" p="16px 10px" fontSize="13px">
                    {navItems.map((item) => (
                        <Flex
                            key={item.label}
                            align="center"
                            gap="9px"
                            px="10px"
                            py="8px"
                            borderRadius="9px"
                            bg={item.active ? '#1d3324' : 'transparent'}
                            color={item.active ? 'brand.400' : '#a9b2ae'}
                            fontWeight={item.active ? '500' : '400'}
                        >
                            <item.icon size={16} />
                            {item.label}
                        </Flex>
                    ))}
                </Flex>

                {/* תוכן */}
                <Flex direction="column" gap="14px" flex="1" minW={0} p="18px 20px">
                    <Flex justify="space-between" align="baseline">
                        <Text fontSize="19px" fontWeight="700" color="brand.500">לוח בקרה</Text>
                        <Text fontSize="12px" color="#8a9591">{today}</Text>
                    </Flex>

                    <Grid templateColumns="repeat(3, minmax(0, 1fr))" gap="10px">
                        {stats.map((s) => (
                            <Box key={s.label} {...card} p="11px 12px">
                                <Text fontSize="12px" color="#98a29e">{s.label}</Text>
                                <Text fontSize="22px" fontWeight="800" my="2px">{s.value}</Text>
                                <Text fontSize="11px" color={s.up ? 'brand.400' : '#98a29e'} truncate>{s.note}</Text>
                            </Box>
                        ))}
                    </Grid>

                    <Grid flex="1" minH={0} templateColumns="minmax(0, 1fr) minmax(0, 1fr)" gap="10px">
                        {/* שיעורים היום */}
                        <Flex {...card} direction="column" p="12px 14px" gap="2px">
                            <Flex justify="space-between" align="center" mb={1}>
                                <Text fontSize="13px" fontWeight="700">שיעורים היום</Text>
                                <Text fontSize="11px" color="#8a9591">{todayClasses.length} שיעורים</Text>
                            </Flex>
                            {todayClasses.map((c, i) => (
                                <Flex key={c.name} direction="column" gap={1} py="7px" borderBottom={i < todayClasses.length - 1 ? '1px solid #343c3e' : 'none'}>
                                    <Flex justify="space-between" align="center" fontSize="13px">
                                        <Text fontWeight="500">{c.name}</Text>
                                        {c.full ? (
                                            <Text fontSize="11px" color="#d7dcda" bg="#3b4547" borderRadius="full" px={2}>מלא</Text>
                                        ) : (
                                            <Text dir="ltr" color="#c4cbc8">{c.count}</Text>
                                        )}
                                    </Flex>
                                    <Flex justify="space-between" align="center" gap="10px">
                                        <Text fontSize="11px" color="#8a9591">{c.meta}</Text>
                                        <Box w="70px" h="6px" borderRadius="full" bg="#3b4547" overflow="hidden">
                                            <Box w={`${c.fill}%`} h="full" bg="brand.500" borderRadius="full" />
                                        </Box>
                                    </Flex>
                                </Flex>
                            ))}
                        </Flex>

                        {/* הכנסות לפי חודש */}
                        <Flex {...card} direction="column" p="12px 14px">
                            <Flex justify="space-between" align="center" mb={2}>
                                <Text fontSize="13px" fontWeight="700">הכנסות לפי חודש</Text>
                                <Text fontSize="11px" color="#8a9591">באלפי ₪</Text>
                            </Flex>
                            <Box flex="1" minH={0} dir="ltr">
                                <svg width="100%" height="100%" viewBox="0 0 220 178" preserveAspectRatio="xMidYMax meet">
                                    {[20, 70, 120].map((y) => <line key={y} x1="0" y1={y} x2="220" y2={y} stroke="#343c3e" strokeWidth="1" />)}
                                    {bars.map((h, i) => (
                                        <rect key={i} x={8 + i * 36} y={156 - h} width="22" height={h} rx="11" fill={i === bars.length - 1 ? '#22db47' : '#3b4547'} />
                                    ))}
                                    <text x="199" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5ad472">86</text>
                                    {months.map((m, i) => (
                                        <text key={m} x={19 + i * 36} y="174" textAnchor="middle" fontSize="11" fill={i === months.length - 1 ? '#eef1ef' : '#8a9591'} fontWeight={i === months.length - 1 ? 700 : 400}>{m}</text>
                                    ))}
                                </svg>
                            </Box>
                        </Flex>
                    </Grid>
                </Flex>
            </Flex>
        </Box>
    );
}
