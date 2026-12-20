import React from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import { LuCalendarDays, LuMapPin, LuUser } from 'react-icons/lu';
import { formatClassTime } from '../../utils/formatDate';

// תמונות ציוד (בלי אנשים) שמתחלפות בין הכרטיסים
const classImages = [
    'workout-5031071_1280.jpg',
    'kelly-sikkema-IZOAOjvwhaM-unsplash.jpg',
    'alora-griffiths-zEAX0E0KJxs-unsplash.jpg',
    'samuel-girven-VJ2s0c20qCo-unsplash.jpg',
    'fitness-4998981_1280.jpg',
];

// כרטיס חוג אחיד לדף הבית ולעמוד ההרשמה. action הוא הכפתור שבתחתית הכרטיס
export default function ClassCard({ classItem, index = 0, action, capacityLabel = 'תפוסה', capacityText }) {
    const registered = classItem.registeredCount || 0;
    const capacity = classItem.maxCapacity || 0;
    const fill = capacity ? Math.min(100, Math.round((registered / capacity) * 100)) : 0;

    return (
        <Flex
            direction="column"
            bg="dark.card"
            borderRadius="20px"
            border="1px solid #343b3d"
            overflow="hidden"
            transition="border-color 0.2s"
            _hover={{ borderColor: 'brand.400' }}
        >
            <Box
                aria-hidden="true"
                h="160px"
                bgImage={`url(/images/${classItem.image || classImages[index % classImages.length]})`}
                bgSize="cover"
                bgPosition="center"
                position="relative"
                _after={{ content: '""', position: 'absolute', inset: 0, bg: 'linear-gradient(to top, #22282a 0%, rgba(34,40,42,0.15) 60%)' }}
            />
            <Flex direction="column" flex="1" p={6} pt={2} gap={3}>
                <Text as="h3" fontFamily="body" textShadow="none" letterSpacing="normal" fontSize="xl" fontWeight="700" color="#f3f5f4" m={0}>
                    {classItem.name}
                </Text>
                {classItem.description && (
                    <Text color="#a9b2ae" lineHeight="1.6" lineClamp={2}>{classItem.description}</Text>
                )}
                <Flex direction="column" gap={2} fontSize="sm" color="#c4cbc8" mt={1}>
                    <Flex align="center" gap={2}>
                        <LuCalendarDays aria-hidden="true" color="#5ad472" />
                        {formatClassTime(classItem.startTime)}
                    </Flex>
                    {classItem.roomName && (
                        <Flex align="center" gap={2}>
                            <LuMapPin aria-hidden="true" color="#5ad472" />
                            {classItem.roomName}
                        </Flex>
                    )}
                    {classItem.trainerName && (
                        <Flex align="center" gap={2}>
                            <LuUser aria-hidden="true" color="#5ad472" />
                            {classItem.trainerName}
                        </Flex>
                    )}
                </Flex>
                <Box mt="auto" pt={3}>
                    <Flex justify="space-between" fontSize="sm" color="#98a29e" mb={2}>
                        <Text color="#98a29e">{capacityLabel}</Text>
                        <Text color="#98a29e" dir="ltr">{capacityText ?? `${registered}/${capacity}`}</Text>
                    </Flex>
                    <Box h="6px" borderRadius="full" bg="#3b4547" overflow="hidden" mb={5}>
                        <Box w={`${fill}%`} h="full" bg="brand.500" borderRadius="full" />
                    </Box>
                    {action}
                </Box>
            </Flex>
        </Flex>
    );
}
