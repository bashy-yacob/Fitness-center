import React from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { LuBell, LuCheck, LuHouse, LuCalendarDays, LuClipboardList, LuUser } from 'react-icons/lu';

// תצוגה סטטית של האזור האישי של מתאמן בטלפון, לדף הפתיחה בלבד (נתוני דוגמה)
const myClasses = [
    { day: 'יום ב׳', time: '07:00', name: 'ספינינג' },
    { day: 'יום ג׳', time: '18:30', name: 'אימון מחזורי' },
];

function formatShortDate(date) {
    return date.toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit', year: '2-digit' }).replace(/\//g, '.');
}

export default function PhonePreview() {
    const daysLeft = 25;
    const endDate = new Date(Date.now() + daysLeft * 24 * 60 * 60 * 1000);

    return (
        <Box
            aria-hidden="true"
            w="258px"
            h="490px"
            bg="#0f1213"
            border="1.5px solid #3a4244"
            borderRadius="40px"
            p="9px"
            boxShadow="0 40px 80px rgba(0,0,0,0.55), 0 10px 24px rgba(0,0,0,0.35)"
            color="#eef1ef"
            fontFamily="body"
        >
            <Flex direction="column" position="relative" w="full" h="full" bg="#1a1f20" borderRadius="32px" overflow="hidden">
                <Box position="absolute" top="9px" left="50%" ml="-38px" w="76px" h="20px" borderRadius="full" bg="#0f1213" />

                <Flex direction="column" gap="12px" flex="1" p="40px 16px 0">
                    <Flex justify="space-between" align="center">
                        <Box>
                            <Text fontSize="12px" color="#8a9591">בוקר טוב,</Text>
                            <Text fontSize="18px" fontWeight="800">איתן</Text>
                        </Box>
                        <Flex w="34px" h="34px" borderRadius="full" bg="#262d2f" color="#c4cbc8" align="center" justify="center">
                            <LuBell size={16} />
                        </Flex>
                    </Flex>

                    <Box bg="brand.500" color="#08210f" borderRadius="18px" p="13px 14px">
                        <Text fontSize="11px" fontWeight="500" opacity={0.85}>המנוי שלי</Text>
                        <Text fontSize="15px" fontWeight="800" mt="2px" mb="10px">מנוי חודשי ללא הגבלה</Text>
                        <Box h="6px" borderRadius="full" bg="rgba(8,33,15,0.2)" overflow="hidden">
                            <Box w="83%" h="full" bg="#08210f" borderRadius="full" />
                        </Box>
                        <Flex justify="space-between" fontSize="11px" fontWeight="500" mt="6px">
                            <Text>נותרו {daysLeft} ימים</Text>
                            <Text>עד {formatShortDate(endDate)}</Text>
                        </Flex>
                    </Box>

                    <Flex justify="space-between" align="baseline" mt="2px">
                        <Text fontSize="14px" fontWeight="700">השיעורים שלי השבוע</Text>
                        <Text fontSize="11px" color="brand.400">הכול</Text>
                    </Flex>

                    {myClasses.map((c) => (
                        <Flex key={c.name} align="center" gap="10px" bg="#232a2c" borderRadius="14px" p="9px 10px">
                            <Flex direction="column" align="center" justify="center" w="38px" h="40px" borderRadius="10px" bg="#1d3324" color="brand.400" lineHeight="1.1">
                                <Text fontSize="10px">{c.day}</Text>
                                <Text fontSize="12px" fontWeight="700">{c.time}</Text>
                            </Flex>
                            <Box flex="1" minW={0}>
                                <Text fontSize="13px" fontWeight="700">{c.name}</Text>
                                <Text fontSize="11px" color="#8a9591">סטודיו A · 60 דק׳</Text>
                            </Box>
                            <Flex w="22px" h="22px" borderRadius="full" bg="brand.500" color="#08210f" align="center" justify="center">
                                <LuCheck size={13} strokeWidth={3} />
                            </Flex>
                        </Flex>
                    ))}

                    <Text border="1.5px dashed #3a4547" color="brand.400" borderRadius="14px" p="10px" textAlign="center" fontSize="13px" fontWeight="700">
                        + הרשמה לשיעור נוסף
                    </Text>
                </Flex>

                <Flex h="58px" flexShrink={0} borderTop="1px solid #2a3133" justify="space-around" align="center" color="#6f7a76">
                    <Box color="brand.500"><LuHouse size={20} /></Box>
                    <LuCalendarDays size={20} />
                    <LuClipboardList size={20} />
                    <LuUser size={20} />
                </Flex>
            </Flex>
        </Box>
    );
}
