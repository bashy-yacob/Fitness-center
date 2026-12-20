import React, { useEffect, useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import apiService from '../../api/apiService';
import { useAuth } from '../../hooks/useAuth';
import { Box, Heading, Text, SimpleGrid, Button, Flex } from '@chakra-ui/react';
import { LuCalendarDays, LuUsers, LuMessageSquare, LuCirclePlus, LuChartColumn, LuArrowLeft } from 'react-icons/lu';
import { PageShell, Panel, PanelTitle, StatCard, ActionCard, EmptyState } from '../../components/ui/Page';
import { formatToday, formatHour } from '../../utils/formatDate';

function TrainerDashboardPage() {
  const [summary, setSummary] = useState(null);
  const [upcomingClasses, setUpcomingClasses] = useState([]);
  const [recentMessages, setRecentMessages] = useState([]);
  const { user } = useAuth();
  const trainerId = user?.id;
  const navigate = useNavigate();

  useEffect(() => {
    if (!trainerId) return;
    apiService.get(`/trainer/${trainerId}/dashboard/summary`).then(setSummary);
    apiService.get(`/trainer/${trainerId}/classes/upcoming`).then(setUpcomingClasses);
    apiService.get(`/trainer/${trainerId}/messages/recent`).then(setRecentMessages);
  }, [trainerId]);

  return (
    <PageShell
      title="דשבורד מאמן"
      subtitle={user?.first_name ? `שלום, ${user.first_name}` : undefined}
      aside={<Text color="gf.subtle" fontSize="sm">{formatToday()}</Text>}
    >
      <SimpleGrid columns={{ base: 1, md: 3 }} gap={5} mb={6}>
        <StatCard icon={LuCalendarDays} label="כמות חוגים" value={summary?.classesCount ?? '-'} />
        <StatCard icon={LuUsers} label="מתאמנים פעילים" value={summary?.activeTrainees ?? '-'} />
        <StatCard icon={LuMessageSquare} label="הודעות אחרונות" value={recentMessages.length} />
      </SimpleGrid>

      <Panel mb={10}>
        <PanelTitle aside={
          <Button asChild variant="ghost" color="brand.400" h="36px" px={3} fontSize="sm" _hover={{ bg: 'gf.mint' }}>
            <RouterLink to="/trainer/schedule">למערכת המלאה <LuArrowLeft aria-hidden="true" /></RouterLink>
          </Button>
        }>
          לוח חוגים שבועי (מוקטן)
        </PanelTitle>
        {upcomingClasses.length === 0 ? (
          <EmptyState icon={LuCalendarDays}>אין חוגים קרובים</EmptyState>
        ) : (
          <SimpleGrid as="ul" listStyleType="none" m={0} p={0} columns={{ base: 1, md: 2 }} gap={3}>
            {upcomingClasses.map(cls => (
              <Flex as="li" key={cls.id} align="center" gap={4} bg="gf.surface" borderRadius="14px" p={4}>
                <Flex direction="column" align="center" justify="center" minW="64px" h="56px" borderRadius="12px" bg="gf.mint" color="brand.400" lineHeight="1.15" px={2}>
                  <Text fontSize="xs">{new Date(cls.start_time).toLocaleDateString('he-IL', { weekday: 'short', day: 'numeric', month: 'numeric' })}</Text>
                  <Text fontSize="md" fontWeight="800" dir="ltr">{formatHour(cls.start_time)}</Text>
                </Flex>
                <Box minW={0}>
                  <Text color="gf.text" fontWeight="700">{cls.name}</Text>
                  {cls.room_name && <Text color="gf.subtle" fontSize="sm">{cls.room_name}</Text>}
                </Box>
              </Flex>
            ))}
          </SimpleGrid>
        )}
      </Panel>

      <Heading as="h2" fontSize="xl" fontWeight="800" color="gf.text" mb={4}>קיצורי דרך</Heading>
      <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap={4}>
        <ActionCard icon={LuCirclePlus} label="הוסף חוג" onClick={() => navigate('/trainer/classes')} />
        <ActionCard icon={LuMessageSquare} label="הודעות" onClick={() => navigate('/trainer/messages')} />
        <ActionCard icon={LuUsers} label="רשימת מתאמנים" onClick={() => navigate('/trainer/assign-program')} />
        <ActionCard icon={LuChartColumn} label="סטטיסטיקות" onClick={() => navigate('/trainer/stats')} />
      </SimpleGrid>
    </PageShell>
  );
}

export default TrainerDashboardPage;
