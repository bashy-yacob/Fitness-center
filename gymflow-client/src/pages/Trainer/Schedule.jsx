import React, { useEffect, useState } from 'react';
import apiService from '../../api/apiService';
import { Box, Text, SimpleGrid, Flex, Spinner, Button, Dialog, CloseButton } from '@chakra-ui/react';
import { LuClock, LuMapPin, LuUsers } from 'react-icons/lu';
import PageHeader from '../../components/ui/PageHeader';
import { primaryButton } from '../../components/ui/buttonStyles';
import { formatHour } from '../../utils/formatDate';

const daysOfWeek = [
  'ראשון',
  'שני',
  'שלישי',
  'רביעי',
  'חמישי',
  'שישי',
];

function getDayIndex(dateStr) {
  return new Date(dateStr).getDay();
}

const Schedule = ({ trainerId }) => {
  const [schedule, setSchedule] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        setLoading(true);
        const data = await apiService.get(`/trainer/${trainerId}/schedule`);
        setSchedule(data);
      } catch {
        setError('טעינת המערכת נכשלה');
      } finally {
        setLoading(false);
      }
    };
    if (trainerId) fetchSchedule();
  }, [trainerId]);

  const todayIndex = new Date().getDay();
  const weekSchedule = daysOfWeek.map((day, idx) => ({
    day,
    isToday: idx === todayIndex,
    classes: schedule
      .filter(cls => getDayIndex(cls.start_time) === idx)
      .sort((a, b) => new Date(a.start_time) - new Date(b.start_time)),
  }));

  if (loading) {
    return (
      <Flex justify="center" align="center" minH="50vh" gap={4}>
        <Spinner size="xl" color="brand.500" />
        <Text color="#c4cbc8">טוען נתונים...</Text>
      </Flex>
    );
  }

  if (error) {
    return (
      <Box textAlign="center" mt={10}>
        <Text color="red.300">{error}</Text>
      </Box>
    );
  }

  return (
    <Box bg="dark.bg" minH="100vh" py={{ base: 8, md: 12 }}>
      <Box maxW="1280px" mx="auto" px={{ base: 5, md: 10 }}>
        <PageHeader
          title="מערכת שעות שבועית של המאמן"
          aside={<Text color="#8a9591" fontSize="sm">{schedule.length} חוגים השבוע</Text>}
        />

        <SimpleGrid columns={{ base: 1, md: 3, xl: 6 }} gap={4}>
          {weekSchedule.map(({ day, isToday, classes }) => (
            <Box
              key={day}
              bg={isToday ? '#1f2a23' : 'dark.card'}
              border="1px solid"
              borderColor={isToday ? 'brand.500' : '#343b3d'}
              borderRadius="20px"
              p={4}
              minH={{ xl: '360px' }}
            >
              <Flex align="center" justify="space-between" mb={4} pb={3} borderBottom="1px solid #343b3d">
                <Text as="h2" fontFamily="body" textShadow="none" letterSpacing="normal" fontSize="lg" fontWeight="800" color="#f3f5f4" m={0}>
                  {day}
                </Text>
                {isToday && (
                  <Text fontSize="xs" fontWeight="700" color="#08210f" bg="brand.500" borderRadius="full" px={2} py="1px">היום</Text>
                )}
              </Flex>

              {classes.length === 0 ? (
                <Text color="#6f7a76" textAlign="center" fontSize="sm" py={6}>אין חוגים</Text>
              ) : (
                <Flex direction="column" gap={3}>
                  {classes.map(cls => (
                    <Box
                      as="button"
                      type="button"
                      key={cls.id}
                      onClick={() => setSelectedClass(cls)}
                      textAlign="start"
                      w="full"
                      bg="#1a1f20"
                      border="1px solid #2f3739"
                      borderRadius="14px"
                      p={3}
                      color="#f3f5f4"
                      letterSpacing="normal"
                      boxShadow="none"
                      fontSize="sm"
                      fontWeight="400"
                      cursor="pointer"
                      transition="border-color 0.2s, transform 0.2s"
                      _hover={{ borderColor: 'brand.500', bg: '#1a1f20', color: '#f3f5f4', transform: 'translateY(-2px)' }}
                      _focusVisible={{ outline: '2px solid', outlineColor: 'brand.400', outlineOffset: '2px' }}
                    >
                      <Text as="span" display="block" fontSize="md" fontWeight="800" color="brand.400" dir="ltr" textAlign="end">
                        {formatHour(cls.start_time)}–{formatHour(cls.end_time)}
                      </Text>
                      <Text as="span" display="block" fontWeight="700" color="#f3f5f4" mt={1}>{cls.name}</Text>
                      <Flex as="span" align="center" gap={1} color="#a9b2ae" fontSize="xs" mt={2}>
                        <LuMapPin aria-hidden="true" /> {cls.room}
                      </Flex>
                      <Flex as="span" align="center" gap={1} mt={2} w="fit-content" fontSize="xs" fontWeight="700" color="brand.400" bg="#1d3324" borderRadius="full" px={2} py="2px">
                        <LuUsers aria-hidden="true" /> {cls.traineeCount} מתאמנים
                      </Flex>
                    </Box>
                  ))}
                </Flex>
              )}
            </Box>
          ))}
        </SimpleGrid>

        {/* Class Details Dialog */}
        <Dialog.Root open={!!selectedClass} onOpenChange={() => setSelectedClass(null)}>
          <Dialog.Backdrop bg="rgba(0,0,0,0.6)" />
          <Dialog.Positioner>
            <Dialog.Content bg="dark.card" border="1px solid #343b3d" borderRadius="20px" color="#f3f5f4">
              <Dialog.CloseTrigger asChild>
                <CloseButton
                  aria-label="סגירה"
                  size="sm"
                  color="#a9b2ae"
                  bg="transparent"
                  boxShadow="none"
                  p={0}
                  minW="36px"
                  h="36px"
                  borderRadius="full"
                  _hover={{ bg: '#2f3739', color: '#f3f5f4' }}
                  _focus={{ bg: 'transparent', color: '#a9b2ae' }}
                  _focusVisible={{ outline: '2px solid', outlineColor: 'brand.400', outlineOffset: '2px' }}
                />
              </Dialog.CloseTrigger>
              <Dialog.Header>
                <Dialog.Title fontSize="xl" fontWeight="800" color="#f3f5f4">{selectedClass?.name}</Dialog.Title>
              </Dialog.Header>
              <Dialog.Body>
                {selectedClass && (
                  <Flex direction="column" gap={3}>
                    {[
                      { icon: LuClock, label: 'שעה:', value: `${formatHour(selectedClass.start_time)}–${formatHour(selectedClass.end_time)}`, ltr: true },
                      { icon: LuMapPin, label: 'חדר:', value: selectedClass.room },
                      { icon: LuUsers, label: 'מתאמנים רשומים:', value: selectedClass.traineeCount },
                    ].map((row) => (
                      <Flex key={row.label} align="center" gap={3} bg="#1a1f20" borderRadius="12px" p={3}>
                        <Box color="brand.400" fontSize="18px"><row.icon aria-hidden="true" /></Box>
                        <Text color="#a9b2ae">{row.label}</Text>
                        <Text color="#f3f5f4" fontWeight="700" dir={row.ltr ? 'ltr' : undefined}>{row.value}</Text>
                      </Flex>
                    ))}
                  </Flex>
                )}
              </Dialog.Body>
              <Dialog.Footer>
                <Button {...primaryButton} onClick={() => setSelectedClass(null)}>סגור</Button>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Positioner>
        </Dialog.Root>
      </Box>
    </Box>
  );
};

export default Schedule;
